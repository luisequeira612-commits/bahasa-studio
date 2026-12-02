import importlib.util
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("multilingual_audio_generator", ROOT / "tools" / "generar_audio.py")
MODULE = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MODULE)


class BoundedAudioBatchTests(unittest.TestCase):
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

    def test_batch_size_accepts_two_hundred_fifty_and_rejects_out_of_range(self):
        pending = {"en": [{"id": f"en-{i}"} for i in range(250)]}
        selected, remaining = MODULE.take_round_robin_batch(pending, 250)
        self.assertEqual(sum(map(len, selected.values())), 250)
        self.assertEqual(sum(map(len, remaining.values())), 0)
        for size in (0, -1, 251):
            with self.subTest(size=size):
                with self.assertRaisesRegex(ValueError, "between 1 and 250"):
                    MODULE.take_round_robin_batch({"en": [{"id": "x"}]}, size)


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
