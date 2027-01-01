type UnitJumpActionsRoot = typeof globalThis & { UnitJumpActions?: GuardiUnitJumpActionsApi };

(function (root: UnitJumpActionsRoot) {
    'use strict';
    function confirmUnitJump(
        input: Parameters<GuardiUnitJumpActionsApi['confirmUnitJump']>[0]
    ): void {
        const found = input.unitId ? input.findCourseUnit(input.unitId) : null;
        if (!found) {
            input.showNotice('Selecciona una unidad primero.');
            return;
        }
        if (found.level.id === 'B2') {
            input.showNotice('No se puede saltar a las unidades de B2 desde este selector.');
            return;
        }
        if (found.level.id === 'A2' && !input.a2ReleaseEnabled) {
            input.showNotice('Este nivel todavía no está abierto.');
            return;
        }
        if (!input.confirm('¿Saltar a ' + found.unit.title + '? Esto solo habilita el acceso local; no marca la unidad como completada ni aprobada.')) return;
        try {
            input.saveSkipId(found.unit.id);
        } catch (error) {
            input.showNotice('No se pudo guardar el salto en este dispositivo.');
            return;
        }
        input.setSelectedLevel(found.level.id);
        input.switchToRoute();
        input.renderCourseRoute();
        const returnTrigger = input.findReturnTrigger(found.unit.id);
        input.openUnitSheet(found.unit.id, returnTrigger);
    }
    root.UnitJumpActions = Object.freeze({ confirmUnitJump });
})(window as UnitJumpActionsRoot);
