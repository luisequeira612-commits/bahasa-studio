'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

class FakeElement {
    constructor(tagName = 'div') {
        this.tagName = tagName;
        this.children = [];
        this.style = {};
        this.attributes = {};
        this.className = '';
        this.textContent = '';
        this.title = '';
        this.hidden = false;
        this.classList = {
            add: name => {
                const names = this.className.split(/\\s+/).filter(Boolean);
                if (!names.includes(name)) names.push(name);
                this.className = names.join(' ');
            }
        };
    }
    append(...children) { this.children.push(...children); }
    replaceChildren(...children) { this.children = children; }
    setAttribute(name, value) { this.attributes[name] = String(value); }
}

function setup() {
    const nodes = {
        studyHistoryChart: new FakeElement(),
        studyHistorySummary: new FakeElement(),
        studyHistoryEmpty: new FakeElement()
    };
    const document = {
        getElementById(id) { return nodes[id] || null; },
        createElement(tagName) { return new FakeElement(tagName); }
    };
    const window = { document };
    vm.runInNewContext(
        fs.readFileSync(path.join(__dirname, '..', 'study-history-view.js'), 'utf8'),
        { window, document },
        { filename: 'study-history-view.js' }
    );
    return { render: window.renderStudyHistoryView, nodes };
}

function makeDays() {
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    return Array.from({ length: 14 }, (_, index) => {
        const date = new Date(today);
        date.setDate(date.getDate() - (13 - index));
        return {
            date: date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' +
                String(date.getDate()).padStart(2, '0'),
            xp: index === 13 ? 20 : 0,
            lessons: index === 13 ? 2 : 0,
            reviews: index === 13 ? 3 : 0,
            attempts: index === 13 ? 4 : 0,
            correct: index === 13 ? 3 : 0,
            sessions: index === 13 ? 1 : 0
        };
    });
}

test('study history renders fourteen accessible day columns and a seven-day summary', () => {
    const { render, nodes } = setup();
    render({ getRecentDays: () => makeDays() });

    assert.equal(nodes.studyHistoryChart.children.length, 14);
    assert.equal(nodes.studyHistoryEmpty.hidden, true);
    assert.match(nodes.studyHistorySummary.textContent, /Últimos 7 días: 20 XP/);
    assert.match(nodes.studyHistorySummary.textContent, /2 lecciones/);
    assert.match(nodes.studyHistorySummary.textContent, /75% de acierto/);
    assert.match(nodes.studyHistoryChart.attributes['aria-label'], /1 días con actividad/);

    const activeColumn = nodes.studyHistoryChart.children[13];
    assert.match(activeColumn.attributes['aria-label'], /20 XP, 2 lecciones, 3 repasos/);
    assert.equal(activeColumn.children.length, 2);
    assert.equal(activeColumn.children[0].style.height, '100%');
});

test('study history shows the empty state when no recent activity exists', () => {
    const { render, nodes } = setup();
    const days = makeDays().map(day => ({ ...day, xp: 0, lessons: 0, reviews: 0, attempts: 0, correct: 0, sessions: 0 }));
    render({ getRecentDays: () => days });

    assert.equal(nodes.studyHistoryChart.children.length, 0);
    assert.equal(nodes.studyHistoryEmpty.hidden, false);
    assert.equal(nodes.studyHistorySummary.textContent, 'Todavía no hay actividad histórica.');
    assert.match(nodes.studyHistoryChart.attributes['aria-label'], /Aún no hay actividad/);
});

test('study history renderer safely ignores missing chart or history provider', () => {
    const source = fs.readFileSync(path.join(__dirname, '..', 'study-history-view.js'), 'utf8');
    const noChart = { getElementById: () => null };
    const windowWithoutChart = { document: noChart };
    vm.runInNewContext(source, { window: windowWithoutChart, document: noChart });
    assert.doesNotThrow(() => windowWithoutChart.renderStudyHistoryView({ getRecentDays: () => [] }));

    const { render } = setup();
    assert.doesNotThrow(() => render(null));
});
