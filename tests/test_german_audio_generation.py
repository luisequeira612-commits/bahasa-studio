import unittest

from scripts.generate_german_audio import select_missing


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


if __name__ == "__main__":
    unittest.main()
