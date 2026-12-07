#!/usr/bin/env python3
"""Generate missing German B2 Opus clips with the pinned Thorsten CC0 Piper voice."""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "audio" / "de" / "manifest.json"
METADATA = ROOT / "audio" / "de" / "metadata.json"
MODEL = ROOT / "onnx" / "de_DE-thorsten_cc0-medium.onnx"
VOICE = "de_DE-thorsten_cc0-medium"
REPOSITORY = "Thorsten-Voice/Piper-Thorsten-CC0"
REVISION = "9beb8542b91ec176ad58adbf9f6085f96b6caa17"


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def select_missing(entries, limit: int):
    selected = []
    seen = set()
    for entry in entries:
        if entry.get("language") != "de" or "B2" not in entry.get("levels", []):
            continue
        unit_numbers = []
        for source in entry.get("sources", []):
            match = re.fullmatch(r"de_b2_u(\d+)", source.get("unit", ""))
            if source.get("level") == "B2" and match:
                unit_numbers.append(int(match.group(1)))
        if not unit_numbers or not any(25 <= number <= 50 for number in unit_numbers):
            continue
        audio_id = entry.get("id")
        if not isinstance(audio_id, str) or audio_id in seen:
            continue
        seen.add(audio_id)
        relative = entry.get("file", f"./audio/de/{audio_id}.opus")
        target = (ROOT / relative.removeprefix("./")).resolve()
        if ROOT not in target.parents:
            raise ValueError(f"Unsafe audio path for {audio_id}: {relative}")
        if target.is_file():
            continue
        selected.append((entry, target))
    return selected if limit == 0 else selected[:limit]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--limit", type=int, default=0, help="maximum missing clips; 0 means all")
    parser.add_argument("--dry-run", action="store_true", help="list missing clips without synthesizing")
    args = parser.parse_args()
    if args.limit < 0:
        parser.error("--limit cannot be negative")
    if not MANIFEST.is_file() or not METADATA.is_file():
        parser.error("German audio manifest and metadata must exist")
    entries = load_json(MANIFEST)
    metadata = load_json(METADATA)
    if metadata.get("engine") != "piper" or metadata.get("model") != VOICE:
        raise SystemExit("German audio metadata does not match the pinned Thorsten CC0 voice")
    if metadata.get("revision") != REVISION:
        raise SystemExit("German audio metadata revision differs from the pinned model revision")
    missing = select_missing(entries, args.limit)
    print(f"German B2 missing Opus clips: {len(missing)}")
    if args.dry_run:
        for entry, target in missing:
            print(f"{entry['id']}\t{target.relative_to(ROOT)}\t{entry['text']}")
        return
    if not MODEL.is_file():
        raise SystemExit(f"Piper model not found: {MODEL}")
    for position, (entry, target) in enumerate(missing, 1):
        target.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(prefix="guardi-de-audio-") as temporary:
            wav = Path(temporary) / "speech.wav"
            subprocess.run(
                [sys.executable, "-m", "piper", "-m", str(MODEL), "-f", str(wav)],
                input=entry["text"], text=True, check=True,
            )
            subprocess.run([
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", str(wav), "-ac", "1", "-ar", "24000",
                "-c:a", "libopus", "-b:a", "24k", "-vbr", "on",
                "-compression_level", "10", str(target),
            ], check=True)
        print(f"[{position}/{len(missing)}] {entry['id']} {entry['text']}")
    hashes = metadata.setdefault("audio_hashes", {})
    for entry in entries:
        if entry.get("language") != "de":
            continue
        relative = entry.get("file", f"./audio/de/{entry['id']}.opus")
        target = (ROOT / relative.removeprefix("./")).resolve()
        if target.is_file():
            hashes[entry["id"]] = sha256(target)
    expected_ids = {entry["id"] for entry in entries if entry.get("language") == "de"}
    actual_ids = {audio_id for audio_id in hashes if audio_id in expected_ids}
    missing_hashes = sorted(expected_ids - actual_ids)
    if missing_hashes:
        raise SystemExit(f"Missing SHA-256 hashes for {len(missing_hashes)} German manifest entries: {missing_hashes[:10]}")
    metadata["formats"] = ["opus"]
    METADATA.write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Updated SHA-256 metadata for {len(actual_ids)} German clips")


if __name__ == "__main__":
    main()
