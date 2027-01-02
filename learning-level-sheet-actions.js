(function (root) {
 'use strict';
 function render(dependencies) {
  const label = dependencies.document.getElementById('learningLevelLanguageLabel');
  if (label) { label.textContent = dependencies.studyLanguageLabel; label.setAttribute('aria-label', 'Idioma: ' + dependencies.studyLanguageLabel); }
  return dependencies.renderView({
   content: dependencies.document.getElementById('learningLevelSheetContent'),
   levels: dependencies.levels.map(level => {
    const hasUnits = Array.isArray(level.units) && level.units.length > 0;
    const progress = hasUnits ? dependencies.getProgress(level) : { total: Number.isInteger(level.totalUnits) ? level.totalUnits : 0, completed: 0, percent: 0 };
    return { id: level.id, completed: progress.completed, total: progress.total, selected: level.id === dependencies.selectedLevelId, disabled: (level.id === 'A2' && !dependencies.a2ReleaseEnabled) || dependencies.loadingLevelIds.has(level.id) };
   }),
   onSelect: levelId => dependencies.selectLevel(levelId)
  });
 }
 function open(dependencies) {
  const overlay = dependencies.document.getElementById('learningLevelSheetOverlay');
  const trigger = dependencies.document.getElementById('learningLevelTrigger');
  if (!overlay) return;
  if (trigger) dependencies.setReturnFocus(trigger);
  const status = dependencies.document.getElementById('learningLevelSheetStatus');
  if (status && dependencies.loadingLevelIds.size === 0) status.textContent = '';
  render(dependencies);
  return dependencies.openSheet('learningLevelSheetOverlay');
 }
 root.LearningLevelSheetActions = Object.freeze({ render, open });
})(window);
