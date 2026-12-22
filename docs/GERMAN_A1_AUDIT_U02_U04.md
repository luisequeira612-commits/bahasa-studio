# German A1 audit — units 02–04

Date: 2026-12-22  
Status: preliminary structural/editorial inventory; not a linguistic certification.

## Scope

Reviewed the current `main` curriculum sources:

- `languages/de/curriculum/a1/units-02-04.js`
- `languages/de/curriculum/a1/index.js`
- `tests/german-a1-curriculum.test.cjs`

The block contains 3 units, 15 vocabulary entries per unit (45 total), five lessons per unit, 14 exercises per lesson, and 14 unit-review exercises per unit (252 exercises total).

No curriculum, runtime, audio, publication, IndexedDB, or backup files were changed in this audit-only task.

## Confirmed structural findings

### 1. Word-order exercises are not shuffled in U2–U4

The shared `order()` helper builds both `words` and `correctOrder` from the same input sentence:

```js
const words=text.split(' ');
return { ..., words, correctOrder:words, ... };
```

As a result, the displayed sequence is already the answer. This makes the activity trivial and means it does not test word order. The existing German A1 test checks shuffled order only for units 21+, so this defect in U2–U20 is not caught by that assertion.

**Recommended correction:** preserve the exact token sequence in `correctOrder`, but deterministically shuffle a copy for `words`; add a regression for U2–U20 that verifies token equivalence and that the displayed order differs whenever the sentence has at least two movable tokens.

### 2. Multiple-choice answers are always in position zero

The `mc()` helper defaults to `answer=0`, and the generated exercises pass zero. The correct answer is therefore always the first option in this block. This creates a predictable answer-position pattern and weakens assessment quality.

**Recommended correction:** deterministically rotate or shuffle options while updating the answer index; keep distractors unique and verify that `options[answer]` remains the correct answer. Add coverage for answer-position distribution across all German A1 blocks, not only this block.

## Editorial items requiring focused review

These are review candidates, not confirmed linguistic errors:

- **U2 — formal/informal address:** the unit correctly introduces `du` and formal `Sie`. The grammar note that formal `Sie` is capitalized should be complemented by a clear contrast with lowercase `sie` (“ella/ellas”), while explaining normal sentence-initial capitalization.
- **U3 — origin and residence:** examples such as `Ich komme aus Nicaragua` and `Wir wohnen in Managua` are internally aligned with the stated distinction between `woher` and `wo`. Review whether the Spanish gloss “Vengo de Nicaragua” is the intended teaching equivalent for a self-introduction, where “Soy de Nicaragua” may be more idiomatic in Spanish.
- **U4 — isolated quantity examples:** `Ich habe eins`, `Vier Tage`, `Acht Jahre` and `Elf Jahre alt` need context or complete sentence framing. In particular, `Ich habe eins` depends on an understood neuter referent and should not be taught as a context-free default for “Tengo uno”.
- **U4 — number and age phrasing:** the grammar explanation of `Wie alt bist du?` / `Ich bin … Jahre alt` is aligned with the full example `Ich bin zwölf Jahre alt`; review the other short examples so the unit consistently models complete, usable phrases.

These notes require further context review before changing German wording. Do not mark vocabulary as verified solely because its structure or exercise references pass automated tests.

## Existing safeguards and gaps

The current `tests/german-a1-curriculum.test.cjs` verifies unit count, vocabulary IDs, lesson references, exercise types, and several later-unit editorial decisions. It does not currently enforce:
- shuffled `order.words` for U2–U20;
- non-fixed correct-answer positions for MC exercises;
- sentence completeness/context for short vocabulary examples;
- a German A1 audit status distinct from `not_checked`.

## Next isolated tasks

1. Fix the shared exercise-generation helpers in a separate implementation PR, with deterministic behavior and regression tests.
2. Review U2–U4 German examples and Spanish glosses individually; record only high-confidence corrections.
3. Continue with U5–U7 after this block is closed.
4. Keep `publishedUnits: [1]` unchanged until the owner explicitly approves the next publication stage.

## Limits

This is a source-level structural and editorial review. It is not a native-speaker review, does not certify CEFR alignment, and does not validate audio pronunciation. No external dictionary or native-speaker evidence was used for the editorial candidates above.
