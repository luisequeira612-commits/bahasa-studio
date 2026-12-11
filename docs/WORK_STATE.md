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
- Retirados los módulos y entradas de UI exclusivos del curso indonesio. tap-translation y curriculum-loader ya no tienen fallback idn/translate_id_es.
- Los ejemplos de escritura se sustituyeron por portugués; la práctica independiente solo está habilitada para pt-BR hasta disponer de prompts localizados para otros idiomas.
- Los archivos de currículo/tracker indonesios que todavía existan en el repo son históricos y no están conectados al runtime.
- README.md y docs/AUDIO.md están sincronizados. MEMORY.md y este documento reflejan la decisión actual.

## Medición
- index.html: 263.116 bytes frente a 1.947.906 en main; reducción de 1.684.790 bytes (86,5 %).
- audio/manifest-multilingual.json: 2.252.953 bytes frente a 10.860.819; reducción de 79,3 %.
- Se eliminaron 2.392 clips MP3 indonesios (16.743.296 bytes), el modelo de voz asociado y 30 muestras antiguas.
- Manifiesto restante: 16.575 entradas: EN 7.175, FR 3.595, IT 3.195 y PT-BR 2.610. Comparación por ID confirma que no se perdió ninguna entrada de esos cuatro idiomas.
- Shell cache del Service Worker: bahasa-studio-v3.8.179.

## Compatibilidad que debe preservarse
- IndexedDB continúa en v1; no se cambió ningún store ni esquema.
- Backup JSON v3 no cambió. Backups indonesios o sin language se rechazan explícitamente; no se deben reinterpretar como portugués.
- La clave histórica bahasaStudioStudyHistoryV1 se conserva, pero no se importa en el historial pt-BR; todas las lenguas actuales usan claves namespaced.

## Verificación pendiente
- La PR sigue draft; CI completo del HEAD final todavía no está confirmado.
- Ejecutar Regression, JavaScript type checks, pruebas de audio/manifiesto, offline cache y calidad de cursos al marcarla lista.
- Corregir cualquier fallo en la misma rama. No fusionar sin aprobación explícita del dueño.

## Próximos pasos
1. Completar la auditoría de referencias y pruebas de la retirada.
2. Activar los checks de GitHub Actions y verificar el HEAD exacto.
3. Revisar la PR y presentar el resumen al dueño.
4. Tratar la incorporación de zh-Hans como una fase independiente, con contenido, audio y licencias verificadas.

## Histórico supersedido
Las microtareas antiguas de extracción B1/B2, índice de metadata y audio indonesio quedan cerradas por la decisión de retirada del 11 dic 2026. No reanudar esos planes.
