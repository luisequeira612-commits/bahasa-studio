import { loadIndonesianCurriculum } from './load-indonesian-curriculum.mjs';

/** @deprecated Kept as a compatibility alias; B2 now loads from external manifest/block files. */
export function loadInlineB2Curriculum() {
  return loadIndonesianCurriculum('B2');
}
