#!/usr/bin/env python3
"""Run a conservative Whisper transcription screen with one report per language."""
from __future__ import annotations
import argparse, csv, hashlib, json, os
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
LANGUAGE_NAMES = {"en": "en", "it": "it", "fr": "fr", "pt-BR": "pt", "de": "de"}

def normalize(value: str) -> list[str]:
    import re
    return re.sub(r"[^\w\s]", " ", str(value or "").lower(), flags=re.UNICODE).split()

def edit_distance(left: list[str], right: list[str]) -> int:
    previous = list(range(len(right) + 1))
    for i, token in enumerate(left, 1):
        current = [i]
        for j, other in enumerate(right, 1):
            current.append(min(current[-1] + 1, previous[j] + 1, previous[j - 1] + (token != other)))
        previous = current
    return previous[-1]

def match_score(expected: str, transcript: str) -> float:
    left, right = normalize(expected), normalize(transcript)
    if not left and not right: return 1.0
    return max(0.0, 1.0 - edit_distance(left, right) / max(len(left), len(right), 1))

def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("--languages", default="en,it,fr")
    p.add_argument("--model", choices=("base", "small"), default="base")
    p.add_argument("--manifest", type=Path, default=ROOT / "audio" / "manifest-multilingual.json")
    p.add_argument("--audio-root", type=Path, default=ROOT)
    p.add_argument("--report-dir", type=Path, default=ROOT / "artifacts" / "whisper")
    p.add_argument("--threshold", type=float, default=0.90)
    args = p.parse_args()
    languages = [x.strip() for x in args.languages.split(",") if x.strip()]
    if not languages or set(languages) - set(LANGUAGE_NAMES): raise SystemExit("Idiomas permitidos: en,it,fr,pt-BR,de")
    entries = json.loads(args.manifest.read_text(encoding="utf-8"))
    selected_by_language = {code: [e for e in entries if e.get("language") == code] for code in languages}
    import torch, whisper
    torch.set_num_threads(min(4, max(1, torch.get_num_threads())))
    model = whisper.load_model(args.model, device="cpu", download_root=os.environ.get("WHISPER_CACHE_DIR")) if any(selected_by_language.values()) else None
    args.report_dir.mkdir(parents=True, exist_ok=True)
    totals = {}
    for code in languages:
        selected = selected_by_language[code]
        rows = []
        for index, entry in enumerate(selected, 1):
            relative = str(entry.get("file") or f"audio/{code}/{entry['id']}.opus").removeprefix("./")
            audio = args.audio_root / relative
            if not audio.is_file(): transcript, score, status = "", 0.0, "falló"
            else:
                result = model.transcribe(str(audio), language=LANGUAGE_NAMES[code], task="transcribe", fp16=False, verbose=False)
                transcript = str(result.get("text", "")).strip()
                score = match_score(entry["text"], transcript)
                status = "revisar" if score < args.threshold else "coincide"
            digest = hashlib.sha256(audio.read_bytes()).hexdigest() if audio.is_file() else ""
            rows.append({"id":entry["id"],"language":code,"expected":entry["text"],"transcript":transcript,"match_score":f"{score:.4f}","status":status,"audio_sha256":digest})
            print(f"[{code} {index}/{len(selected)}] {entry['id']} {status} {score:.3f}", flush=True)
        rows.sort(key=lambda row: float(row["match_score"]))
        report = args.report_dir / code / "whisper-review.csv"
        report.parent.mkdir(parents=True, exist_ok=True)
        fields = ["id","language","expected","transcript","match_score","status","audio_sha256"]
        with report.open("w", encoding="utf-8-sig", newline="") as stream:
            writer = csv.DictWriter(stream, fieldnames=fields); writer.writeheader(); writer.writerows(rows)
        summary = {"language":code,"audios":len(rows),"matched":sum(r["status"]=="coincide" for r in rows),"review":sum(r["status"]=="revisar" for r in rows),"failed":sum(r["status"]=="falló" for r in rows),"threshold":args.threshold,"report":str(report),"warning":"Whisper es un filtro, no una certificación de pronunciación."}
        (report.parent / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
        totals[code] = summary
    print(json.dumps(totals, ensure_ascii=False, indent=2))

if __name__ == "__main__": main()
