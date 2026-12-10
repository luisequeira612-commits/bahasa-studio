import { loadIndonesianCurriculum } from './load-indonesian-curriculum.mjs';

/** @deprecated Kept as a compatibility alias; B1 now loads from external manifest/block files. */
export function loadInlineB1Curriculum() {
  return loadIndonesianCurriculum('B1');
}
