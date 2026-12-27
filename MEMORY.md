# Guardi — memoria operativa
Actualizado: 27 dic 2026.

## Migración TypeScript vigente
- La lógica propia de Guardi se migra por módulos, primero tipando y adaptando con compatibilidad y después consolidando fuentes `.ts`; no convertir currículos, traducciones, dependencias ni artefactos generados como si fueran fuentes.
- PR #1455 fusionada: `course-progression.ts` / `course-progression.js`.
- PR #1456 fusionada en `main` como `6ca57dc8bbd9b5f2f8142c42de08c9e866f99e26`: motor SRS extraído a `src/srs-engine.ts` / `srs-engine.js`. Regression post-merge, typecheck y despliegue Pages completados correctamente.
- En curso, rama `typescript/db-engine`: extracción de IndexedDB a `src/db.ts` / `db.js`. Se preservan IndexedDB v1, stores `progress`, `srs`, `settings`, namespacing y backup JSON v3; CI aún pendiente.
- No usar `any` indiscriminado ni `@ts-nocheck`. Pendiente después de DB: LessonEngine, App, scripts propios `.mjs` y pruebas propias `.cjs` / `.mjs`.
## Decisión vigente del dueño
- Indonesio (id) se retira definitivamente de la app porque los derechos de la voz/modelo de audio no estaban suficientemente claros. No volver a generar ni distribuir su audio sin una revisión independiente que aclare derechos.
- El reemplazo estratégico será chino mandarín simplificado (zh-Hans), pero todavía no está registrado ni disponible. Griego moderno (el) queda como posible idioma adicional después de los diez objetivos.
- Esta decisión supersede las tareas históricas de extracción, metadata, audio y currículo indonesio B1/B2. Los archivos curriculares y trackers que aún existan en el repositorio son archivo histórico, no runtime.

## Estado de Guardi
- PWA estática, gratuita, online-first, vanilla JS/TypeScript gradual, GitHub Pages; interfaz y explicaciones en español. Se conserva almacenamiento local ligero para progreso y preferencias.
- Cursos disponibles: portugués brasileño (pt-BR), inglés estadounidense (en), italiano (it) y francés (fr), A1–B2.
- Catálogo técnico actual: pt-BR, en, it, fr, de, nl, ru, ja, ko. Solo los cuatro primeros están disponibles. Alemán sigue en trabajo separado y no debe tratarse como publicado.
- Hoja de ruta objetivo: pt-BR → en → it → fr → de → nl → ru → ja → ko → zh-Hans; completar A1–B2 antes de avanzar al siguiente idioma.
- El usuario trabaja desde Android; no pedir comandos locales, PC, ZIP ni instalaciones. Preferir GitHub Actions y enlaces directos a workflows.

## Retirada de indonesio — PR #1309
- Rama: chore/retire-indonesian-runtime-20261211; PR #1309 todavía draft/no fusionada. No fusionar sin aprobación explícita del dueño.
- language-manager.js, shell, reproductor, cachés, exportador, configuración de voces y manifiesto ya no registran id.
- Se retiraron 2.392 clips MP3 indonesios (16.743.296 bytes), el modelo de voz, 30 muestras antiguas y los manifiestos/rutas legacy. También se retiraron los módulos de conversación y evaluación independiente que solo servían al curso indonesio.
- tap-translation.js y curriculum-loader.js ya no contienen adaptadores idn/translate_id_es. Los ejemplos de escritura se cambiaron a portugués y esa práctica solo aparece para pt-BR hasta localizarla en otros idiomas.
- StudyHistory usa claves namespaced para todos los idiomas actuales. La clave histórica indonesa queda intacta pero no se importa como portugués. Backups con language id o sin idioma se rechazan; nunca se reinterpretan como pt-BR.
- No se modificaron IndexedDB v1 ni el esquema de backup JSON v3.

## Mediciones verificadas en la rama
- index.html: 263.116 bytes frente a 1.947.906 en main (−1.684.790 bytes; −86,5 %).
- audio/manifest-multilingual.json: 2.252.953 bytes frente a 10.860.819 (−79,3 %). Solo contiene campos de runtime: id, language, locale, text, file.
- Manifiesto actual: 16.575 entradas — EN 7.175; FR 3.595; IT 3.195; PT-BR 2.610. La comparación contra main confirma que se conservan todas las entradas de esos cuatro idiomas; solo se quita id.
- Service Worker shell cache: bahasa-studio-v3.8.179. El caché de audio es independiente por idioma.

## Audio y licencias
- Inglés: Kokoro af_heart; francés: Kokoro ff_siwis (atribución SIWIS CC BY 4.0); italiano: Piper Paola (atribuciones documentadas); portugués brasileño: biblioteca MP3 existente.
- La generación Opus de EN/IT/FR usa GitHub Actions y tools/generar_audio.py. Mantener SHA-256 y el límite total de almacenamiento de GitHub.
- No usar TTS del dispositivo como sustituto de clips offline; no incorporar voces/modelos sin licencia y atribución claras.

## Reglas permanentes
- Cero backend, cuentas, pagos, APIs de pago o costos recurrentes; no añadir dependencias sin necesidad y aprobación.
- Preservar IndexedDB v1 y backup JSON v3; no migraciones destructivas.
- Mantener cursos separados por idioma/nivel/unidad, carga offline y pruebas de importación/exportación.
- Actualizar README al publicar idiomas; distinguir disponibilidad real del catálogo técnico.
- Trabajar en microtareas, una PR de implementación a la vez; indicar qué se cambió, qué se probó y qué falta.
