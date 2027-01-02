type LearningLevelSheetLevel = { id: string; units?: unknown[]; totalUnits?: number };
type LearningLevelSheetViewLevel = { id: string; completed: number; total: number; selected: boolean; disabled: boolean };
type LearningLevelSheetDependencies = Readonly<{
 document: Document; studyLanguageLabel: string; levels: LearningLevelSheetLevel[];
 getProgress(level: LearningLevelSheetLevel): { completed: number; total: number; percent?: number };
 selectedLevelId: string; loadingLevelIds: ReadonlySet<string>; a2ReleaseEnabled: boolean;
 renderView(input: { content: HTMLElement | null; levels: LearningLevelSheetViewLevel[]; onSelect: (levelId: string) => unknown }): unknown;
 selectLevel(levelId: string): unknown; setReturnFocus(element: HTMLElement): void; openSheet(id: string): unknown;
}>;
type LearningLevelSheetActionsApi = Readonly<{ render(dependencies: LearningLevelSheetDependencies): unknown; open(dependencies: LearningLevelSheetDependencies): unknown }>;
type LearningLevelSheetActionsRoot = Window & typeof globalThis & { LearningLevelSheetActions?: LearningLevelSheetActionsApi };
(function (root: LearningLevelSheetActionsRoot): void {
 'use strict';
 function render(dependencies: LearningLevelSheetDependencies): unknown {
  const label = dependencies.document.getElementById('learningLevelLanguageLabel');
  if (label) { label.textContent = dependencies.studyLanguageLabel; label.setAttribute('aria-label', 'Idioma: ' + dependencies.studyLanguageLabel); }
  return dependencies.renderView({
   content: dependencies.document.getElementById('learningLevelSheetContent'),
   levels: dependencies.levels.map(level => {
    const hasUnits = Array.isArray(level.units) && level.units.length > 0;
    const progress = hasUnits ? dependencies.getProgress(level) : { total: Number.isInteger(level.totalUnits) ? level.totalUnits as number : 0, completed: 0, percent: 0 };
    return { id: level.id, completed: progress.completed, total: progress.total, selected: level.id === dependencies.selectedLevelId, disabled: (level.id === 'A2' && !dependencies.a2ReleaseEnabled) || dependencies.loadingLevelIds.has(level.id) };
   }),
   onSelect: levelId => dependencies.selectLevel(levelId)
  });
 }
 function open(dependencies: LearningLevelSheetDependencies): unknown {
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
})(window as LearningLevelSheetActionsRoot);
