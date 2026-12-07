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



def prepare_committed_manifest(entries, metadata):
    voice_signature = {
        "engine": metadata["engine"],
        "voice": metadata["model"],
        "repository": metadata["repository"],
        "revision": metadata["revision"],
        "model_path": "onnx",
        "lang_code": None,
    }
    committed = []
    for entry in entries:
        if entry.get("language") != "de":
            continue
        audio_id = entry.get("id")
        if not isinstance(audio_id, str):
            raise ValueError("German manifest contains an entry without a valid ID")
        normalized = {key: value for key, value in entry.items() if key != "normalized"}
        normalized["locale"] = normalized.get("locale") or "de-DE"
        normalized["file"] = normalized.get("file") or f"./audio/de/{audio_id}.opus"
        normalized["voice_signature"] = normalized.get("voice_signature") or voice_signature
        committed.append(normalized)
    return committed


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--limit", type=int, default=0, help="maximum missing clips; 0 means all")
    parser.add_argument("--dry-run", action="store_true", help="list missing clips without synthesizing")
    parser.add_argument("--manifest", default=str(MANIFEST), help="input manifest (may include draft curriculum)")
    parser.add_argument("--output-manifest", default=str(MANIFEST), help="committed manifest path after successful generation")
    args = parser.parse_args()
    if args.limit < 0:
        parser.error("--limit cannot be negative")
    manifest_path = Path(args.manifest)
    if not manifest_path.is_absolute():
        manifest_path = ROOT / manifest_path
    output_manifest_path = Path(args.output_manifest)
    if not output_manifest_path.is_absolute():
        output_manifest_path = ROOT / output_manifest_path
    if not manifest_path.is_file() or not METADATA.is_file():
        parser.error("German audio input manifest and metadata must exist")
    entries = load_json(manifest_path)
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
    committed_entries = prepare_committed_manifest(entries, metadata)
    hashes = {}
    expected_ids = set()
    for entry in committed_entries:
        if entry.get("language") != "de":
            continue
        audio_id = entry.get("id")
        if not isinstance(audio_id, str):
            raise SystemExit("German manifest contains an entry without a valid ID")
        if audio_id in expected_ids:
            raise SystemExit(f"Duplicate German audio ID in manifest: {audio_id}")
        expected_ids.add(audio_id)
        relative = entry.get("file", f"./audio/de/{audio_id}.opus")
        target = (ROOT / relative.removeprefix("./")).resolve()
        if ROOT not in target.parents:
            raise SystemExit(f"Unsafe audio path for {audio_id}: {relative}")
        if not target.is_file() or target.stat().st_size == 0:
            raise SystemExit(f"Missing or empty German Opus file: {target}")
        hashes[audio_id] = sha256(target)
    if not expected_ids:
        raise SystemExit("German audio manifest is empty")
    metadata["audio_hashes"] = hashes
    metadata["formats"] = ["opus"]
    METADATA.write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    output_manifest_path.parent.mkdir(parents=True, exist_ok=True)
    output_manifest_path.write_text(json.dumps(committed_entries, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")



if __name__ == "__main__":
    main()
