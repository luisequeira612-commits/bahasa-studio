import importlib.util
import json
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("multilingual_audio_generator", ROOT / "tools" / "generar_audio.py")
MODULE = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MODULE)


class BoundedAudioBatchTests(unittest.TestCase):
    def test_model_card_path_is_resolved_from_repository_root(self):
        with tempfile.TemporaryDirectory(prefix="guardi-piper-card-") as directory:
            calls = []

            def fake_run(command, check):
                calls.append(command)
                output = Path(command[command.index("-o") + 1])
                output.parent.mkdir(parents=True, exist_ok=True)
                output.write_bytes(b"fixture")

            with patch.object(MODULE.subprocess, "run", side_effect=fake_run):
                MODULE.download_piper_model(
                    "de_DE-thorsten_cc0-medium",
                    "onnx",
                    "9beb8542b91ec176ad58adbf9f6085f96b6caa17",
                    Path(directory),
                    repository="Thorsten-Voice/Piper-Thorsten-CC0",
                    model_card_path="README.md",
                )

            self.assertEqual(len(calls), 3)
            self.assertIn(
                "https://huggingface.co/Thorsten-Voice/Piper-Thorsten-CC0/resolve/"
                "9beb8542b91ec176ad58adbf9f6085f96b6caa17/README.md",
                calls[2],
            )
            self.assertNotIn("/onnx/README.md", calls[2])

    def test_batch_is_round_robin_and_covers_all_selected_languages(self):
        pending = {
            "en": [{"id": f"en-{i}"} for i in range(4)],
            "it": [{"id": f"it-{i}"} for i in range(4)],
            "fr": [{"id": f"fr-{i}"} for i in range(4)],
        }
        selected, remaining = MODULE.take_round_robin_batch(pending, 6)
        self.assertEqual(
            [selected[code][0]["id"] for code in ("en", "fr", "it")],
            ["en-0", "fr-0", "it-0"],
        )
        self.assertEqual(sum(map(len, selected.values())), 6)
        self.assertEqual(sum(map(len, remaining.values())), 6)
        self.assertEqual(sum(map(len, pending.values())), 12)

    def test_batch_caps_at_available_work_and_is_deterministic(self):
        pending = {"it": [{"id": "it-1"}], "en": [{"id": "en-1"}, {"id": "en-2"}]}
        selected, remaining = MODULE.take_round_robin_batch(pending, 150)
        self.assertEqual([x["id"] for x in selected["en"]], ["en-1", "en-2"])
        self.assertEqual([x["id"] for x in selected["it"]], ["it-1"])
        self.assertEqual(sum(map(len, remaining.values())), 0)

    def test_batch_size_accepts_three_hundred_and_rejects_out_of_range(self):
        pending = {"en": [{"id": f"en-{i}"} for i in range(300)]}
        selected, remaining = MODULE.take_round_robin_batch(pending, 300)
        self.assertEqual(sum(map(len, selected.values())), 300)
        self.assertEqual(sum(map(len, remaining.values())), 0)
        for size in (0, -1, 301):
            with self.subTest(size=size):
                with self.assertRaisesRegex(ValueError, "between 1 and 300"):
                    MODULE.take_round_robin_batch({"en": [{"id": "x"}]}, size)


    def test_one_activation_of_six_hundred_is_split_into_two_balanced_chunks(self):
        pending = {
            code: [{"id": f"{code}-{i}"} for i in range(400)]
            for code in ("en", "fr", "it")
        }
        batches, remaining = MODULE.take_round_robin_batches(pending, 600)
        self.assertEqual([sum(map(len, batch.values())) for batch in batches], [300, 300])
        for batch in batches:
            self.assertEqual(
                {code: len(batch[code]) for code in ("en", "fr", "it")},
                {"en": 100, "fr": 100, "it": 100},
            )
        self.assertEqual(
            {code: len(remaining[code]) for code in ("en", "fr", "it")},
            {"en": 200, "fr": 200, "it": 200},
        )
        self.assertEqual(sum(len(items) for items in pending.values()), 1200)

    def test_multi_batch_limit_rejects_values_above_six_hundred(self):
        for size in (0, -1, 601):
            with self.subTest(size=size):
                with self.assertRaisesRegex(ValueError, "between 1 and 600"):
                    MODULE.take_round_robin_batches({"en": [{"id": "x"}]}, size)

    def test_level_filter_keeps_only_requested_level_sources(self):
        entries = [
            {
                "id": "shared",
                "sources": [
                    {"level": "A1", "unit": "de_a1_u1"},
                    {"level": "B2", "unit": "de_b2_u31"},
                ],
            },
            {"id": "b2-only", "sources": [{"level": "B2", "unit": "de_b2_u32"}]},
        ]
        selected = MODULE.select_texts_by_level(entries, {"A1"})
        self.assertEqual(len(selected), 1)
        self.assertEqual(selected[0]["id"], "shared")
        self.assertEqual(selected[0]["sources"], [{"level": "A1", "unit": "de_a1_u1"}])
        self.assertEqual(len(MODULE.select_texts_by_level(entries, set())), 2)

    def test_real_german_a1_export_survives_python_level_filter(self):
        with tempfile.TemporaryDirectory(prefix="guardi-german-a1-export-") as directory:
            output = Path(directory) / "manifest.json"
            subprocess.run(
                [
                    "node", "scripts/export-audio-manifest.mjs",
                    "--all-languages", "--include-planned", "--include-sources",
                    "--output", str(output),
                ],
                cwd=ROOT,
                check=True,
                capture_output=True,
                text=True,
                timeout=60,
            )
            entries = json.loads(output.read_text(encoding="utf-8"))["entries"]
        german = [entry for entry in entries if entry.get("language") == "de"]
        selected = MODULE.select_texts_by_level(german, {"A1"})
        self.assertGreater(len(german), 0, "German curriculum export must not be empty")
        self.assertGreater(len(selected), 0, "German A1 filter must retain exported entries")
        self.assertTrue(all(
            source.get("level") == "A1"
            for entry in selected
            for source in entry["sources"]
        ))

    def test_german_a1_generator_cli_dry_run_selects_exported_curriculum(self):
        result = subprocess.run(
            [
                "python", "tools/generar_audio.py",
                "--language", "de", "--level", "A1", "--dry-run",
            ],
            cwd=ROOT,
            check=True,
            capture_output=True,
            text=True,
            timeout=90,
        )
        self.assertRegex(result.stdout, r"Textos seleccionados: [1-9][0-9]*")
        self.assertIn("idiomas=de", result.stdout)
        self.assertIn("niveles=A1", result.stdout)
        self.assertNotIn("No se exportaron", result.stdout)

    def test_level_filter_normalizes_case_and_whitespace(self):
        entries = [
            {"id": "lower", "sources": [{"level": "a1", "unit": "de_a1_u1"}]},
            {"id": "padded", "sources": [{"level": " A1 ", "unit": "de_a1_u2"}]},
            {"id": "other", "sources": [{"level": "B2", "unit": "de_b2_u1"}]},
        ]
        selected = MODULE.select_texts_by_level(entries, {"A1"})
        self.assertEqual([item["id"] for item in selected], ["lower", "padded"])
        self.assertEqual(MODULE.select_texts_by_level(entries, {" a1 "}), selected)

    def test_whisper_review_uses_language_and_hash_pair(self):
        entries = [
            {"language": "en", "id": "same", "text": "same"},
            {"language": "it", "id": "same", "text": "same"},
            {"language": "fr", "id": "other", "text": "other"},
        ]
        selected = MODULE.select_review_entries(entries, {("it", "same")})
        self.assertEqual(selected, [entries[1]])


if __name__ == "__main__":
    unittest.main()
