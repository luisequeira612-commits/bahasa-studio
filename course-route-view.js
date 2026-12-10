(function () {
    'use strict';

    window.renderCourseRouteView = function () {
                const container = document.getElementById('courseContainer');
                const selector = document.getElementById('learningLevelSelector');
                if (!this.selectedLearningLevel) this.selectedLearningLevel = getCurrentLearningLevelId();
                if (selector) selector.querySelectorAll('[data-level]').forEach(button => {
                    const active = button.dataset.level === this.selectedLearningLevel;
                    button.classList.toggle('active', active);
                    button.setAttribute('aria-pressed', String(active));
                    const level = CourseData.levels.find(entry => entry.id === button.dataset.level);
                    button.disabled = !level || (level.id === 'A2' && !A2_RELEASE_ENABLED);
                    button.classList.toggle('level-in-development', level && level.id === 'B2');
                });
                if (!container) return;
                container.replaceChildren();
                const level = CourseData.levels.find(entry => entry.id === this.selectedLearningLevel);
                const visibleUnits = level ? this.getVisibleLearningUnits(level) : [];
                const levelProgressRing = document.getElementById('levelProgressRing');
                const levelProgressPercent = document.getElementById('levelProgressPercent');
                const levelProgressLevel = document.getElementById('levelProgressLevel');
                const languageFlag = document.getElementById('studyLanguageFlag');
                const activeLanguage = LanguageManager.getLanguage(LanguageManager.getActiveLanguage());
                if (languageFlag && activeLanguage) languageFlag.textContent = activeLanguage.flag;
                const levelTotal = visibleUnits.length;
                const levelCompleted = levelTotal ? visibleUnits.filter(unit => getUnitProgressState(level, unit).completed).length : 0;
                const levelPercent = levelTotal ? Math.round(levelCompleted / levelTotal * 100) : 0;
                if (levelProgressRing) {
                    levelProgressRing.style.setProperty('--level-progress', levelPercent + '%');
                    levelProgressRing.classList.toggle('is-empty', levelPercent === 0);
                    levelProgressRing.setAttribute('aria-label', 'Progreso del nivel ' + (level ? level.id : 'seleccionado') + ' seleccionado: ' + levelCompleted + ' de ' + levelTotal + ' unidades completadas (' + levelPercent + '%)');
                }
                if (levelProgressPercent) levelProgressPercent.textContent = levelPercent + '%';
                if (levelProgressLevel) levelProgressLevel.textContent = level ? level.id : '—';
                const levelTrigger = document.getElementById('learningLevelTrigger');
                if (levelTrigger) levelTrigger.setAttribute('aria-label', 'Cambiar nivel. ' + (level ? level.id : 'seleccionado') + ' seleccionado, ' + levelCompleted + ' de ' + levelTotal + ' unidades completadas (' + levelPercent + '%)');
                const languageTrigger = document.getElementById('studyLanguageTrigger');
                if (languageTrigger && activeLanguage) languageTrigger.setAttribute('aria-label', 'Cambiar idioma de estudio. ' + activeLanguage.name + ' actual. Nivel ' + (level ? level.id : '—') + ', ' + levelPercent + '% de progreso');
                if (!level || !level.units.length) {
                    container.innerHTML = '<section class="learning-empty-state"><strong>Próximamente</strong><p>Este nivel todavía no tiene unidades disponibles.</p></section>';
                    this.populateEmergencyUnitSelect();
                    return;
                }
                if (level.id === 'A2' && !A2_RELEASE_ENABLED) {
                    container.innerHTML = '<section class="learning-empty-state"><strong>Próximamente</strong><p>Este nivel todavía no está abierto.</p></section>';
                    this.populateEmergencyUnitSelect();
                    return;
                }

                if (level.id === 'A2') {
                    const betaBadge = document.createElement('span');
                    betaBadge.className = 'badge';
                    betaBadge.textContent = 'Beta · en revisión';
                    container.appendChild(betaBadge);
                    const betaNote = document.createElement('p');
                    betaNote.className = 'learning-level-note';
                    betaNote.textContent = 'Disponible en beta sin requisito de completar A1. El contenido A2 está en revisión interna; puede contener errores y no ha sido validado por hablantes nativos. Tus comentarios ayudan a mejorarlo.';
                    container.appendChild(betaNote);
                }

                const positions = [50, 78, 50, 22, 50, 78, 50, 22];
                const emergencySkipId = getEmergencyUnitSkips()[0];
                const currentUnit = visibleUnits.find(unit => unit.id === emergencySkipId && !getUnitProgressState(level, unit).completed) ||
                    visibleUnits.find(unit => isUnitUnlocked(level, unit) && !getUnitProgressState(level, unit).completed);
                for (let offset = 0; offset < visibleUnits.length; offset += 8) {
                    const units = visibleUnits.slice(offset, offset + 8);
                    const section = document.createElement('section');
                    section.className = 'unit-path-section';
                    const completed = units.filter(unit => getUnitProgressState(level, unit).completed).length;
                    const firstNumber = offset + 1;
                    const lastNumber = offset + units.length;
                    const sectionNumber = Math.floor(offset / 8) + 1;
                    const sectionPercent = units.length ? Math.round(completed / units.length * 100) : 0;
                    const isCurrentSection = Boolean(currentUnit && units.some(unit => unit.id === currentUnit.id));
                    const isInitialOpen = isCurrentSection || (!currentUnit && sectionNumber === 1);
                    const stageId = 'unit-path-stage-' + String(level.id).replace(/[^a-zA-Z0-9_-]/g, '-') + '-' + sectionNumber;
                    section.innerHTML = '<div class="unit-path-section-banner"><div class="unit-path-section-heading"><h3><button type="button" class="unit-section-toggle" aria-label="' + (isCurrentSection ? 'Sección ' + sectionNumber + ', unidades ' + firstNumber + ' a ' + lastNumber + '; contiene la unidad actual y permanece abierta' : 'Mostrar u ocultar sección ' + sectionNumber + ', unidades ' + firstNumber + ' a ' + lastNumber) + '" aria-expanded="' + String(isInitialOpen) + '" aria-controls="' + stageId + '"' + (isCurrentSection ? ' aria-disabled="true"' : '') + '>Sección ' + sectionNumber + '</button></h3><p>Unidades ' + firstNumber + '–' + lastNumber + '</p></div><strong class="unit-section-count">' + completed + '/' + units.length + '</strong><button type="button" class="unit-tools-trigger" aria-label="Herramientas" aria-haspopup="dialog" aria-controls="learningToolsSheetOverlay" onclick="App.openLearningToolsSheet(event)"><svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg></button><div class="unit-section-progress" role="progressbar" aria-label="Progreso de Sección ' + sectionNumber + '" aria-valuemin="0" aria-valuemax="' + units.length + '" aria-valuenow="' + completed + '"><span style="width:' + sectionPercent + '%"></span></div></div>';
                    const stage = document.createElement('div');
                    stage.className = 'unit-path-stage';
                    stage.id = stageId;
                    stage.hidden = !isInitialOpen;
                    stage.style.marginTop = '0px';
                    const sectionToggle = section.querySelector('.unit-section-toggle');
                    sectionToggle.addEventListener('click', () => {
                        if (isCurrentSection) return;
                        const expanded = sectionToggle.getAttribute('aria-expanded') === 'true';
                        sectionToggle.setAttribute('aria-expanded', String(!expanded));
                        stage.hidden = expanded;
                    });
                    const nodeDiameter = 56;
                    const nodeRadius = nodeDiameter / 2;
                    const nodeStep = nodeDiameter + 18;
                    const currentTitleExtra = 38;
                    const currentBubbleClearance = 56;
                    let nextNodeTop = nodeRadius + 24;
                    if (currentUnit && units[0] && units[0].id === currentUnit.id) nextNodeTop += currentBubbleClearance;
                    let stageBottom = 0;

                    units.forEach((unit, index) => {
                        const progress = getUnitProgressState(level, unit);
                        const unlocked = isUnitUnlocked(level, unit);
                        const isCurrent = Boolean(currentUnit && unit.id === currentUnit.id);
                        if (isCurrent && index > 0) nextNodeTop += currentBubbleClearance;
                        const state = progress.completed ? 'completed' : isCurrent ? 'current' : unlocked ? 'available' : 'locked';
                        const node = document.createElement('button');
                        node.type = 'button';
                        node.className = 'learning-unit-node node-' + state;
                        node.style.width = '56px';
                        node.style.height = '56px';
                        node.style.boxSizing = 'border-box';
                        node.dataset.pathState = state;
                        node.dataset.unitId = unit.id;
                        const nodeTop = nextNodeTop;
                        stageBottom = Math.max(stageBottom, nodeTop + (isCurrent ? 72 : nodeRadius));
                        node.style.left = positions[index] + '%';
                        node.style.top = nodeTop + 'px';
                        if (isCurrent) {
                            node.style.outline = 'none';
                            node.style.outlineOffset = '0';
                            const lessonPercent = progress.lessons.length ? Math.round(progress.completedLessonCount / progress.lessons.length * 100) : 0;
                            const circumference = 207.35;
                            const dashOffset = (circumference * (1 - lessonPercent / 100)).toFixed(2);
                            node.innerHTML = '<svg class="node-progress-ring" viewBox="0 0 76 76" aria-hidden="true" style="position:absolute;left:50%;top:calc(50% + 2.5px);width:76px;height:76px;right:auto;bottom:auto;overflow:visible;transform:translate(-50%,-50%) rotate(-90deg);pointer-events:none"><circle class="node-progress-track" cx="38" cy="38" r="33" style="fill:none;stroke:#d1d5db;stroke-width:5"/><circle class="node-progress-value" cx="38" cy="38" r="33" stroke-dasharray="' + circumference + '" stroke-dashoffset="' + dashOffset + '" style="fill:none;stroke:#0067C6;stroke-width:5;stroke-linecap:round"/></svg><span class="node-number" style="position:relative;z-index:1">' + (offset + index + 1) + '</span>';
                        } else if (progress.completed) {
                            node.innerHTML = '<svg class="node-state-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"/></svg>';
                        } else if (state === 'locked') {
                            node.innerHTML = '<svg class="node-state-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
                        } else {
                            node.textContent = String(offset + index + 1);
                        }
                        const progressLabel = progress.completedLessonCount + ' de ' + progress.lessons.length + ' lecciones';
                        node.setAttribute('aria-label', unit.title + (progress.completed ? ', completada' : isCurrent ? ', unidad actual, ' + progressLabel + ' completadas' : unlocked ? ', disponible por salto de emergencia' : ', bloqueada'));
                        if (this.recentlyCompletedUnitId === unit.id) {
                            node.classList.add('just-completed', 'unit-complete-celebration');
                            this.recentlyCompletedUnitId = null;
                        }
                        node.addEventListener('click', event => this.openUnitSheet(unit.id, event.currentTarget));
                        stage.appendChild(node);
                        if (isCurrent) {
                            const startBubble = document.createElement('button');
                            startBubble.type = 'button';
                            startBubble.className = 'current-unit-start-bubble';
                            startBubble.style.width = '106px';
                            startBubble.style.minWidth = '106px';
                            startBubble.style.maxWidth = '106px';
                            startBubble.style.height = '44px';
                            startBubble.style.minHeight = '44px';
                            startBubble.style.boxSizing = 'border-box';
                            startBubble.style.padding = '0 8px';
                            startBubble.style.whiteSpace = 'nowrap';
                            startBubble.style.left = positions[index] + '%';
                            startBubble.style.top = (nodeTop - 46) + 'px';
                            startBubble.innerHTML = 'EMPEZAR <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6"/></svg>';
                            startBubble.setAttribute('aria-label', 'Empezar ' + unit.title + '; abrir detalles de la unidad');
                            startBubble.addEventListener('click', event => this.openUnitSheet(unit.id, event.currentTarget));
                            stage.appendChild(startBubble);
                            const currentTitle = document.createElement('div');
                            currentTitle.className = 'current-unit-title';
                            currentTitle.style.left = positions[index] + '%';
                            currentTitle.style.top = (nodeTop + 38) + 'px';
                            currentTitle.style.width = 'min(106px, 34%)';
                            currentTitle.style.maxWidth = '106px';
                            currentTitle.style.whiteSpace = 'normal';
                            currentTitle.style.display = '-webkit-box';
                            currentTitle.style.webkitBoxOrient = 'vertical';
                            currentTitle.style.webkitLineClamp = '2';
                            currentTitle.style.maxHeight = '30px';
                            currentTitle.style.overflow = 'hidden';
                            currentTitle.style.textOverflow = 'ellipsis';
                            currentTitle.style.overflowWrap = 'normal';
                            currentTitle.style.lineHeight = '15px';
                            currentTitle.textContent = String(unit.title || '').replace(/^Unidad\s+\d+\s*:\s*/i, '').trim();
                            stage.appendChild(currentTitle);
                        }
                        nextNodeTop += nodeStep + (isCurrent && index < units.length - 1 ? currentTitleExtra : 0);
                    });
                    stage.style.height = (stageBottom + 16) + 'px';
                    section.appendChild(stage);
                    container.appendChild(section);
                }
                if (this.recentlyCompletedUnitId) this.recentlyCompletedUnitId = null;

                if (level.id === 'B2' && visibleUnits.length < (Number.isInteger(level.totalUnits) ? level.totalUnits : 60)) {
                    const placeholder = document.createElement('div');
                    placeholder.className = 'unit-path-coming-soon';
                    placeholder.innerHTML = '<span class="unit-path-coming-soon-circle" aria-hidden="true">···</span><strong>Próximamente</strong><p>Las demás unidades B2 todavía no están implementadas.</p>';
                    container.appendChild(placeholder);
                }

                if (level.id === 'A1' && CustomLessons.units.length) {
                    const customSection = document.createElement('section');
                    customSection.className = 'unit-path-section custom-lessons-path';
                    customSection.innerHTML = '<div class="unit-path-section-banner"><div><h3>Mis lecciones IA</h3><p>Práctica personalizada, separada del currículo oficial</p></div><strong>' + CustomLessons.units.filter(unit => getUnitProgressState({ id: 'IA' }, unit).completed).length + '/' + CustomLessons.units.length + '</strong></div>';
                    const customList = document.createElement('div');
                    customList.className = 'custom-unit-list';
                    CustomLessons.units.forEach((unit, index) => {
                        const progress = getUnitProgressState({ id: 'IA' }, unit);
                        const node = document.createElement('button');
                        node.type = 'button';
                        node.className = 'custom-unit-open-button';
                        node.textContent = (progress.completed ? '✓ ' : '') + unit.title;
                        node.addEventListener('click', event => this.openUnitSheet(unit.id, event.currentTarget));
                        customList.appendChild(node);
                    });
                    customSection.appendChild(customList);
                    container.appendChild(customSection);
                }
                this.populateEmergencyUnitSelect();
                this.updateJumpToCurrentVisibility();
    };
})();
