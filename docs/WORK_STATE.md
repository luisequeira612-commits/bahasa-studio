# Guardi — estado de trabajo
Actualizado: 21 dic 2026.

## Estado vigente — alemán A1 (21 dic 2026)

Esta sección sustituye las instrucciones de continuidad anteriores que indicaban que la recuperación del currículo o la generación del audio seguían pendientes.

- PR #1314 (recuperación de A1, 35 unidades): fusionado en `main`.
- PR #1315–#1321: correcciones de metadatos, exportación, filtros, CI y servicio de audio necesarias para la generación: fusionadas.
- PR #1322 (biblioteca completa de audio alemán A1): fusionado en `main`.
- Inventario A1: 1.028 clips Opus, generación completada con 0 clips pendientes y verificaciones de formato/hash declaradas en la PR.
- Voz: Thorsten-Voice Piper, modelo fijado y atribución CC0 1.0.
- Alemán continúa oculto: `language-manager.js` mantiene `available: false`.
- El índice A1 conserva 35 unidades, pero `publishedUnits` contiene únicamente la unidad 1. U21–U35 continúan identificadas como borrador.
- El estado de verificación lingüística del vocabulario sigue siendo `not_checked`. Las pruebas estructurales y de audio no certifican corrección lingüística ni nivel MCER.
- PR #1313 (A2, 40 unidades) continúa abierta como draft y usa una rama base de auditoría distinta de `main`. No fusionar ni incorporar a la publicación A1; requiere una fase independiente.
- Última ejecución de CI observada para el HEAD de `main` `27c66013d545d15971428bd4f0dcd2f1d7ef5ed2`: typecheck, build y offline quality reports completados correctamente; Regression y despliegue aún estaban en ejecución/cola al consultarlos. No registrar CI global como completamente verde hasta verificar su conclusión.

## Próxima etapa autorizada

Fase 1 — sincronización documental: completada mediante PR #1324, fusionada el 21 dic 2026.

Fase 2 — reconciliación del historial de auditoría alemana: no iniciar una auditoría nueva por unidades. Primero consolidar la evidencia de las PR anteriores y separar trabajo ya resuelto de verificaciones realmente pendientes. La evidencia confirmada hasta ahora está registrada abajo.

Fases posteriores, una por una y en PR independientes:
1. Cerrar el inventario histórico de auditorías y pendientes sin repetir correcciones ya fusionadas.
2. Resolver únicamente defectos editoriales concretos que sobrevivan a esa reconciliación; ejecutar pruebas focalizadas.
3. Revisar la preparación y los conflictos de la PR #1323 para publicación inicial U1; no habilitar alemán ni ampliar el alcance sin confirmar todos los controles.
4. Publicar/activar solo el alcance aprobado, con pruebas de catálogo, runtime y PWA.
5. Mantener A2 separado; no empezar su integración hasta cerrar la publicación A1 y revisar explícitamente la PR #1313.

No hacer trabajo de varias fases en un único lote. No regenerar los 1.028 clips existentes salvo que se encuentre un defecto concreto. Preservar IndexedDB v1 y backups JSON v3.

---

## Historial de auditoría y correcciones alemanas reconciliado (21 dic 2026)

Esta sección evita repetir trabajo que ya está en PR fusionadas. El historial debe consultarse antes de abrir nuevas tareas editoriales.

- PR #1235 — fusionada el 8 dic: restauró en A1 U1 el ejercicio de escucha/transcripción para la respuesta «Bitte!» a «Danke», preservando los dos sentidos contextuales de bitte. Se reutilizó el clip existente y se actualizaron asociaciones/metadatos; no se generaron clips nuevos.
- PR #1236 — fusionada el 7 dic: correcciones editoriales concretas en A1 U23, U24, U27, U29, U31 y U34. Incluye Staub wischen, aclaración de du/Sie, einfach, explicación en español de U29, einen Termin vereinbaren, sustitución de una entrada repetida por absagen, contexto de nehmen y el lema reflexivo sich etwas wünschen. Añadió aserciones de regresión y controles de integridad para U21–U35.
- PR #1212 — antecedente de A1 U1–U20: documentó 579 audios únicos y un informe automático Whisper con 212 coincidencias marcadas para revisión y 0 fallos. Whisper era un filtro automático; ese informe no equivale a revisión lingüística ni a certificación de pronunciación. No asumir que esas 212 alertas describen la biblioteca actual de 1.028 clips.
- PR #1216 — amplió A1 de 20 a 35 unidades e incorporó U21–U35 como borrador. La PR #1314 recuperó posteriormente U1–U20 y U21–U35 sin reescribirlos, manteniendo publishedUnits: [1].
- PR #1314 — fusionada el 14 dic: recuperó las 35 unidades y añadió pruebas estructurales. Su descripción indica expresamente que el vocabulario permanecía not_checked; esas pruebas no certifican la corrección lingüística ni el nivel MCER.
- PR #1322 — biblioteca actual de audio alemán A1, 1.028 clips Opus con hashes SHA-256 comprobados y cero pendientes. La integridad técnica del audio no valida el texto lingüístico.

Límites de lo que puede afirmarse:
- Ya existen correcciones editoriales documentadas en U1 y U23, U24, U27, U29, U31 y U34. No repetirlas salvo que aparezca evidencia de regresión.
- La cobertura exacta de auditoría editorial de las otras unidades no queda demostrada por estas PR resumidas. No afirmar que U1–U35 fueron auditadas exhaustivamente.
- verification.status: not_checked sigue siendo un estado de verificación del vocabulario; no significa por sí solo que una unidad nunca haya recibido correcciones editoriales.
- PR #1236 documentó un fallo independiente de orden de palabras en alemán A2 U31, fuera de su alcance A1; no trasladarlo a la lista de pendientes A1.
- PR #1323 sigue abierta y propone habilitar alemán publicando solo U1. Su estado de conflictos/base debe resolverse antes de considerar la publicación. No confundirla con una auditoría lingüística completa de A1.

## Registro histórico — recuperación del currículo alemán A1 (14 dic 2026)

- Se recuperó A1 desde las ramas originales: U1–U20 de `curriculum/german-b2-unit-49-50-r1` y U21–U35 de `curriculum/german-a1-expand-35`.
- Las pruebas estructurales comprueban 35 unidades, 15 entradas de vocabulario por unidad, cinco lecciones y 14 ejercicios por lección, además de referencias y ajustes editoriales. El vocabulario seguía `not_checked`; esto no equivalía a certificación lingüística ni MCER.
- En ese momento el audio y la recuperación aún estaban pendientes. Esa situación quedó superada por PR #1314–#1322, ya fusionadas.

---

## Decisiones históricas del proyecto

Indonesio queda retirado. No se reactivará ni se regenerará audio hasta que exista una revisión independiente que aclare los derechos de la voz y del modelo. Mandarín simplificado (zh-Hans) es el reemplazo estratégico futuro, pero no se registra ni se publica hasta una fase aprobada. Griego moderno puede evaluarse después de los diez objetivos.

## Compatibilidad que debe preservarse

- IndexedDB continúa en v1; no cambiar stores ni esquema sin una migración independiente y pruebas.
- Backup JSON v3 no debe cambiar sin una tarea específica de compatibilidad y pruebas.
- No reinterpretar backups antiguos ni alterar claves históricas de progreso al trabajar en cursos nuevos.

## Nota de mantenimiento

Las secciones históricas que describían PR #1314 como abierta, audio pendiente o alemán en planificación reflejaban el estado del 14 dic y quedan sustituidas por el estado vigente de arriba. No reanudar tareas ya completadas.
