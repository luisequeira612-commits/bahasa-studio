#!/usr/bin/env python3
"""Generate temporary multilingual TTS comparison samples in GitHub Actions only."""
from __future__ import annotations

import hashlib
import json
import os
import subprocess
import time
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "audio-samples" / "multilingual"
CACHE = Path(os.environ.get("HF_HOME", "/tmp/guardi-tts-cache"))
CACHE.mkdir(parents=True, exist_ok=True)

PHRASES = {
    "en": [
        "Good morning. How are you today?",
        "Hello, my name is Ana. It is nice to meet you.",
        "Thank you very much for your help.",
        "I would like a glass of water, please.",
        "One, two, three, ten, twenty, one hundred.",
        "The train leaves at seven thirty tomorrow morning.",
        "I have been learning English for six months.",
        "Could you tell me where the nearest pharmacy is?",
        "The weather is beautiful today, but it might rain later.",
        "She thought the thorough explanation was particularly useful.",
        "The squirrel quickly climbed the tree near the railway station.",
        "I need to schedule an appointment for Thursday afternoon.",
        "Although the project was delayed, we eventually found a practical solution.",
        "Three hundred and thirty-three people attended the international conference.",
        "Worcestershire, comfortable, rural, world, clothes, and thoroughly.",
    ],
    "it": [
        "Buongiorno, come stai oggi?",
        "Ciao, mi chiamo Anna. Piacere di conoscerti.",
        "Grazie mille per il tuo aiuto.",
        "Vorrei un bicchiere d'acqua, per favore.",
        "Uno, due, tre, dieci, venti, cento.",
        "Il treno parte alle sette e trenta domani mattina.",
        "Studio l'italiano da sei mesi.",
        "Potrebbe dirmi dov'è la farmacia più vicina?",
        "Oggi il tempo è bellissimo, ma più tardi potrebbe piovere.",
        "Gli gnocchi e il ghiaccio sono difficili da pronunciare?",
        "La famiglia ha scelto un itinerario attraverso la campagna.",
        "Devo fissare un appuntamento per giovedì pomeriggio.",
        "Sebbene il progetto fosse in ritardo, abbiamo trovato una soluzione concreta.",
        "Trecentotrentatré persone hanno partecipato alla conferenza internazionale.",
        "Acquazzone, scioglilingua, chiacchierare, ghiacciato, eccezionale.",
    ],
    "fr": [
        "Bonjour, comment allez-vous aujourd'hui ?",
        "Salut, je m'appelle Anne. Enchantée de vous rencontrer.",
        "Merci beaucoup pour votre aide.",
        "Je voudrais un verre d'eau, s'il vous plaît.",
        "Un, deux, trois, dix, vingt, cent.",
        "Le train part à sept heures et demie demain matin.",
        "J'apprends le français depuis six mois.",
        "Pourriez-vous me dire où se trouve la pharmacie la plus proche ?",
        "Il fait très beau aujourd'hui, mais il pourrait pleuvoir plus tard.",
        "Les yeux bleus de cette vieille dame brillent sous la pluie.",
        "Le serrurier a soigneusement réparé la serrure de la vieille maison.",
        "Je voudrais prendre rendez-vous jeudi après-midi.",
        "Bien que le projet ait pris du retard, nous avons trouvé une solution pratique.",
        "Trois cent trente-trois personnes ont assisté à la conférence internationale.",
        "Écureuil, accueillant, serrurerie, bouilloire, vraisemblablement.",
    ],
}

KOKORO = {
    "en": [("af_heart", "English US · af_heart (A)", "a"),
           ("af_bella", "English US · af_bella (A-)", "a"),
           ("bf_emma", "English UK · bf_emma (B-)", "b")],
    "it": [("if_sara", "Italiano · if_sara (C)", "i"),
           ("im_nicola", "Italiano · im_nicola (C)", "i")],
    "fr": [("ff_siwis", "Français · ff_siwis (B-)", "f")],
}
PIPER = {
    "en": [("en_US-kristin-medium", "English US · Kristin (female)", "en/en_US/kristin/medium", "bae641dcb5a608cff81ccaf7ff018baaca1a33e1")],
    "it": [("it_IT-paola-medium", "Italiano · Paola (female)", "it/it_IT/paola/medium", "6b9cfaacb4fb2e02a9621227e3c1a48bec9710c3")],
    "fr": [("fr_FR-siwis-medium", "Français · Siwis (female)", "fr/fr_FR/siwis/medium", "cf910fb59f1d79ab3b625a63993a108751c6c25d")],
}
MMS = {
    "en": "facebook/mms-tts-eng",
    "fr": "facebook/mms-tts-fra",
}
KOKORO_LICENSES = {
    "af_heart": "Kokoro model Apache-2.0; separate voice-dataset license not specified in official voice table",
    "af_bella": "Kokoro model Apache-2.0; separate voice-dataset license not specified in official voice table",
    "bf_emma": "Kokoro model Apache-2.0; separate voice-dataset license not specified in official voice table",
    "if_sara": "Kokoro model Apache-2.0; separate voice-dataset license not specified in official voice table",
    "im_nicola": "Kokoro model Apache-2.0; separate voice-dataset license not specified in official voice table",
    "ff_siwis": "Kokoro model Apache-2.0; SIWIS voice dataset CC BY 4.0",
}
PIPER_LICENSES = {
    "en_US-kristin-medium": "Voice recordings: public domain (LibriVox); trained from scratch; Piper engine GPL-3.0-or-later used only in CI, not shipped in app",
    "it_IT-paola-medium": "Voice recordings: CC0 (OHF-Voice voice-datasets); hifi_tts_92 base recordings: CC BY 4.0; Piper engine GPL-3.0-or-later used only in CI",
    "fr_FR-siwis-medium": "Voice recordings: SIWIS CC BY 4.0; hifi_tts_92 base recordings: CC BY 4.0; Piper engine GPL-3.0-or-later used only in CI",
}

