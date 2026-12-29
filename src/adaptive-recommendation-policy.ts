(function (root: Window) {
    'use strict';

    const skillUtils = root.AdaptiveSkillUtils;
    if (!skillUtils) throw new Error('AdaptiveSkillUtils must load before AdaptiveRecommendationPolicy.');
    const skillStatsForLanguage = skillUtils.skillStatsForLanguage;
    const weakestSkill = skillUtils.weakestSkill;

    /** @param {unknown} value @returns {number} */
    function count(value: unknown): number {
        return typeof value === 'number' && Number.isSafeInteger(value) && value > 0 ? value : 0;
    }

    /** @param {GuardiAdaptiveRecommendation} recommendation @param {GuardiAdaptiveWeakestSkill | null} focus @returns {GuardiAdaptiveRecommendation} */
    function contextualize(recommendation: GuardiAdaptiveRecommendation, focus: Omit<GuardiAdaptiveWeakestSkill, 'order'> | null): GuardiAdaptiveRecommendation {
        if (!focus) return recommendation;
        const sampleNote = focus.attempts < 10
            ? ' La muestra todavía es pequeña; toma este porcentaje como orientación y no como una conclusión firme.'
            : ' El resultado se basa en ' + focus.attempts + ' intentos registrados.';
        return Object.assign({}, recommendation, {
            description: recommendation.description + ' Tu menor precisión registrada está en ' +
                focus.label + ': ' + focus.accuracy + '% (' + focus.attempts + ' intentos).' + sampleNote
        });
    }

    /** @param {GuardiAdaptiveRecommendationInput | null | undefined} input @returns {GuardiAdaptiveRecommendation} */
    function recommend(input: GuardiAdaptiveRecommendationInput | null | undefined): GuardiAdaptiveRecommendation {
        const data: GuardiAdaptiveRecommendationInput = input && typeof input === 'object' ? input : {};
        const languageStats = data.skillStatsByLanguage
            ? skillStatsForLanguage(data.skillStatsByLanguage, data.language || '', data.supportedLanguages || [])
            : data.skillStats;
        const focus = weakestSkill(languageStats);
        const dueCount = count(data.dueCount);
        const hasUnsuccessfulLatestGrade = (word: GuardiAdaptiveRecommendationWord): boolean =>
            typeof word.lastQuality !== 'number' || !Number.isSafeInteger(word.lastQuality) || word.lastQuality < 3;
        const weakWords = Array.isArray(data.weakWords)
            ? data.weakWords.filter(word => word && typeof word.id === 'string' && word.id &&
                typeof word.term === 'string' && word.term &&
                (word.savedForReview === true || hasUnsuccessfulLatestGrade(word) &&
                    (!Object.prototype.hasOwnProperty.call(word, 'incorrect') ||
                        (Number.isSafeInteger(word.incorrect) && word.incorrect >= 2)))).slice(0, 5)
            : [];
        const isolatedWords = Array.isArray(data.isolatedWords)
            ? data.isolatedWords.filter(word => word && typeof word.id === 'string' && word.id &&
                typeof word.term === 'string' && word.term && word.savedForReview !== true &&
                hasUnsuccessfulLatestGrade(word)).slice(0, 5)
            : [];

        if (dueCount > 0) {
            return contextualize({
                type: 'review-due',
                title: 'Empieza por el repaso pendiente',
                description: dueCount + (dueCount === 1
                    ? ' palabra ya está lista para repasar.'
                    : ' palabras están listas para repasar.'),
                action: 'review',
                label: 'Repasar ahora'
            }, focus);
        }

        const assessment = data.nextAssessment;
        if (assessment && typeof assessment.unitId === 'string' && assessment.unitId) {
            return contextualize({
                type: 'complete-unit-assessment',
                title: 'Completa la prueba final de la unidad',
                description: [assessment.unitTitle, 'Ya terminaste sus lecciones. Supera la evaluación para desbloquear la siguiente unidad.'].filter(Boolean).join(' · '),
                action: 'assessment',
                label: 'Hacer prueba final',
                unitId: assessment.unitId
            }, focus);
        }

        if (weakWords.length) {
            return contextualize({
                type: 'reinforce-weak',
                title: 'Refuerza palabras con errores registrados',
                description: 'El historial de práctica registra errores con: ' +
                    weakWords.map(word => word.term).join(', ') + '. Puedes repasarlas ahora.',
                action: 'reinforce',
                label: 'Practicar estas palabras',
                wordIds: weakWords.map(word => word.id)
            }, focus);
        }

        if (isolatedWords.length) {
            return contextualize({
                type: 'review-isolated',
                title: 'Repasa un error puntual',
                description: 'Has fallado estas palabras una vez. Un repaso breve puede ayudarte a comprobar si ya las recuerdas: ' +
                    isolatedWords.map(word => word.term).join(', ') + '.',
                action: 'reinforce',
                label: 'Repasar estas palabras',
                wordIds: isolatedWords.map(word => word.id)
            }, focus);
        }

        const skillLesson = data.skillLesson;
        if (focus && focus.key !== 'writing' && skillLesson &&
            typeof skillLesson.unitId === 'string' && skillLesson.unitId &&
            typeof skillLesson.lessonIndex === 'number' && Number.isInteger(skillLesson.lessonIndex) && skillLesson.lessonIndex >= 0) {
            return contextualize({
                type: 'reinforce-skill',
                title: 'Practica ' + focus.label,
                description: 'Encontramos una lección pendiente que incluye ejercicios de ' + focus.label + '. Practica esa habilidad dentro de una lección existente.',
                action: 'lesson',
                label: 'Practicar ' + focus.label,
                unitId: skillLesson.unitId,
                lessonIndex: skillLesson.lessonIndex
            }, focus);
        }

        if (focus && focus.key === 'writing') {
            return contextualize({
                type: 'reinforce-writing',
                title: 'Refuerza tu escritura',
                description: 'Tu práctica registrada indica que la escritura necesita atención. Completa una situación breve en el cuaderno y compara tu borrador con el ejemplo orientativo.',
                action: 'writing',
                label: 'Practicar escritura'
            }, focus);
        }

        const lesson = data.nextLesson;
        if (lesson && typeof lesson.unitId === 'string' && lesson.unitId &&
            typeof lesson.lessonIndex === 'number' && Number.isInteger(lesson.lessonIndex) && lesson.lessonIndex >= 0) {
            return contextualize({
                type: 'continue-lesson',
                title: 'Continúa con la siguiente lección',
                description: [lesson.unitTitle, lesson.title].filter(Boolean).join(' · '),
                action: 'lesson',
                label: 'Continuar aprendiendo',
                unitId: lesson.unitId,
                lessonIndex: lesson.lessonIndex
            }, focus);
        }

        return contextualize({
            type: 'maintenance',
            title: 'Buen trabajo: no hay una tarea urgente',
            description: 'Puedes volver más tarde para una nueva lección o un repaso programado.',
            action: 'none',
            label: 'Sin tarea pendiente'
        }, focus);
    }

    /** @param {GuardiAdaptiveRecommendationInput | null | undefined} input @returns {GuardiAdaptiveRecommendationCard[]} */
    function buildCards(input: GuardiAdaptiveRecommendationInput | null | undefined): GuardiAdaptiveRecommendationCard[] {
        const data: GuardiAdaptiveRecommendationInput = input && typeof input === 'object' ? input : {};
        const recommendation = recommend(data);
        const reviewCount = count(data.dueCount);
        const skillStats = data.skillStatsByLanguage
            ? skillStatsForLanguage(data.skillStatsByLanguage, data.language || '', data.supportedLanguages || [])
            : data.skillStats;
        const focus = weakestSkill(skillStats);
        const hostIds = ['adaptiveRecommendation', 'adaptiveRecommendationLearn', 'adaptiveLearningRecommendationLearn'];
        return hostIds.map((hostId): GuardiAdaptiveRecommendationCard => {
            const isLearnReviewCard = hostId === 'adaptiveRecommendationLearn';
            const isLearnRecommendationCard = hostId === 'adaptiveLearningRecommendationLearn';
            return {
                hostId,
                visible: isLearnReviewCard ? reviewCount > 0
                    : isLearnRecommendationCard ? reviewCount === 0 && recommendation.action !== 'none' : true,
                variant: isLearnReviewCard ? 'review' : 'recommendation',
                showEmptyState: hostId === 'adaptiveRecommendation' && data.dueCount === 0,
                reviewCount,
                weakestSkill: focus,
                recommendation
            };
        });
    }

    root.AdaptiveRecommendationPolicy = Object.freeze({ recommend, buildCards });
})(typeof window !== 'undefined' ? window : globalThis as unknown as Window);
