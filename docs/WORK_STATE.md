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

Fase 1 — sincronización documental: mantener README y este archivo alineados con el estado vigente sin modificar currículo, disponibilidad, manifiestos ni audio.

Fases posteriores, una por una y en PR independientes:
1. Auditoría lingüística A1 por bloques, comenzando por U1–U5; conservar el material existente y registrar fuentes/decisiones.
2. Correcciones editoriales puntuales y validación estructural/lingüística del bloque revisado.
3. Preparación de publicación inicial de alemán A1, sin activarlo antes de superar las comprobaciones.
4. Activación del idioma y publicación del alcance A1 aprobado, con pruebas de catálogo, runtime y PWA.
5. A2 se mantiene separado; no empezar A2 hasta cerrar la publicación A1 y revisar explícitamente el PR #1313.

No hacer trabajo de varias fases en un único lote. No regenerar los 1.028 clips existentes salvo que una auditoría encuentre un defecto concreto. Preservar IndexedDB v1 y backups JSON v3.

---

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
