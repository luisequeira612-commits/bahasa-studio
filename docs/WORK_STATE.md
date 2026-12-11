# Guardi — estado de trabajo
Actualizado: 11 dic 2026.

## PR activa
- PR #1309 — retirar indonesio y reducir el shell.
- Rama: chore/retire-indonesian-runtime-20261211.
- Estado: draft, no fusionada. La instrucción vigente para esta PR es no fusionar sin aprobación explícita del dueño.
- Objetivo: eliminar el idioma por la falta de claridad de derechos de su audio y reducir el peso inicial de Guardi, conservando los cursos restantes.

## Decisión del dueño
Indonesio queda retirado. No se reactivará ni se regenerará audio hasta que exista una revisión independiente que aclare los derechos de la voz y del modelo. Mandarín simplificado (zh-Hans) es el reemplazo estratégico futuro, pero no se registra ni se publica en esta PR. Griego moderno puede evaluarse después de los diez objetivos.

## Cambios implementados en la rama
- Eliminado id del catálogo activo, los defaults de runtime, los adaptadores de vocabulario, la práctica de conversación y la evaluación independiente.
- Quitados clips, modelo de voz, muestras antiguas, manifiestos y cachés legacy de indonesio. El Service Worker ya no precarga esos recursos.
- Retirados el panel, temario y código del generador de lecciones con IA; también desapareció el runtime de lecciones personalizadas exclusivo del curso antiguo. El motor de ejercicios y los repasos de fallback ahora usan vocabulario adaptado por idioma (`target`/traducción), con tipos genéricos `mc` y `fill`; no queda lógica activa `idn`/`translate_es_id`.
- Los ejemplos de escritura se sustituyeron por portugués; la práctica independiente solo está habilitada para pt-BR hasta disponer de prompts localizados para otros idiomas.
- Las herramientas de auditoría, contrato por unidad y cola editorial leen currículos PT-BR mediante `loadAuthoredLessonLevels`. El detector de ambigüedad semántica también se migró a `target`/`esp`; se retiraron el detector de prerrequisitos gramaticales y la sincronía de trackers, ambos ligados al currículo indonesio. `validate-curriculum` ya no acepta manifiestos raíz legacy. Se retiraron los extractores inline B1/B2 y el workflow diagnóstico de audio. Se eliminaron los archivos raíz `curriculum-a1.js` y `curriculum-a2.js`, sus pruebas antiguas y la última rama `CustomLessons` del renderizador. `study-activity.js` ya no reconoce `translate_es_id`. Los CSV de auditoría léxica antiguos se conservan solo como documentación histórica; su script de sincronía salió de CI y no participan en runtime.
- README.md y docs/AUDIO.md están sincronizados. MEMORY.md y este documento reflejan la decisión actual.

## Medición
- index.html: 224.835 bytes frente a 1.933.106 en main; reducción de 1.708.271 bytes (88,4 %).
- audio/manifest-multilingual.json: 2.252.953 bytes frente a 10.860.819; reducción de 79,3 %.
- Se eliminaron 2.392 clips MP3 indonesios (16.743.296 bytes), el modelo de voz asociado y 30 muestras antiguas.
- Manifiesto restante: 16.575 entradas: EN 7.175, FR 3.595, IT 3.195 y PT-BR 2.610. Comparación por ID confirma que no se perdió ninguna entrada de esos cuatro idiomas.
- Shell cache del Service Worker: bahasa-studio-v3.8.180. Se quitó `storage-status-view.js` de la precarga y del paquete preview; el indicador de lecciones generadas desapareció con el runtime retirado. El preview solo valida `index.html`; `assessment.html` permanece ausente.

## Compatibilidad que debe preservarse
- IndexedDB continúa en v1; no se cambió ningún store ni esquema.
- Backup JSON v3 no cambió. Backups indonesios o sin language se rechazan explícitamente; no se deben reinterpretar como portugués.
- La clave histórica bahasaStudioStudyHistoryV1 se conserva, pero no se importa en el historial pt-BR; todas las lenguas actuales usan claves namespaced.

## Verificación pendiente
- Se detectó una diferencia previa entre el exportador de textos curriculares y el manifiesto runtime publicado para los idiomas conservados. No se regeneraron clips ni se alteraron sus manifiestos en esta PR; el desfase debe auditarse como tarea independiente antes de cualquier nueva generación de audio. La prueba de esta retirada valida el catálogo y la estructura de ambos manifiestos, sin confundir ese desfase editorial/audio con la eliminación de `id`.
- La PR sigue draft y sin fusionar. Se detectó un desfase previo entre el exportador curricular y el manifiesto runtime de audio de idiomas conservados; no se regeneraron clips ni se alteraron sus manifiestos. El test separa ese seguimiento de esta retirada. El HEAD actual `914e5dd1d09a4c8b45327cf500d2e4124f377891` requiere una nueva ejecución completa de Regression, type checks, audio batch safety y offline quality reports.
- Ejecutar Regression, JavaScript type checks, pruebas de audio/manifiesto, offline cache y calidad de cursos al marcarla lista.
- Corregir cualquier fallo en la misma rama. No fusionar sin aprobación explícita del dueño.

## Próximos pasos
1. Ejecutar Regression, type checks, audio batch safety y offline quality reports sobre el HEAD `914e5dd1d09a4c8b45327cf500d2e4124f377891`.
2. Corregir cualquier fallo en la misma rama y repetir los checks.
3. Presentar el PR #1309 listo para revisión; no fusionar sin aprobación explícita del dueño.
4. Tratar la incorporación de zh-Hans como una fase independiente, con contenido, audio y licencias verificadas.

## Histórico supersedido
Las microtareas antiguas de extracción B1/B2, índice de metadata y audio indonesio quedan cerradas por la decisión de retirada del 11 dic 2026. No reanudar esos planes.
