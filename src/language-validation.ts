type LanguageValidationRoot = typeof globalThis & { LanguageValidation?: Readonly<GuardiLanguageValidationApi> };
interface GuardiLanguageValidationApi {
    validateLanguageConfig(value: unknown): GuardiValidationResult;
    validateLanguageCatalog(entries: unknown): GuardiValidationResult;
}
(function (root: LanguageValidationRoot) {
    'use strict';
    function validateLanguageConfig(value: unknown): GuardiValidationResult {
        const errors: string[] = [];
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
            return Object.freeze({ valid: false, errors: Object.freeze(['config_not_object']) });
        }
        const config = value as Record<string, unknown>;
        const requiredStrings = ['code', 'locale', 'name', 'flag', 'audioPath'];
        for (const field of requiredStrings) {
            if (typeof config[field] !== 'string' || !config[field].trim()) errors.push(field + '_required');
        }
        if (typeof config.code === 'string' && !/^[a-z]{2,3}(?:-[A-Z]{2})?$/.test(config.code)) errors.push('code_invalid');
        if (typeof config.piperVoice !== 'string' || !config.piperVoice.trim()) errors.push('piperVoice_required');
        if (!['latin', 'cyrillic', 'japanese', 'hangul'].includes(String(config.writingSystem))) errors.push('writingSystem_invalid');
        if (!['none', 'optional'].includes(String(config.readingAid))) errors.push('readingAid_invalid');
        if (!['recorded', 'device_speech', 'planned', 'none'].includes(String(config.audioPolicy))) errors.push('audioPolicy_invalid');
        if (!config.piper || typeof config.piper !== 'object' || Array.isArray(config.piper)) {
            errors.push('piper_required');
        } else {
            const piper = config.piper as Record<string, unknown>;
            for (const field of ['model', 'repository', 'modelPath', 'revision', 'attribution']) {
                if (typeof piper[field] !== 'string' || !piper[field].trim()) errors.push('piper_' + field + '_required');
            }
            if (piper.engine !== 'piper') errors.push('piper_engine_invalid');
            if (typeof piper.modelPath === 'string' && (piper.modelPath.startsWith('/') || piper.modelPath.includes('..'))) {
                errors.push('piper_modelPath_invalid');
            }
        }
        if (config.audioPolicy === 'recorded' && config.audioMode !== 'recorded') errors.push('audioPolicy_mode_mismatch');
        if (config.audioPolicy === 'device_speech' && config.audioMode !== 'speechSynthesis') errors.push('audioPolicy_mode_mismatch');
        if (!['configured', 'candidate', 'unverified'].includes(String(config.voiceStatus))) errors.push('voiceStatus_invalid');
        if (typeof config.available !== 'boolean') errors.push('available_required');
        if (typeof config.audioPath === 'string' && !config.audioPath.startsWith('./audio/')) errors.push('audioPath_invalid');
        if (!config.curriculum || typeof config.curriculum !== 'object' || Array.isArray(config.curriculum)) {
            errors.push('curriculum_required');
        } else {
            const curriculum = config.curriculum as Record<string, unknown>;
            for (const [level, path] of Object.entries(curriculum)) {
                if (!['A1', 'A2', 'B1', 'B2'].includes(level)) errors.push('curriculum_level_invalid:' + level);
                if (typeof path !== 'string' || !path.startsWith('./') || path.includes('..')) errors.push('curriculum_path_invalid:' + level);
            }
            if (config.initialLevels !== undefined) {
                const initialLevels = config.initialLevels;
                if (!Array.isArray(initialLevels) || initialLevels.length === 0 ||
                    !initialLevels.includes('A1') || !initialLevels.includes('A2') ||
                    initialLevels.some((level: unknown) => !['A1', 'A2', 'B1', 'B2'].includes(String(level))) ||
                    new Set(initialLevels).size !== initialLevels.length ||
                    initialLevels.some((level: unknown) => !Object.prototype.hasOwnProperty.call(curriculum, String(level)))) {
                    errors.push('initialLevels_invalid');
                }
            }
            if (config.available === true && Object.keys(curriculum).length === 0) errors.push('available_without_curriculum');
        }
        if (config.testPhrase !== undefined && (typeof config.testPhrase !== 'string' || !config.testPhrase.trim())) {
            errors.push('testPhrase_invalid');
        }
        if (config.audioMode !== undefined && !['recorded', 'speechSynthesis'].includes(String(config.audioMode))) {
            errors.push('audioMode_invalid');
        }
        if (config.audioMode === 'recorded' && !['mp3', 'opus'].includes(String(config.audioFormat))) {
            errors.push('audioFormat_required');
        }
        if (config.audioFormat !== undefined && !['mp3', 'opus'].includes(String(config.audioFormat))) {
            errors.push('audioFormat_invalid');
        }
        if (config.voiceFallbackLocales !== undefined &&
            (!Array.isArray(config.voiceFallbackLocales) ||
                config.voiceFallbackLocales.some((locale: unknown) => typeof locale !== 'string' || !/^[a-z]{2,3}(?:-[A-Z]{2})?$/.test(locale)))) {
            errors.push('voiceFallbackLocales_invalid');
        }
        return Object.freeze({ valid: errors.length === 0, errors: Object.freeze(errors) });
    }
    function validateLanguageCatalog(entries: unknown): GuardiValidationResult {
        if (!Array.isArray(entries)) return Object.freeze({ valid: false, errors: Object.freeze(['catalog_not_array']) });
        const errors: string[] = [];
        const seen = new Set<string>();
        for (const entry of entries) {
            const result = validateLanguageConfig(entry);
            errors.push(...result.errors);
            if (entry && typeof entry === 'object' && typeof (entry as Record<string, unknown>).code === 'string') {
                const code = (entry as Record<string, unknown>).code as string;
                if (seen.has(code)) errors.push('code_duplicate:' + code);
                seen.add(code);
            }
        }
        if (entries.length === 0) errors.push('catalog_empty');
        return Object.freeze({ valid: errors.length === 0, errors: Object.freeze(errors) });
    }
    root.LanguageValidation = Object.freeze({ validateLanguageConfig, validateLanguageCatalog });
})(typeof window !== 'undefined' ? window as LanguageValidationRoot : globalThis);
