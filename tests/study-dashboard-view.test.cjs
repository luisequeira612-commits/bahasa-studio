'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

class FakeElement {
    constructor(id = '') {
        this.id = id;
        this.textContent = '';
        this.dataset = {};
        this.style = {};
        this.attributes = {};
        this.value = '';
        this.parentElement = null;
    }
    setAttribute(name, value) { this.attributes[name] = value; }
}

function setup() {
    const ids = [
        'studyStreakText', 'studyLongestStreakText', 'dailyXpGoal', 'studyDailyXpText',
        'studyDailyXpFill', 'studyDailyGoalStatus', 'studyLessonsTodayText',
        'studyReviewsTodayText', 'studySkillRecognitionText', 'studySkillTranslationText',
        'studySkillListeningText', 'studySkillSentenceText', 'studySkillWritingText',
        'studySkillConversationText'
    ];
    const nodes = Object.fromEntries(ids.map(id => [id, new FakeElement(id)]));
    const progress = new FakeElement('studyDailyXpBar');
    nodes.studyDailyXpFill.parentElement = progress;
    const document = { getElementById: id => nodes[id] || null };
    const window = { document };
    vm.runInNewContext(
        fs.readFileSync(path.join(__dirname, '..', 'study-dashboard-view.js'), 'utf8'),
        { window }
    );
    return { view: window.StudyDashboardView, nodes, progress };
}

test('dashboard renderer updates streak, goal, XP progress and accessible status', () => {
    const { view, nodes, progress } = setup();
    view.render({
        streakLabel: '3 días', recordLabel: 'Récord: 5 días', goal: 30, earned: 18, percent: 60,
        goalStatus: 'Te faltan 12 XP para alcanzar tu objetivo.',
        lessonsLabel: '2 lecciones hoy', reviewsLabel: '4 tarjetas repasadas hoy',
        skills: [], conversationLabel: ''
    });
    assert.equal(nodes.studyStreakText.textContent, '3 días');
    assert.equal(nodes.studyStreakText.dataset.fullLabel, '3 días');
    assert.equal(nodes.studyLongestStreakText.textContent, 'Récord: 5 días');
    assert.equal(nodes.dailyXpGoal.value, '30');
    assert.equal(nodes.studyDailyXpText.textContent, 'Meta: 18/30 XP');
    assert.equal(nodes.studyDailyXpText.dataset.fullLabel, 'Meta: 18/30 XP');
    assert.equal(nodes.studyDailyXpFill.style.width, '60%');
    assert.equal(progress.attributes['aria-valuenow'], '60');
    assert.equal(nodes.studyDailyGoalStatus.textContent, 'Te faltan 12 XP para alcanzar tu objetivo.');
});

test('dashboard renderer preserves completed goal, skill details and separate conversation sessions', () => {
    const { view, nodes } = setup();
    view.render({
        streakLabel: '1 día', recordLabel: 'Récord: 1 día', goal: 30, earned: 35, percent: 100,
        goalStatus: '¡Objetivo diario cumplido!', lessonsLabel: '1 lección hoy',
        reviewsLabel: '1 tarjeta repasada hoy',
        skills: [{ id: 'studySkillWritingText', text: '2 intentos · 1 aciertos · 1 errores · datos iniciales (mínimo 10) · 3 prácticas libres' }],
        conversationLabel: '4 respuestas guiadas · 3 aciertos · 1 errores · datos iniciales (mínimo 10) · 2 sesiones completadas'
    });
    assert.equal(nodes.studyDailyXpText.textContent, 'Meta: 35 XP hoy');
    assert.equal(nodes.studyDailyXpFill.style.width, '100%');
    assert.equal(nodes.studySkillWritingText.textContent.includes('3 prácticas libres'), true);
    assert.equal(nodes.studySkillConversationText.textContent.includes('2 sesiones completadas'), true);
});

test('dashboard renderer tolerates missing optional nodes', () => {
    const window = { document: { getElementById: () => null } };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'study-dashboard-view.js'), 'utf8'), { window });
    assert.doesNotThrow(() => window.StudyDashboardView.render({ goal: 30, earned: 0, percent: 0 }));
});
