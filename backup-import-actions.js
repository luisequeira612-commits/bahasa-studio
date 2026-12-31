(function (root) {
    'use strict';
    function importProgress(input) {
        const target = input.event.target;
        const file = target === null || target === void 0 ? void 0 : target.files === null || target === void 0 ? void 0 : target.files[0];
        if (!file || !target)
            return;
        const reader = new FileReader();
        reader.onload = async () => {
            try {
                if (file.size > 5 * 1024 * 1024)
                    throw new Error('La copia supera el límite de 5 MB.');
                if (typeof reader.result !== 'string')
                    throw new Error('No se pudo leer el archivo de respaldo.');
                const backup = input.validateBackup(JSON.parse(reader.result));
                if (!input.confirmRestore())
                    return;
                await input.replaceBackupData(backup);
                await input.setActiveLanguage(backup.language);
                input.applyBackup(backup);
                input.alert('Progreso restaurado con éxito.');
                input.reload();
            }
            catch (error) {
                const message = error && typeof error === 'object' && 'message' in error
                    ? String(error.message)
                    : '';
                input.alert('Error: la copia no es válida o no se pudo restaurar. ' + message);
            }
            finally {
                target.value = '';
            }
        };
        reader.onerror = () => {
            input.alert('No se pudo leer el archivo de respaldo.');
            target.value = '';
        };
        reader.readAsText(file);
    }
    root.BackupImportActions = Object.freeze({ importProgress });
})(window);
