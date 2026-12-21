#!/usr/bin/env python3
"""Generate Guardi audio with a per-language, configurable TTS engine."""
from __future__ import annotations
import argparse, hashlib, json, os, re, shutil, subprocess, tempfile, wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONFIG = ROOT / "tools" / "audio-voices.json"
TTS_CONFIG = ROOT / "audio" / "tts-config.json"
MANIFEST = ROOT / "audio" / "manifest-multilingual.json"
PIPER_VERSION = "1.8.0"

def normalize(text: str) -> str:
    return " ".join(str(text).strip().split()).lower()

def text_hash(text: str) -> str:
    return hashlib.sha1(normalize(text).encode("utf-8")).hexdigest()[:12]

def load_config() -> dict:
    subprocess.run(["node", str(ROOT / "scripts" / "export-audio-voices.mjs"), "--check"], cwd=ROOT, check=True)
    data = json.loads(CONFIG.read_text(encoding="utf-8"))
    if not data:
        raise RuntimeError("audio-voices.json está vacío")
    return data

def load_tts_config() -> dict:
    data = json.loads(TTS_CONFIG.read_text(encoding="utf-8"))
    if data.get("version") != 1 or not isinstance(data.get("languages"), dict):
        raise RuntimeError("audio/tts-config.json tiene una estructura o versión no compatible")
    model = data.get("model", {})
    if model.get("repository") != "hexgrad/Kokoro-82M" or not re.fullmatch(r"[0-9a-f]{40}", str(model.get("revision", ""))):
        raise RuntimeError("La referencia de Kokoro debe estar fijada a un commit inmutable")
    for code, voice in data["languages"].items():
        if code not in {"en", "it", "fr", "de"} or voice.get("engine") not in {"kokoro", "piper"}:
            raise RuntimeError(f"Configuración de voz no compatible para {code}")
        if voice.get("engine") == "kokoro" and (not voice.get("voice") or not voice.get("lang_code") or not re.fullmatch(r"[0-9a-f]{8}", str(voice.get("voice_sha256_prefix", "")))):
            raise RuntimeError(f"Voz Kokoro incompleta o sin hash de control para {code}")
        if voice.get("engine") == "kokoro":
            fallback = voice.get("piper")
            if not isinstance(fallback, dict) or not fallback.get("model") or not re.fullmatch(r"[0-9a-f]{40}", str(fallback.get("revision", ""))):
                raise RuntimeError(f"Plan B Piper incompleto o sin revisión fija para {code}")
        else:
            if not voice.get("model") or not voice.get("repository") or not voice.get("model_path") or not re.fullmatch(r"[0-9a-f]{40}", str(voice.get("revision", ""))):
                raise RuntimeError(f"Configuración Piper principal incompleta para {code}")
    return data


def resolve_voice_config(code: str, config: dict, tts_config: dict) -> dict:
    selected = tts_config.get("languages", {}).get(code)
    if selected is None:
        voice = config[code]
        return {"engine":"piper","voice":voice["model"],"model":voice["model"],"repository":voice["repository"],"model_path":voice["model_path"],"revision":voice["revision"],"attribution":config[code].get("attribution","")}
    if selected["engine"] == "piper":
        voice = selected if selected.get("model") else selected.get("piper", {})
        return {**voice,"engine":"piper","voice":voice.get("voice", voice["model"]),"model":voice["model"]}
    model = tts_config["model"]
    return {**selected,"engine":"kokoro","model":model["repository"],"repository":model["repository"],"revision":model["revision"],"model_license":model["license"],"model_card_url":model["model_card_url"],"provenance_note":model["provenance_note"]}

def export_texts() -> list[dict]:
    output = ROOT / "audio" / ".generated-manifest.json"
    subprocess.run([
        "node", "scripts/export-audio-manifest.mjs", "--all-languages", "--include-planned",
        "--include-sources", "--output", str(output)
    ], cwd=ROOT, check=True)
    exported = json.loads(output.read_text(encoding="utf-8"))
    # The exporter writes the runtime manifest envelope, not a bare list.
    # Keep compatibility with legacy list-shaped exports used by older tooling.
    if isinstance(exported, dict):
        entries = exported.get("entries", [])
    else:
        entries = exported
    if not isinstance(entries, list):
        raise RuntimeError("El manifiesto de audio exportado no contiene una lista de entradas")
    return entries

