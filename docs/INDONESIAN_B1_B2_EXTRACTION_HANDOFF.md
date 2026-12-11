# Indonesian B1/B2 externalization handoff

Last verified: 2026-12-10  
Repository: `luisequeira612-commits/bahasa-studio`

## Current status

- PR #1296: asynchronous, race-safe level selection — merged.
- PR #1297: strict validation of curriculum block unit integrity — merged.
- PR #1298: derive and validate B1/B2 `unitNumber` from canonical unit IDs — merged.
- Indonesian B1/B2 are **not yet externalized**. No initial-payload reduction has been delivered by these PRs.
- The canonical extraction baselines remain pinned in `tests/curriculum-extraction.test.js`.

## Verified source layout

- `index.html` is 1,933,106 bytes at the verified revision.
- Indonesian A1 is already external in `curriculum-a1.js` (953,980 bytes).
- Indonesian A2 is already external in `curriculum-a2.js` (1,046,981 bytes).
- Indonesian B1 and B2 remain authored inline in the `CourseData` declaration in `index.html`.
- `scripts/load-inline-b1-curriculum.mjs` and `scripts/load-inline-b2-curriculum.mjs` extract those inline levels, injecting A1/A2 from the standalone files. They now derive `unitNumber` only from canonical IDs and reject non-sequential IDs.
- Pinned baseline: B1 = 50 units / 250 lessons / 1,022 exercises; B2 = 60 units / 300 lessons / 990 exercises. Keep the exact SHA-256 and JSON byte assertions in the extraction test unchanged unless a reviewed curriculum edit intentionally changes the source.

## Integration blockers that must be resolved before removing inline data

1. **Language registry:** `language-manager.js` currently registers Indonesian only with A1 and A2 paths and sets `initialLevels` to A1/A2. B1/B2 manifest paths do not yet exist.
2. **Loader contract:** `CurriculumLoader.resolveContent()` only accepts manifest paths beginning with `./languages/`. Future Indonesian B1/B2 manifests must live under that tree and be registered in the language config.
3. **Synchronous consumers:** the current learning-level and vocabulary paths still assume units are synchronously available. Audit every consumer before replacing inline units with descriptors:
   - `getLearningLevels()` / `getLevels()` and callers that use `level.units`;
   - SRS vocabulary collection, progress, level unlocks and course route;
   - dictionary and vocabulary search;
   - backup export/import and restoration of IDs for unloaded levels;
   - assessment and lesson selection.
4. **Tap translation:** `tap-translation.js` builds vocabulary from `getLearningLevels()` and separately scans `CourseData.levels` for Indonesian `translate_es_id` exercises. Both sources would become incomplete if B1/B2 were unloaded without a metadata index or equivalent lookup.
5. **Offline:** the Service Worker currently has a static asset list. Future Indonesian manifests and unit-block files must be included in offline behavior, and tests must cover a previously downloaded block reopening without network.
6. **Startup:** only remove B1/B2 from `index.html` after the async data contract and all synchronous consumers have been migrated. Do not leave descriptors that consumers treat as full levels.

## Safe extraction target

- Use `languages/id/curriculum/b1/index.js` and `languages/id/curriculum/b2/index.js` as manifests.
- Store unit blocks in sibling files under each level directory, with block sizes chosen from measured payload size (initial proposal: 5 units per block).
- Every unit must retain its original ID and authored fields and gain only the derived `unitNumber` metadata required by the block loader.
- Manifests must publish all 50 B1 units and 60 B2 units, with complete, non-overlapping block coverage.
- Build a compact vocabulary/exercise metadata index that preserves all vocabulary IDs and Indonesian phrase-translation candidates without loading all lesson bodies.
- Compare canonical fingerprints before and after extraction; compare initial HTML bytes, block bytes, request counts, startup timing, and offline behavior.

## Execution order

1. Complete consumer inventory and define the async level/vocabulary interfaces.
2. Implement metadata indexes and compatibility adapters while inline B1/B2 remain authoritative.
3. Generate manifests and blocks; verify every canonical fingerprint and unit count.
4. Migrate consumers and add backup/SRS/dictionary/translation regression tests.
5. Update Service Worker and offline tests.
6. Remove B1/B2 inline data only after the above checks pass.
7. Measure the real initial payload reduction and document the result.

## Do not do

