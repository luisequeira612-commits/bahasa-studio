# WORK_STATE — plan técnico multiidioma

> **Fuente de continuidad para ChatGPT y otras IAs.** Leer este archivo junto con `AGENTS.md`, `SKILL.md` y el encabezado vigente de `MEMORY.md` al comenzar cada sesión.  
> Última actualización: 2026-11-28.  
> Repositorio: [bahasa-studio](https://github.com/luisequeira612-commits/bahasa-studio).

## 1. Objetivo

Preparar la arquitectura, los controles de calidad y el flujo de trabajo para desarrollar cursos de idiomas de forma secuencial, sin reconstruir lo que ya existe y sin comprometer la aplicación personal, gratuita y offline.

La app debe seguir siendo estática y local: sin cuentas, backend, costes, servicios obligatorios ni nuevas dependencias sin aprobación. La interfaz y las explicaciones permanecen en español.

## 2. Orden curricular aprobado

Desarrollar y completar A1, A2, B1 y B2 de cada idioma antes de comenzar el siguiente:

1. Portugués brasileño (`pt-BR`)
2. Inglés (`en`)
3. Italiano (`it`)
4. Francés (`fr`)
5. Alemán (`de`)
6. Neerlandés (`nl`)
7. Ruso (`ru`)
8. Coreano (`ko`)
9. Japonés (`ja`)

Indonesio (`id`) es el curso histórico existente; no forma parte de la cola de idiomas nuevos. El registro técnico de idiomas no implica que un curso esté disponible. No activar cursos incompletos ni alterar su disponibilidad como parte de las fases de infraestructura.

## 3. Reglas invariables

- No trabajar directamente en `main`.
- No fusionar una PR sin autorización manual explícita del dueño, aunque CI esté verde.
- No crear nuevas ramas o PRs de implementación sin autorización expresa. La PR #977 es el trabajo ya autorizado y abierto.
- Mantener una sola PR de implementación abierta a la vez, salvo que el dueño cambie explícitamente esa regla.
- Cada PR debe ser pequeña, tener una rama propia basada en `main` actualizado, explicar cambios/archivos/pruebas/riesgos y actualizar `MEMORY.md`.
- Antes de tocar una PR, revisar sus archivos compartidos, CI del último commit, revisiones y comentarios.
- No tocar IndexedDB v1 ni cambiar el formato de backup JSON v3. No hacer migraciones destructivas.
- No cambiar contenido curricular, disponibilidad de cursos ni audio publicado en fases que solo tratan infraestructura.
- No añadir dependencias, backend, cuentas, claves ni costes.
- No inventar contenido para completar lecciones.
- IA nunca asigna `verified_primary`; usar estados honestos (`not_checked`, `cross_checked`, etc.) según evidencia.
- Los scripts pueden verificar estructura y contratos formales; no certifican naturalidad, gramática ni calidad de traducción.
- No convertir una auditoría histórica en gate bloqueante sin ejecutar primero un baseline y reportar los hallazgos existentes.

## 4. Estado actual y punto de reanudación

### PR1 — configuración única de idiomas y voces

- PR: [#977 — refactor: centralize language and voice configuration](https://github.com/luisequeira612-commits/bahasa-studio/pull/977)
- Rama: `refactor/language-config-single-source-20261128`
- Base original: `5878f002aa23ab977645ee30a64bb0b92ef88d82`
- Último commit conocido al actualizar este documento: `46a948bcf602a76895fc986ebca2189a7ba12f6c`
- Estado: abierta, no fusionada.
- En ese commit, GitHub reportó **test, Offline quality reports y typecheck: success**; PR sin revisiones ni hilos pendientes y mergeable. Los cambios documentales de esta actualización volverán a disparar CI: comprobar siempre el head más reciente antes de concluir.
- No fusionar. Esperar el CI del último commit y pedir autorización manual al dueño.

**Alcance implementado en PR1:**
- `language-manager.js` centraliza metadatos de sistema de escritura, apoyo de lectura, política de audio y configuración Piper para los códigos registrados.
- Conserva el alias runtime `piperVoice` y las propiedades/contratos previos necesarios.
- `tools/audio-voices.json` pasa a ser un manifiesto derivado de LanguageManager mediante `scripts/export-audio-voices.mjs`.
- `tools/generar_audio.py` comprueba la sincronización del manifiesto antes de generar audio.
- Tipos y pruebas añadidos; scripts `audio:voices:export` y `audio:voices:check`.
- `AGENTS.md` y `MEMORY.md` registran las decisiones del proyecto.

**Archivos compartidos que PR1 toca:** `language-manager.js`, `types/guardi.d.ts`, `package.json`, `tools/audio-voices.json`, `tools/generar_audio.py`, `scripts/export-audio-voices.mjs`, tests, `AGENTS.md` y `MEMORY.md`. Cualquier otra IA debe evitar cambios simultáneos en estos archivos hasta cerrar PR1.

**Incidencias ya corregidas en la rama:** una propiedad `audioMode` duplicada que rompía TypeScript y tres pruebas que dependían del formato exacto del catálogo. La corrección se hizo manteniendo compatibilidad. No asumir que una ejecución previa de CI valida un commit posterior.

### Siguiente acción

1. Leer los cuatro documentos de continuidad.
2. Consultar PR #977 y comprobar los checks del head actual.
3. Si todo está verde y no hay comentarios/revisiones pendientes, informar al dueño y esperar su autorización explícita de merge.
4. Solo después de cerrar PR1, preparar PR2. No saltar fases ni abrir otra PR de implementación en paralelo sin autorización.

## 5. Hoja de ruta de implementación

Orden de ejecución acordado: **PR1 → PR2 → PR3 → PR9 → PR4 → PR5 → PR6 → PR7 → PR8**. Los números conservan la identificación del plan original; PR9 se ejecuta antes de PR4 porque depende del esquema/validador común ya estabilizado.

| Fase | Estado | Entregable principal | Dependencia |
|---|---|---|---|
| PR1 | En revisión | Fuente única de configuración de idiomas y voces | Ninguna |
| PR2 | Pendiente | Generador seguro de estructura de nuevo idioma | PR1 |
| PR3 | Pendiente | Validador común de currículo y comando `npm run validate` | PR1; coordinar con PR2 |
| PR9 | Pendiente | Prompt estándar para generar contenido | PR3 |
| PR4 | Pendiente | Reglas lingüísticas específicas por idioma | PR1 y PR3 |
| PR5 | Pendiente | Reportes Markdown por idioma | PR3/PR4 |
| PR6 | Pendiente | Estados de verificación compatibles con datos históricos | PR3; revisión de esquema |
| PR7 | Pendiente | Guía de incorporación de idiomas y checklist | Fases anteriores |
| PR8 | Pendiente/opcional | Revisión manual opcional con Gemini Flash desde GitHub Actions | Esquema/validador estables |

### PR1 — configuración única

Centralizar código, locale, nombre, escritura, lectura/romanización, voz, modalidad/política de audio, reglas, rutas y disponibilidad. LanguageManager es el punto de acceso runtime; el JSON de voces se genera desde él. No cambiar la disponibilidad ni contenido de cursos. Mantener compatibilidad de indonesio legacy.

### PR2 — `npm run new-lang -- ru`

Crear `scripts/new-lang.mjs` y plantillas para una estructura vacía y segura: carpetas A1–B2, manifests e índice/bloque inicial según la arquitectura existente. Añadir el comando `npm run new-lang -- ru` y tests para creación y colisión. Debe abortar si la carpeta ya existe; no sobrescribir, activar el idioma, inventar lecciones ni fabricar audio. Sin nuevas dependencias. Depende de PR1.

### PR3 — validador común

Crear `scripts/validate-curriculum.mjs` y `npm run validate`, con tests y CI. Validar únicamente contratos inequívocos: estructura, campos requeridos, referencias, opciones y respuestas, duplicados, rutas, whitespace, etc. Ejecutar baseline antes de hacerlo gate bloqueante. No convertir la auditoría legacy de indonesio en universal ni corregir datos automáticamente. Coordinar con el generador de PR2.

### PR9 — prompt estándar

Crear `docs/PROMPT_GENERAR_CONTENIDO.md` después de estabilizar el esquema y el validador. Debe especificar formato, campos, fuentes, niveles, límites de contenido, estados de verificación y validaciones; no debe prometer validación lingüística que los scripts no hacen.

### PR4 — reglas lingüísticas

Añadir `scripts/language-rules/{pt-BR,en-US,ru,ko,ja}.mjs` como módulos separados, sin mezclar reglas de un idioma en el núcleo. Ejemplos: acentos/cedilla en portugués; errores formales comunes en inglés; cirílico en ruso; Hangul en coreano; kana/kanji/lecturas en japonés. Aceptar usos válidos mixtos de escritura japonesa y préstamos en katakana. No usar romanización como sustituto del texto original.

### PR5 — reportes Markdown

Generar reportes Markdown legibles por idioma desde scripts dedicados, con resultados, conteos y errores accionables. Separar fallos bloqueantes de advertencias informativas. No presentar el reporte como revisión nativa.

### PR6 — estados de verificación

Formalizar estados compatibles con datos históricos en los tipos/contratos y los reportes. IA no asigna `verified_primary`. `cross_checked` exige al menos dos fuentes secundarias independientes y registrar cuáles; si requiere cambiar IndexedDB/backup, no hacerlo: mantener `not_checked` y registrar evidencia fuera de la app. No migrar datos históricos en masa.

### PR7 — guía de incorporación

Crear/actualizar `docs/AGREGAR_IDIOMA.md` con checklist técnico, curricular, audio, pruebas, accesibilidad, offline, disponibilidad y publicación. Actualizar AGENTS/MEMORY cuando cambie el proceso.

### PR8 — revisión IA opcional

Workflow manual (`workflow_dispatch`) y secreto `GEMINI_API_KEY` solo en GitHub Secrets. Lotes pequeños, reintentos limitados, salida en reportes. La IA no edita archivos, no hace commits, no asigna `verified_primary` y no es requisito de CI ni runtime. Mantenerlo opcional y gratuito dentro de los límites disponibles.

## 6. Contratos técnicos que deben preservarse

- Arquitectura multiidioma existente: no reconstruirla.
- `language-manager.js` es la fuente runtime; mantener compatibilidad con consumidores actuales.
- `curriculum-loader.js` carga manifiestos/bloques declarados y conserva adaptadores legacy de indonesio.
- Indonesian legacy usa campos `idn`, `esp`, `ex`, `exEsp`; PT/EN usan `target`, `esp`, `ex`, `exEsp`, `verification`. No migrar el contenido histórico solo para uniformarlo.
- `tools/audio-voices.json` debe permanecer sincronizado con LanguageManager; usar scripts de export/check, no editarlo manualmente como segunda fuente.
- No modificar IndexedDB v1, stores, claves históricas ni backup JSON v3.
- No cambiar Service Worker, inventarios publicados ni rutas offline salvo que una fase posterior lo requiera y esté expresamente dentro del alcance.
- Scripts existentes relevantes: `quality:tests`, `quality:audit`, `quality:local`, `typecheck`; no asumir que existe `npm run validate` hasta implementar PR3.

## 7. Trabajo en paralelo con otra IA

Para evitar conflictos y pérdida de contexto:

1. **Primero leer** `AGENTS.md`, `SKILL.md`, `MEMORY.md` y este `docs/WORK_STATE.md`. No pedir al dueño que repita decisiones ya registradas.
2. Antes de trabajar, publicar en la conversación/registro de coordinación: fase, objetivo, archivos que se tocarían, rama/PR y tipo de trabajo (lectura, propuesta o implementación).
3. Mientras PR1 esté abierta, el área de escritura reservada es la lista de archivos compartidos de PR1 indicada arriba. Otra IA puede hacer revisión de solo lectura, investigar fuentes, preparar un diseño o proponer tests, pero no editar esos mismos archivos ni hacer push a la rama de PR1.
4. No crear ramas/PR adicionales ni fusionar cambios paralelos sin autorización del dueño. La regla actual es una PR de implementación abierta a la vez.
5. Si el dueño autoriza una tarea paralela documental, mantenerla en archivos no compartidos y declarar explícitamente el alcance; actualizar este estado al terminar.
6. Antes de cada commit, revisar `git status`, rama, base, diff y archivos afectados. No sobrescribir cambios de otra IA ni asumir que un archivo está libre porque no aparece en tu contexto.
7. Cada entrega debe incluir: objetivo, archivos cambiados, pruebas ejecutadas y resultado, riesgos, commit/PR, pendientes y si tocó contratos compartidos.
8. Si hay conflicto entre instrucciones, prevalecen las decisiones explícitas más recientes del dueño; detenerse y preguntar solo si la contradicción no se puede resolver con estos documentos.

### Plantilla breve de traspaso entre IAs

```text
Proyecto/fase:
Estado de PR y último commit:
Objetivo autorizado:
Archivos reservados o modificados:
Archivos que NO deben tocarse:
Pruebas ejecutadas y resultado:
Decisiones confirmadas:
Pendientes/bloqueos:
Siguiente acción segura:
```

## 8. Criterios de cierre de cada fase

Una fase no se considera terminada solo porque el código exista. Debe tener:
- alcance comparado con este plan;
- pruebas específicas y suite relevante ejecutadas;
- CI del último commit verde;
- revisión de diff y de compatibilidad offline;
- confirmación de que IndexedDB v1, backup v3 y disponibilidad no cambiaron, cuando corresponda;
- documentación y MEMORY actualizadas;
- informe al dueño y autorización explícita antes de fusionar.

## 9. Registro de cambios de este documento

- 2026-11-28: creación de la hoja de ruta central; consolidación del plan PR1–PR9, estado de PR #977, reglas de coordinación entre IAs y criterios de cierre. Actualizar esta sección al cambiar fases, responsables, archivos reservados o decisiones del dueño.
