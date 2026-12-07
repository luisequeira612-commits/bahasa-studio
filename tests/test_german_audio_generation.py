import unittest

from scripts.generate_german_audio import prepare_committed_manifest, select_missing


class GermanAudioSelectionTests(unittest.TestCase):
    def test_selects_only_missing_german_b2_units_25_to_50(self):
        entries = [
            {
                "id": "old-b2",
                "language": "de",
                "levels": ["B2"],
                "sources": [{"level": "B2", "unit": "de_b2_u24"}],
                "text": "Alt",
                "file": "./audio/de/test-old-b2.opus",
            },
            {
                "id": "new-b2",
                "language": "de",
                "levels": ["B2"],
                "sources": [{"level": "B2", "unit": "de_b2_u25"}],
                "text": "Neu",
                "file": "./audio/de/test-new-b2.opus",
            },
            {
                "id": "a1",
                "language": "de",
                "levels": ["A1"],
                "sources": [{"level": "A1", "unit": "de_a1_u1"}],
                "text": "Hallo",
                "file": "./audio/de/test-a1.opus",
            },
            {
                "id": "english",
                "language": "en",
                "levels": ["B2"],
                "sources": [{"level": "B2", "unit": "de_b2_u26"}],
                "text": "Hello",
                "file": "./audio/de/test-en.opus",
            },
        ]
        selected = select_missing(entries, 0)
        self.assertEqual([entry["id"] for entry, _ in selected], ["new-b2"])

    def test_limit_applies_after_filtering(self):
        entries = []
        for unit in range(25, 28):
            entries.append({
                "id": f"unit-{unit}",
                "language": "de",
                "levels": ["B2"],
                "sources": [{"level": "B2", "unit": f"de_b2_u{unit}"}],
                "text": f"Ein Satz {unit}",
                "file": f"./audio/de/test-{unit}.opus",
            })
        selected = select_missing(entries, 2)
        self.assertEqual([entry["id"] for entry, _ in selected], ["unit-25", "unit-26"])


    def test_committed_manifest_preserves_runtime_schema(self):
        metadata = {
            "engine": "piper",
            "model": "de_DE-thorsten_cc0-medium",
            "repository": "Thorsten-Voice/Piper-Thorsten-CC0",
            "revision": "9beb8542b91ec176ad58adbf9f6085f96b6caa17",
        }
        entries = [{
            "id": "abc123",
            "language": "de",
            "locale": "de-DE",
            "text": "Guten Morgen.",
            "levels": ["B2"],
            "sources": [{"level": "B2", "unit": "de_b2_u25", "kind": "exercise-answer"}],
            "normalized": "guten morgen.",
        }]
        committed = prepare_committed_manifest(entries, metadata)
        self.assertEqual(len(committed), 1)
        self.assertNotIn("normalized", committed[0])
        self.assertEqual(committed[0]["file"], "./audio/de/abc123.opus")
        self.assertEqual(committed[0]["voice_signature"]["voice"], metadata["model"])
        self.assertEqual(committed[0]["voice_signature"]["revision"], metadata["revision"])


if __name__ == "__main__":
    unittest.main()