- Do not delete or rewrite A1/A2 curriculum files as part of this B1/B2 task.
- Do not regenerate authored content, IDs, exercise answers, or vocabulary IDs.
- Do not change validated Portuguese or English content.
- Do not claim performance improvement until `index.html` has actually become smaller and measurements are recorded.

## Metadata-index preparation — 2026-12-10

- Added `scripts/build-indonesian-metadata-index.mjs` as a reproducible builder. It reads A1/A2 from their canonical standalone scripts and B1/B2 through the existing validated inline extractors; it does not evaluate the app runtime.
- The output schema (v1) contains stable vocabulary IDs, Indonesian/Spanish forms, example pairs, recognized alias fields, other unrecognized vocabulary metadata (preserved rather than discarded), level references for reused IDs, and authored `translate_es_id` prompt/answer candidates from unit-level and lesson-level exercise arrays. Prompt parsing follows the existing tap-translation parser contract, and B2 candidates are limited to U1–U60 exactly as in runtime.
- Reused vocabulary IDs are deduplicated when their Indonesian headword agrees after Unicode normalization and case folding. Capitalization variants, level-specific Spanish translations, and example pairs are retained as explicit level/unit variants; aliases and additional metadata are merged without discarding array shape. A genuinely different Indonesian headword for the same ID fails the build instead of silently choosing one.
- Behavior tests cover ID preservation, repeated B1/B2 references, alias/example/extra-metadata retention, both exercise locations, conflicting-ID rejection, the B2 U60 boundary, and a build from the complete canonical A1–B2 source. The test is included in `quality:tests`.
- This is a preparation step only: the generated JSON is not yet loaded by the app, no runtime consumer has been migrated, and no initial-payload reduction is claimed. The next step is to run the builder against the full canonical data, record real counts/bytes, and compare the output against the existing extraction fingerprints before defining consumer adapters.


## Metadata-index preparation integrated — 2026-12-10

- PR #1300 is merged in main (squash commit `7a378b856646031cec60be2aab7daa33f77d0258`).
- Builder: `scripts/build-indonesian-metadata-index.mjs`; command: `npm run curriculum:id-metadata-index`; focused tests: `tests/indonesian-metadata-index.test.mjs`.
- The index is generated from canonical A1/A2 standalone scripts and B1/B2 inline extractors. It is not loaded by the app yet. No initial-payload reduction is delivered by this preparation PR.
- Reused IDs preserve case variants, level/unit-specific Spanish translations and examples. Alias arrays and additional metadata are retained. Truly conflicting Indonesian headwords fail closed.
- CI on the exact PR HEAD passed JavaScript type checks and the complete regression workflow, including offline quality reports and browser tests.

## Next runtime migration — required order

1. Execute the builder reproducibly and record total JSON bytes, vocabulary count, translation-candidate count and per-level/unit coverage. Compare canonical IDs and existing extraction fingerprints.
2. Define a small metadata lookup API that can resolve a vocabulary ID synchronously without loading lesson blocks. It must expose canonical IDs, display text/translation variants, aliases and level/unit references; preserve the current first-authored display behavior unless a caller explicitly requests a level-specific variant.
3. Migrate backup validation first: valid B1/B2 SRS IDs must not be discarded when those levels are unloaded. Keep `validateBackup()` synchronous unless a separate versioned async restore contract is designed.
4. Migrate SRS due-item/session lookup and dictionary vocabulary lookup against the metadata API. Confirm that B2 vocabulary remains resolvable even when its exercise blocks are absent.
5. Migrate tap translation: use metadata vocabulary for single-word candidates and indexed `translate_es_id` candidates for phrase fallback; preserve the current B2 U1–U60 boundary and Spanish prompt parser semantics.
6. Only after all consumer tests pass, replace inline B1/B2 data with lightweight descriptors and external manifest/block files. Keep the pinned B1/B2 SHA-256 and compare canonical source after removing only derived `unitNumber`.
7. Keep manifests/blocks out of app-shell precache. Verify successful online caching and reopening a previously visited block offline. Do not modify `AUDIO_CACHE_NAME=guardi-audio-v2`.

**Non-negotiable:** do not delete the inline B1/B2 source while any synchronous consumer can still mistake an unloaded descriptor for a complete curriculum. The metadata JSON is a preparation artifact, not a substitute for the full lesson curriculum.


## Metadata inventory measured — 2026-12-11