def select_texts_by_level(texts: list[dict], levels: set[str]) -> list[dict]:
    """Keep requested CEFR sources, tolerating harmless case/whitespace differences."""
    requested = {str(level).strip().upper() for level in levels if str(level).strip()}
    if not requested:
        return texts
    selected = []
    for item in texts:
        raw_sources = item.get("sources", [])
        if not isinstance(raw_sources, list):
            raise RuntimeError(f"Audio source metadata must be a list for {item.get('language')}/{item.get('id')}")
        sources = [
            source for source in raw_sources
            if isinstance(source, dict)
            and str(source.get("level", "")).strip().upper() in requested
        ]
        if sources:
            selected.append({**item, "sources": sources})
    return selected

def download_piper_model(model_id: str, model_path: str, revision: str, cache_dir: Path, expected_sha256: str | None = None, repository: str = "rhasspy/piper-voices", model_card_path: str | None = None) -> tuple[Path, Path]:
    base = f"https://huggingface.co/{repository}/resolve/{revision}/{model_path}"
    voice_dir = cache_dir / revision / repository / model_path
    voice_dir.mkdir(parents=True, exist_ok=True)
    stem = model_id
    onnx = voice_dir / f"{stem}.onnx"
    meta = voice_dir / f"{stem}.onnx.json"
    card = voice_dir / "MODEL_CARD"
    if not onnx.exists():
        subprocess.run(["curl", "--fail", "--location", "--retry", "3",
                        f"{base}/{stem}.onnx", "-o", str(onnx)], check=True)
    if not meta.exists():
        subprocess.run(["curl", "--fail", "--location", "--retry", "3",
                        f"{base}/{stem}.onnx.json", "-o", str(meta)], check=True)
    if not card.exists():
        card_name = model_card_path or "MODEL_CARD"
        card_base = f"https://huggingface.co/{repository}/resolve/{revision}"
        subprocess.run(["curl", "--fail", "--location", "--retry", "3",
                        f"{card_base}/{card_name}", "-o", str(card)], check=True)
    if expected_sha256 and sha256_file(onnx) != expected_sha256:
        raise RuntimeError(f"SHA-256 de Piper no coincide para {model_id}: {sha256_file(onnx)}")
    return onnx, card

def render_batch(model: Path, jobs: list[dict]) -> None:
    """Load one Piper model once and synthesize all its texts through the Python API."""
    from piper import PiperVoice

    voice = PiperVoice.load(str(model))
    for job in jobs:
        job["raw"].parent.mkdir(parents=True, exist_ok=True)
        with wave.open(str(job["raw"]), "wb") as wav_file:
            voice.synthesize_wav(job["text"], wav_file)

def build_kokoro_pipelines(tts_config: dict, resolved: dict, codes: list[str], cache_dir: Path) -> dict:
    import torch
    from huggingface_hub import snapshot_download
    from kokoro import KModel, KPipeline
    model_config = tts_config["model"]
    snapshot = Path(snapshot_download(model_config["repository"], revision=model_config["revision"], cache_dir=str(cache_dir / "huggingface")))
    model = KModel(repo_id=model_config["repository"], config=str(snapshot / "config.json"), model=str(snapshot / "kokoro-v1_0.pth")).to("cpu").eval()
    pipelines = {}
    for code in codes:
        cfg = resolved[code]
        voice_name = cfg["voice"]
        voice_path = snapshot / "voices" / f"{voice_name}.pt"
        if not sha256_file(voice_path).startswith(cfg["voice_sha256_prefix"]):
            raise RuntimeError(f"Hash de la voz Kokoro no coincide para {code}/{voice_name}")
        pipeline = KPipeline(lang_code=cfg["lang_code"], repo_id=model_config["repository"], model=model)
        pipeline.voices[voice_name] = torch.load(voice_path, map_location="cpu", weights_only=True)
        pipelines[code] = pipeline
    return pipelines


