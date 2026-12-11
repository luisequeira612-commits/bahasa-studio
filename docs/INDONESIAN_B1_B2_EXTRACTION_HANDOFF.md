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