PR #1303 merged: `61b8ec75e1dd873fa2b3b09867b518d257f7397b`. The generated artifact from exact HEAD `1589d74809107c5e3f83227c396c80691fe594d4` was downloaded and inspected:
- JSON bytes: 468,044 uncompressed; artifact ZIP: 77,497 bytes.
- Vocabulary: 1,047 unique stable IDs (A1 309, A2 492, B1 194, B2 52).
- Translation candidates: 1,105 (A1 364, A2 256, B1 229, B2 256); 800 distinct source/target pairs; zero candidates with blank source/target.
- 47 vocabulary IDs appear in more than one level; 74 records have multiple references. Preserve all references and level-specific text/translation/example variants.
- The JSON index is not a runtime asset. Do not fetch the full 468 KB index at startup. Design a compact synchronous ID registry for backup validation and a separate on-demand lookup for SRS/dictionary/translation. Keep authored lesson bodies separate.
- No curriculum extraction has happened; B1/B2 remain inline and index.html size has not decreased.


## Split metadata assets integrated — 2026-12-11

- PR #1302 merged: `ada8931d7c858b4facfa7e3096c6835abbee068e`. `indonesian-metadata.js` exposes a synchronous adapter for ID checks, context-specific text/translation/example variants, level/unit references, and authored translation candidates. A requested level/unit does not silently inherit another context's variant.
- PR #1305 merged: `d3d29a56a7b8c9d3a1acd767ee07af175f2954ce`. `buildIndonesianMetadataAssets(index)` splits the canonical metadata into:
  - `indonesian-vocabulary-ids.js`: tiny synchronous ID registry;
  - `indonesian-vocabulary-index.json`: vocabulary records and variants;
  - `indonesian-translation-candidates.json`: authored phrase-translation candidates.
- The exact PR HEAD `cc62850c6a7168b57e6d38efe2c53e6db6c03051` passed JavaScript type checks, Regression tests, the combined-index build and the dedicated split-assets workflow. The split-assets job built and uploaded artifact `indonesian-metadata-split-assets` (ZIP: 82,644 bytes).
- Canonical counts: 1,047 unique vocabulary IDs and 1,105 translation candidates. The split files are currently build artifacts, not runtime-loaded assets. No runtime consumer has been switched.
- No app-shell, `index.html`, language registry, SRS, dictionary, backup, curriculum, Service Worker or offline behavior was changed by #1305. B1/B2 remain inline; no initial-payload reduction is claimed.

## Next implementation boundary

1. Materialize a deterministic, versioned ID registry as an application asset and load it synchronously before backup validation can run. Add a guard that fails closed if the registry is absent or malformed; preserve the existing synchronous `validateBackup()` contract and backup JSON v3.
2. Keep vocabulary details and translation candidates separate and load them only at the point of use. Define behavior for loading/error/offline states; do not fetch the combined 468 KB index at startup.
3. Migrate SRS and dictionary resolution by stable ID, preserving the first-authored display default and explicit level/unit variants.
4. Migrate Indonesian tap translation to use the indexed vocabulary and phrase candidates while preserving the existing parser and B2 U1–U60 boundary.
5. Only then generate B1/B2 manifests and blocks, migrate level consumers, verify offline reopening, and remove inline curriculum after canonical fingerprint equivalence.

**Current measured limitation:** the last verified `index.html` size is 1,933,106 bytes; #1305 did not modify it. Do not report a performance win until the file is physically reduced and cold-start/network/offline measurements are recorded.

## Synchronous vocabulary ID registry — implementation in review (2026-12-11)

- Added generated indonesian-vocabulary-ids.js containing the canonical 1,047 A1-B2 vocabulary IDs (13,649 bytes). The complete vocabulary metadata JSON (468 KB) is not loaded at startup.
- index.html loads the registry before the main application script. App.validateBackup() now requires a valid, non-empty, unique registry and combines it with currently hydrated course IDs, custom-unit vocabulary IDs, and legacy SRS aliases. The validator remains synchronous; backup JSON v3 is unchanged.
- service-worker.js precaches the registry and increments only the app-shell cache to bahasa-studio-v3.8.178. Do not modify AUDIO_CACHE_NAME=guardi-audio-v2.
- Tests cover an existing B2 SRS ID while B1/B2 are not hydrated, unknown-ID filtering, missing/duplicate registry fail-closed behavior, exact equality with the canonical builder output, and offline precache presence.
- This is a backup compatibility step only. B1/B2 remain inline and no initial-payload reduction is claimed. The additional 13.6 KB registry request is a temporary bridge until other consumers are migrated and curriculum data is physically externalized.