# The pilot is deliberately restricted to one language, two engines,
# one voice per engine and three phrases. MMS is excluded from this first pass.
# Production audio is untouched.
if os.environ.get("GUARDI_TTS_PILOT") == "1":
    pilot_language = os.environ.get("GUARDI_TTS_LANGUAGE", "all")
    languages = list(PHRASES) if pilot_language == "all" else [pilot_language]
    if any(language not in PHRASES or language not in KOKORO or language not in PIPER for language in languages):
        raise ValueError(f"Unsupported TTS pilot language: {pilot_language}")
    PHRASES = {language: PHRASES[language][:3] for language in languages}
    KOKORO = {language: KOKORO[language][:1] for language in languages}
    PIPER = {language: PIPER[language][:1] for language in languages}
    MMS = {}



def slug(value: str) -> str:
    return "".join(c.lower() if c.isalnum() else "-" for c in value).strip("-")

def mp3_path(language: str, engine: str, voice: str, index: int) -> Path:
    return OUT / "audio" / language / engine / slug(voice) / f"{index:02d}.mp3"

def encode_variants(wav: Path, base: Path) -> list[dict]:
    """Create a fixed-bitrate Ogg Opus ladder plus an MP3 fallback and hash each file."""
    base.parent.mkdir(parents=True, exist_ok=True)
    variants = [
        ("mp3", 64, base.with_suffix(".mp3"), ["-c:a", "libmp3lame", "-b:a", "64k"], "24000"),
        ("opus", 24, base.with_name(base.stem + "-opus-24").with_suffix(".ogg"),
         ["-c:a", "libopus", "-application", "voip", "-vbr", "on", "-b:a", "24k"], "48000"),
        ("opus", 32, base.with_name(base.stem + "-opus-32").with_suffix(".ogg"),
         ["-c:a", "libopus", "-application", "voip", "-vbr", "on", "-b:a", "32k"], "48000"),
        ("opus", 48, base.with_name(base.stem + "-opus-48").with_suffix(".ogg"),
         ["-c:a", "libopus", "-application", "voip", "-vbr", "on", "-b:a", "48k"], "48000"),
    ]
    results = []
    for format_name, bitrate, target, codec_args, sample_rate in variants:
        subprocess.run([
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-i", str(wav), "-ac", "1", "-ar", sample_rate,
            *codec_args, str(target)
        ], check=True)
        digest = hashlib.sha256(target.read_bytes()).hexdigest()
        results.append({
            "file": target.relative_to(OUT).as_posix(),
            "format": format_name,
            "bitrate_kbps": bitrate,
            "size_bytes": target.stat().st_size,
            "sha256": digest,
        })
    return results


def append_variants(records: list[dict], wav: Path, base: Path, metadata: dict) -> None:
    for variant in encode_variants(wav, base):
        records.append({**metadata, **variant})