def render_kokoro_batch(pipeline, voice_name: str, jobs: list[dict]) -> None:
    import numpy as np
    import soundfile as sf
    for job in jobs:
        chunks = []
        for _, _, audio in pipeline(job["text"], voice=voice_name, speed=1):
            chunks.append(audio.cpu().numpy() if hasattr(audio, "cpu") else np.asarray(audio))
        if not chunks:
            raise RuntimeError(f"Kokoro devolvió audio vacío: {voice_name}")
        job["raw"].parent.mkdir(parents=True, exist_ok=True)
        sf.write(str(job["raw"]), np.concatenate(chunks), 24000)


def encode(raw: Path, destination: Path) -> None:
    destination.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(raw),
        "-ac", "1", "-ar", "24000", "-c:a", "libopus", "-b:a", "24k",
        "-vbr", "on", "-application", "audio", "-frame_duration", "20",
        "-f", "ogg", str(destination)
    ], check=True)

def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()

def take_round_robin_batch(pending: dict, batch_size: int) -> tuple[dict, dict]:
    """Select a bounded, language-balanced batch and retain the remaining jobs."""
    if not isinstance(batch_size, int) or not 1 <= batch_size <= 300:
        raise ValueError("batch_size must be an integer between 1 and 300")
    remaining = {code: list(jobs) for code, jobs in pending.items()}
    selected = {code: [] for code in remaining}
    count = 0
    while count < batch_size:
        progressed = False
        for code in sorted(remaining):
            if remaining[code] and count < batch_size:
                selected[code].append(remaining[code].pop(0))
                count += 1
                progressed = True
        if not progressed:
            break
    return selected, remaining


def take_round_robin_batches(
    pending: dict, batch_size: int, chunk_size: int = 300
) -> tuple[list[dict], dict]:
    """Split one activation into bounded, balanced chunks without reloading TTS models."""
    if not isinstance(batch_size, int) or not 1 <= batch_size <= 600:
        raise ValueError("batch_size must be an integer between 1 and 600")
    if not isinstance(chunk_size, int) or not 1 <= chunk_size <= 300:
        raise ValueError("chunk_size must be an integer between 1 and 300")

    remaining = {code: list(jobs) for code, jobs in pending.items()}
    batches = []
    selected_count = 0
    while selected_count < batch_size:
        chunk_limit = min(chunk_size, batch_size - selected_count)
        batch, remaining = take_round_robin_batch(remaining, chunk_limit)
        chunk_count = sum(len(jobs) for jobs in batch.values())
        if chunk_count == 0:
            break
        batches.append(batch)
        selected_count += chunk_count
    return batches, remaining


