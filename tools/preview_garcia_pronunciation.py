#!/usr/bin/env python3
"""Create temporary Kokoro pronunciation comparisons for the surname García.

This script writes only to the workflow artifact directory; it never changes
Guardi's manifests or published audio.
"""
from __future__ import annotations

import os
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import generar_audio as audio  # noqa: E402


def main() -> None:
    output = ROOT / "pronunciation-preview"
    output.mkdir(parents=True, exist_ok=True)
    cache = Path(os.environ.get("RUNNER_TEMP", tempfile.gettempdir())) / "guardi-tts-models"
    tts_config = audio.load_tts_config()
    voice = tts_config["languages"]["en"]
    pipeline = audio.build_kokoro_pipelines(
        tts_config, {"en": voice}, ["en"], cache
    )["en"]

    variants = [
        ("01-original", "My last name is García."),
        ("02-gar-see-uh", "My last name is Gar-see-uh."),
        ("03-gahr-see-uh", "My last name is Gahr-SEE-uh."),
        ("04-gar-see-ah", "My last name is Gar-SEE-ah."),
    ]
    for label, text in variants:
        raw = output / f"{label}.wav"
        opus = output / f"{label}.opus"
        audio.render_kokoro_batch(
            pipeline, voice["voice"], [{"text": text, "raw": raw}]
        )
        audio.encode(raw, opus)
        raw.unlink(missing_ok=True)
        print(f"Created {opus.name} ({text})")

    (output / "README.txt").write_text(
        "Temporary pronunciation comparison for English Kokoro af_heart.\n"
        "01 is the original sentence; 02-04 are synthesis-only phonetic spellings.\n"
        "These files are previews only. No Guardi manifest, visible text, ID, or published audio was changed.\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