def generate_kokoro(records: list[dict]) -> None:
    import torch
    from huggingface_hub import snapshot_download
    from kokoro import KModel, KPipeline
    kokoro_repo = Path(snapshot_download(
        "hexgrad/Kokoro-82M", revision="f3ff3571791e39611d31c381e3a41a3af07b4987"
    ))
    # KModel expects a Hub repo ID plus explicit local config/weights paths;
    # passing snapshot_download's local directory as repo_id is invalid.
    model = KModel(
        repo_id="hexgrad/Kokoro-82M",
        config=str(kokoro_repo / "config.json"),
        model=str(kokoro_repo / "kokoro-v1_0.pth"),
    ).to("cpu").eval()
    pipelines = {}
    for language, voices in KOKORO.items():
        for voice, label, lang_code in voices:
            if lang_code not in pipelines:
                pipelines[lang_code] = KPipeline(lang_code=lang_code, repo_id="hexgrad/Kokoro-82M", model=model)
            pipeline = pipelines[lang_code]
            # Load the voice embedding from the same pinned snapshot, not mutable main.
            if voice not in pipeline.voices:
                voice_path = kokoro_repo / "voices" / f"{voice}.pt"
                pipeline.voices[voice] = torch.load(voice_path, map_location="cpu", weights_only=True)
            for index, text in enumerate(PHRASES[language], 1):
                target = mp3_path(language, "kokoro", voice, index)
                if target.exists():
                    continue
                chunks = []
                for _, _, audio in pipeline(text, voice=voice, speed=1):
                    chunks.append(audio.cpu().numpy() if hasattr(audio, "cpu") else np.asarray(audio))
                if not chunks:
                    raise RuntimeError(f"Kokoro returned empty audio: {language}/{voice}/{index}")
                wav = target.with_suffix(".wav")
                wav.parent.mkdir(parents=True, exist_ok=True)
                sf.write(wav, np.concatenate(chunks), 24000)
                append_variants(records, wav, target, {
                    "language": language, "phrase": index, "text": text,
                    "engine": "Kokoro-82M", "voice": label,
                    "license": KOKORO_LICENSES[voice],
                })
                wav.unlink(missing_ok=True)

def generate_piper(records: list[dict]) -> None:
    from huggingface_hub import hf_hub_download
    for language, voices in PIPER.items():
        for model, label, folder, revision in voices:
            model_file = hf_hub_download("rhasspy/piper-voices", f"{folder}/{model}.onnx", revision=revision)
            # Pin the matching config and model card to the same immutable voice revision.
            hf_hub_download("rhasspy/piper-voices", f"{folder}/{model}.onnx.json", revision=revision)
            hf_hub_download("rhasspy/piper-voices", f"{folder}/MODEL_CARD", revision=revision)
            for index, text in enumerate(PHRASES[language], 1):
                target = mp3_path(language, "piper", model, index)
                if target.exists():
                    continue
                wav = target.with_suffix(".wav")
                wav.parent.mkdir(parents=True, exist_ok=True)
                subprocess.run(["piper", "--model", model_file, "--output_file", str(wav)],
                               input=text, text=True, check=True)
                append_variants(records, wav, target, {
                    "language": language, "phrase": index, "text": text,
                    "engine": "Piper", "voice": label,
                    "license": PIPER_LICENSES[model],
                })
                wav.unlink(missing_ok=True)

def generate_mms(records: list[dict]) -> None:
    import torch
    from transformers import AutoTokenizer, VitsModel
    for language, model_id in MMS.items():
        tokenizer = AutoTokenizer.from_pretrained(model_id)
        model = VitsModel.from_pretrained(model_id).to("cpu").eval()
        rate = int(model.config.sampling_rate)
        for index, text in enumerate(PHRASES[language], 1):
            target = mp3_path(language, "mms", model_id.rsplit("-", 1)[-1], index)
            if target.exists():
                continue
            inputs = tokenizer(text, return_tensors="pt")
            with torch.inference_mode():
                audio = model(**inputs).waveform[0].cpu().numpy()
            wav = target.with_suffix(".wav")
            sf.write(wav, audio, rate)
            append_variants(records, wav, target, {
                "language": language, "phrase": index, "text": text,
                "engine": "MMS-TTS", "voice": model_id,
                "license": "CC BY-NC 4.0",
            })
            wav.unlink(missing_ok=True)

def main() -> None:
    started = time.monotonic()
    OUT.mkdir(parents=True, exist_ok=True)
    records: list[dict] = []
    generate_kokoro(records)
    generate_piper(records)
    generate_mms(records)
    expected = sum(len(voices) * len(PHRASES[language]) * 4 for language, voices in KOKORO.items())
    expected += sum(len(voices) * len(PHRASES[language]) * 4 for language, voices in PIPER.items())
    expected += sum(len(PHRASES[language]) * 4 for language in MMS)
    if len(records) != expected:
        raise RuntimeError(f"Expected {expected} encoded files for selected comparison set, got {len(records)}")
    records.sort(key=lambda r: (r["language"], r["phrase"], r["engine"], r["voice"], r["format"], r["bitrate_kbps"]))
    (OUT / "samples.json").write_text(json.dumps({
        "generated_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "elapsed_seconds": round(time.monotonic() - started, 1),
        "count": len(records),
        "records": records
    }, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    total = sum(p.stat().st_size for p in (OUT / "audio").rglob("*") if p.suffix in {".mp3", ".ogg"})
    print(f"Generated {len(records)} encoded sample files; combined audio total {total} bytes; "
          f"elapsed {time.monotonic() - started:.1f}s")

if __name__ == "__main__":
    main()