def select_review_entries(entries: list[dict], pending_keys: set[tuple[str, str]]) -> list[dict]:
    """Keep Whisper review scoped to exact language + text-hash pairs."""
    return [
        entry for entry in entries
        if (entry.get("language"), entry.get("id")) in pending_keys
    ]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--dry-run", action="store_true",
                        help="exporta y filtra textos, pero no descarga modelos ni genera audio")
    parser.add_argument("--language", action="append")
    parser.add_argument("--level", action="append", choices=["A1", "A2", "B1", "B2"],
                        help="limita la generación a uno o varios niveles CEFR")
    parser.add_argument("--batch-size", type=int, default=150,
                        help="máximo de clips nuevos por activación (1–600; tandas internas de hasta 300)")
    args = parser.parse_args()
    if not 1 <= args.batch_size <= 600:
        parser.error("--batch-size debe estar entre 1 y 600")
    config = load_config()
    tts_config = load_tts_config()
    selected = set(args.language or ["en", "it", "fr"])
    unknown = selected - set(config)
    if unknown:
        raise SystemExit(f"Idiomas desconocidos: {', '.join(sorted(unknown))}")

    exported_texts = export_texts()
    texts = [item for item in exported_texts if item.get("language") in selected]
    language_count = len(texts)
    requested_levels = set(args.level or [])
    texts = select_texts_by_level(texts, requested_levels)
    if not texts:
        source_levels = sorted({
            str(source.get("level", "<missing>"))
            for item in exported_texts
            if item.get("language") in selected
            for source in (item.get("sources") if isinstance(item.get("sources"), list) else [])
            if isinstance(source, dict)
        })
        raise SystemExit(
            "No se exportaron textos para los filtros seleccionados: "
            f"idiomas={sorted(selected)}, niveles={sorted(requested_levels)}, "
            f"entradas_del_idioma={language_count}, niveles_disponibles={source_levels}."
        )
    print(
        f"Textos seleccionados: {len(texts)} "
        f"(idiomas={','.join(sorted(selected))}; "
        f"niveles={','.join(sorted(requested_levels)) or 'todos'})."
    )
    if args.dry_run:
        (ROOT / "audio" / ".generated-manifest.json").unlink(missing_ok=True)
        return

    cache = Path(os.environ.get("RUNNER_TEMP", tempfile.gettempdir())) / "guardi-tts-models"
    cache.mkdir(parents=True, exist_ok=True)
    active_codes = sorted({item["language"] for item in texts})
    previous_manifest = {}
    if MANIFEST.exists():
        try:
            parsed = json.loads(MANIFEST.read_text(encoding="utf-8"))
            if isinstance(parsed, dict):
                previous_manifest = parsed
        except (json.JSONDecodeError, OSError):
            previous_manifest = {}
    resolved = {code: resolve_voice_config(code, config, tts_config) for code in active_codes}
    previous_voice_configs = previous_manifest.get("voice_configs", {})
    previous_entries = {
        (entry.get("language"), entry.get("id")): entry
        for entry in previous_manifest.get("entries", [])
        if isinstance(entry, dict)
    }
    can_reuse_version = previous_manifest.get("version") == 2
    voice_signatures = {code:{key:cfg.get(key) for key in ("engine","voice","repository","revision","model_path","lang_code")} for code,cfg in resolved.items()}
    models = {}
    kokoro_codes = [code for code in active_codes if resolved[code]["engine"] == "kokoro"]
    for code in active_codes:
        cfg = resolved[code]
        if cfg["engine"] == "piper":
            model, card = download_piper_model(cfg["model"], cfg["model_path"], cfg["revision"], cache, cfg.get("onnx_sha256"), cfg.get("repository", "rhasspy/piper-voices"), cfg.get("model_card_path"))
            models[code] = model
            published_card = ROOT / "audio" / "voices" / code / "MODEL_CARD"
            published_card.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(card, published_card)
    kokoro_pipelines = build_kokoro_pipelines(tts_config, resolved, kokoro_codes, cache) if kokoro_codes else {}

    generated = reused = 0
    entries = []
    available_ids = {code: set() for code in active_codes}
    pending = {code: [] for code in active_codes}
    with tempfile.TemporaryDirectory() as tmp:
        tmpdir = Path(tmp)
        for item in texts:
            code = item["language"]
            cfg = config[code]
            digest = text_hash(item["text"])
            relative = f"audio/{code}/{digest}.opus"
            destination = ROOT / relative
            previous_entry = previous_entries.get((code, digest), {})
            previous_entry_signature = previous_entry.get("voice_signature")
            if (previous_entry_signature is None and can_reuse_version
                    and previous_voice_configs.get(code) == voice_signatures[code]):
                previous_entry_signature = voice_signatures[code]
            can_reuse = (
                destination.is_file()
                and not args.force
                and previous_entry_signature == voice_signatures[code]
            )
            if can_reuse:
                reused += 1
                available_ids[code].add(digest)
            else:
                pending[code].append({
                    "text": item["text"],
                    "raw": tmpdir / f"{code}-{digest}.wav",
                    "destination": destination
                })
            entries.append({
                "id": digest, "language": code, "locale": cfg["locale"],
                "text": item["text"], "file": "./" + relative,
                "sources": item.get("sources", []),
                "voice_signature": voice_signatures[code]
            })

        batches, remaining_pending = take_round_robin_batches(pending, args.batch_size)
        generated_keys = set()
        for batch_number, batch in enumerate(batches, start=1):
            print(f"Tanda interna {batch_number}/{len(batches)} (máximo 300 clips).")
            for code in active_codes:
                jobs = batch[code]
                if not jobs:
                    continue
                if resolved[code]["engine"] == "piper":
                    render_batch(models[code], jobs)
                else:
                    render_kokoro_batch(kokoro_pipelines[code], resolved[code]["voice"], jobs)
                for job in jobs:
                    encode(job["raw"], job["destination"])
                    available_ids[code].add(job["destination"].stem)
                    generated_keys.add((code, job["destination"].stem))
                    generated += 1

    entries = [
        entry for entry in entries
        if entry["id"] in available_ids.get(entry["language"], set())
    ]
    pending_keys = generated_keys
    remaining_count = sum(len(batch) for batch in remaining_pending.values())
    review_dir = ROOT / "artifacts" / "whisper"
    review_dir.mkdir(parents=True, exist_ok=True)
    review_manifest = select_review_entries(entries, pending_keys)
    (review_dir / "review-manifest.json").write_text(json.dumps(review_manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    entries.sort(key=lambda x: (x["language"], x["id"]))
    for entry in entries:
        levels = entry.get("levels") or [
            source.get("level") for source in entry.get("sources", [])
            if source.get("level") in {"A1", "A2", "B1", "B2"}
        ]
        entry["levels"] = [level for level in ("A1", "A2", "B1", "B2") if level in set(levels)]

    # Preserve every non-selected language: --language en must not rewrite IT/FR or other libraries.
    preserved_entries = [entry for entry in previous_manifest.get("entries", []) if entry.get("language") not in active_codes]
    entries = preserved_entries + entries
    entries.sort(key=lambda x: (x.get("language", ""), x.get("id", "")))
    default_voice_configs = {
        code: {key: cfg.get(key) for key in ("engine", "voice", "repository", "revision", "model_path", "lang_code")}
        for code, cfg in ((code, resolve_voice_config(code, config, tts_config)) for code in config)
    }
    voice_configs = default_voice_configs
    voice_configs.update(previous_manifest.get("voice_configs", {}))
    voice_configs.update(voice_signatures)
    voice_revisions = dict(previous_manifest.get("voice_revisions", {}))
    for code in active_codes:
        if resolved[code]["engine"] == "piper": voice_revisions[code] = resolved[code]["revision"]
        else: voice_revisions.pop(code, None)
    runtime_entries = [
        {key: entry[key] for key in ("id", "language", "locale", "text", "file", "voice_signature") if key in entry}
        for entry in entries
    ]
    manifest = {"version":2,"engine":"per-language","piper_version":PIPER_VERSION if any(cfg["engine"]=="piper" for cfg in resolved.values()) else None,"voice_revisions":voice_revisions,"voice_configs":voice_configs,"languages":config,"entries":runtime_entries}
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
                        encoding="utf-8")

    for code in active_codes:
        language_entries = [entry for entry in entries if entry["language"] == code]
        if not language_entries:
            continue
        # During partial batches, keep unprocessed clips on disk. Cleanup is
        # safe only after every pending clip for this language has been generated.
        expected_files = {entry["id"] + ".opus" for entry in language_entries}
        language_dir = ROOT / "audio" / code
        if not remaining_pending.get(code):
            for pattern in ("*.mp3", "*.opus"):
                for candidate in language_dir.glob(pattern):
                    if candidate.name not in expected_files:
                        candidate.unlink()
        audio_hashes = {}
        for entry in language_entries:
            audio_file = ROOT / entry["file"].removeprefix("./")
            if not audio_file.is_file():
                raise RuntimeError(f"Falta el audio Opus generado: {audio_file}")
            audio_hashes[entry["id"]] = sha256_file(audio_file)

        inventory_path = ROOT / "audio" / code / "manifest.json"
        metadata_path = ROOT / "audio" / code / "metadata.json"
        inventory_path.parent.mkdir(parents=True, exist_ok=True)
        metadata_path.parent.mkdir(parents=True, exist_ok=True)
        inventory_path.write_text(
            json.dumps(language_entries, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8"
        )
        metadata = {}
        if metadata_path.exists():
            try:
                parsed_metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
                if isinstance(parsed_metadata, dict):
                    metadata = parsed_metadata
            except json.JSONDecodeError:
                metadata = {}
        selected_voice = resolved[code]
        if selected_voice["engine"] == "kokoro":
            model_license = "Apache-2.0 (pesos del modelo únicamente; no asigna licencia individual a los datos de entrenamiento ni a los audios generados)"
            model_license_url = selected_voice.get("model_card_url", "https://huggingface.co/hexgrad/Kokoro-82M")
            model_card = model_license_url
            model_attribution = "hexgrad/Kokoro-82M; revisar docs/AUDIO.md para procedencia específica y atribución SIWIS."
        else:
            model_license = "Consultar MODEL_CARD para dataset y cadena de entrenamiento"
            model_license_url = "./audio/voices/" + code + "/MODEL_CARD"
            model_card = model_license_url
            model_attribution = selected_voice.get("attribution", "Piper voice model; consult MODEL_CARD for dataset attribution")
        metadata.update({"engine":selected_voice["engine"],"voice":("Kokoro / " if selected_voice["engine"]=="kokoro" else "Piper / ")+selected_voice["voice"],"model":selected_voice["model"],"repository":selected_voice["repository"],"revision":selected_voice["revision"],"model_card":model_card,"model_license":model_license,"model_license_url":model_license_url,"model_attribution":model_attribution,"voice_provenance":selected_voice.get("provenance",selected_voice.get("attribution","")),"voice_dataset":selected_voice.get("dataset"),"voice_dataset_license":selected_voice.get("dataset_license"),"voice_attribution":selected_voice.get("attribution","unknown"),"voice_rights_note":selected_voice.get("model_rights_note",""),"formats":["opus"],"audio_hashes":audio_hashes})
        metadata_path.write_text(
            json.dumps(metadata, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8"
        )
    attribution_lines = ["# Atribución de voces de Guardi","","La configuración de motor y voz es por idioma: audio/tts-config.json.","Los pesos Kokoro se descargan solo en GitHub Actions; no se incluyen en la PWA.",""]
    all_codes = sorted(voice_configs)
    all_resolved = {code: resolve_voice_config(code, config, tts_config) for code in all_codes if code in config}
    for code in all_codes:
        cfg = all_resolved.get(code)
        if not cfg: continue
        attribution_lines.append(f"## {code}: {cfg['engine']} / {cfg['voice']}")
        if cfg["engine"] == "kokoro":
            attribution_lines.append("Pesos: Apache 2.0 — https://huggingface.co/hexgrad/Kokoro-82M")
            attribution_lines.append("Procedencia y límites de la voz: consultar docs/AUDIO.md.")
            if code == "fr": attribution_lines.append("Atribución SIWIS CC BY 4.0: Yamagishi, Junichi; Honnet, Pierre-Edouard; Garner, Philip; Lazaridis, Alexandros (2017), The SIWIS French Speech Synthesis Database, 2016, University of Edinburgh CSTR, https://doi.org/10.7488/ds/1705. Licencia: https://creativecommons.org/licenses/by/4.0/")
        else:
            attribution_lines.append("Repositorio Piper: https://huggingface.co/rhasspy/piper-voices")
            attribution_lines.append("Revisión fijada: " + cfg["revision"])
            attribution_lines.append("Atribución: " + cfg.get("attribution_text", cfg.get("attribution", "consultar MODEL_CARD")))
            if cfg.get("model_rights_note"): attribution_lines.append("Nota de derechos: " + cfg["model_rights_note"])
            if (ROOT / "audio" / "voices" / code / "MODEL_CARD").is_file(): attribution_lines.append("MODEL_CARD: ./voices/" + code + "/MODEL_CARD")
        attribution_lines.append("")
    attribution_lines.append("Los metadatos de procedencia no equivalen a asesoría legal ni a una garantía sobre derechos de todos los audios generados.")
    (ROOT / "audio" / "VOICE_ATTRIBUTION.md").write_text("\n".join(attribution_lines) + "\n", encoding="utf-8")
    (ROOT / "audio" / ".generated-manifest.json").unlink(missing_ok=True)
    total = sum(p.stat().st_size for p in (ROOT / "audio").rglob("*.mp3")) + sum(p.stat().st_size for p in (ROOT / "audio").rglob("*.opus"))
    print(f"Audio Opus: {generated} nuevos, {reused} reutilizados, {len(entries)} disponibles en manifiesto.")
    print(f"Tandas internas procesadas: {len(batches)}.")
    print(f"Pendientes para siguientes activaciones: {remaining_count}.")
    print(f"Tamaño total de audio: {total / 1024 / 1024:.2f} MiB.")
    for code in sorted(selected):
        print(f"{code}: {sum(e['language'] == code for e in entries)} textos")

if __name__ == "__main__":
    main()
