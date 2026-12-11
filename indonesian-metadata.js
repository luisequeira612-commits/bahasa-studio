(function (root) {
  'use strict';

  function isRecord(value) {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  }

  function normalize(value) {
    return String(value || '').normalize('NFC').trim().toLocaleLowerCase('id');
  }

  function create(index) {
    if (!isRecord(index) || index.schemaVersion !== 1 || index.language !== 'id' ||
        !Array.isArray(index.vocabulary) || !Array.isArray(index.translationCandidates)) {
      throw new TypeError('Invalid Indonesian metadata index schema.');
    }

    const vocabularyById = new Map();
    for (const record of index.vocabulary) {
      if (!isRecord(record) || typeof record.id !== 'string' || !record.id.trim() ||
          vocabularyById.has(record.id)) {
        throw new TypeError('Indonesian metadata vocabulary IDs must be unique and non-empty.');
      }
      if (!Array.isArray(record.levels) || !record.levels.every(level => typeof level === 'string')) {
        throw new TypeError('Indonesian metadata vocabulary levels must be an array of strings.');
      }
      vocabularyById.set(record.id, record);
    }

    const candidates = index.translationCandidates.filter(candidate =>
      isRecord(candidate) && typeof candidate.source === 'string' &&
      typeof candidate.target === 'string' && typeof candidate.level === 'string');

    function referencesFor(record) {
      if (Array.isArray(record.references)) return record.references;
      return [{ level: record.level, unitId: record.unitId, unitNumber: record.unitNumber }];
    }

    function selectVariant(record, variants, level, unitId, fields) {
      if (!Array.isArray(variants) || !variants.length) return {};
      const selected = variants.find(item =>
        (!level || item.level === level) && (!unitId || item.unitId === unitId));
      // A requested context must never silently inherit another level/unit's variant.
      // Returning no override preserves the record's canonical fields in that case.
      if (!selected) {
        if (level || unitId) return {};
        return Object.fromEntries(fields
          .filter(field => Object.prototype.hasOwnProperty.call(variants[0], field))
          .map(field => [field, variants[0][field]]));
      }
      const result = {};
      for (const field of fields) {
        if (Object.prototype.hasOwnProperty.call(selected, field)) result[field] = selected[field];
      }
      return result;
    }

    function getVocabulary(id, options) {
      const record = vocabularyById.get(String(id || ''));
      if (!record) return null;
      const opts = options || {};
      const level = typeof opts.level === 'string' ? opts.level : null;
      const unitId = typeof opts.unitId === 'string' ? opts.unitId : null;
      const result = { ...record };
      Object.assign(result, selectVariant(record, record.textVariants, level, unitId, ['text']));
      Object.assign(result, selectVariant(record, record.translations, level, unitId, ['translation']));
      Object.assign(result, selectVariant(record, record.examples, level, unitId, ['example', 'exampleTranslation']));
      return result;
    }

    function getVocabularyIds(options) {
      const opts = options || {};
      const level = typeof opts.level === 'string' ? opts.level : null;
      const unitId = typeof opts.unitId === 'string' ? opts.unitId : null;
      return [...vocabularyById.values()]
        .filter(record => referencesFor(record).some(reference =>
          (!level || reference.level === level) && (!unitId || reference.unitId === unitId)))
        .map(record => record.id);
    }

    function getTranslationCandidates(options) {
      const opts = options || {};
      return candidates.filter(candidate =>
        (!opts.level || candidate.level === opts.level) &&
        (!opts.unitId || candidate.unitId === opts.unitId));
    }

    function findTranslationCandidates(source, options) {
      const key = normalize(source);
      if (!key) return [];
      return getTranslationCandidates(options).filter(candidate => normalize(candidate.source) === key);
    }

    return Object.freeze({
      hasVocabularyId: id => vocabularyById.has(String(id || '')),
      getVocabulary,
      getVocabularyIds,
      getTranslationCandidates,
      findTranslationCandidates
    });
  }

  root.IndonesianMetadata = Object.freeze({ create });
})(typeof window !== 'undefined' ? window : globalThis);
