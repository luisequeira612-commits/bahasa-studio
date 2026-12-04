import importlib.util, unittest
from pathlib import Path
path = Path(__file__).resolve().parents[1] / "scripts" / "review_multilingual_audio_whisper.py"
spec = importlib.util.spec_from_file_location("whisper_review", path)
module = importlib.util.module_from_spec(spec); spec.loader.exec_module(module)
class ReviewTests(unittest.TestCase):
    def test_languages(self): self.assertEqual(module.LANGUAGE_NAMES, {"en":"en","it":"it","fr":"fr","pt-BR":"pt","de":"de"})
    def test_punctuation_and_case(self): self.assertEqual(module.match_score("Bonjour, le monde !", "bonjour le monde"), 1.0)
    def test_mismatch(self): self.assertLess(module.match_score("buongiorno come stai", "buongiorno"), 0.90)
if __name__ == "__main__": unittest.main()
