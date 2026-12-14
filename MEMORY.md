# Guardi — memoria operativa
Actualizado: 11 dic 2026.

## Decisión vigente del dueño
- Indonesio (id) se retira definitivamente de la app porque los derechos de la voz/modelo de audio no estaban suficientemente claros. No volver a generar ni distribuir su audio sin una revisión independiente que aclare derechos.
- El reemplazo estratégico será chino mandarín simplificado (zh-Hans), pero todavía no está registrado ni disponible. Griego moderno (el) queda como posible idioma adicional después de los diez objetivos.
- Esta decisión supersede las tareas históricas de extracción, metadata, audio y currículo indonesio B1/B2. Los archivos curriculares y trackers que aún existan en el repositorio son archivo histórico, no runtime.

## Estado de Guardi
- PWA estática, gratuita, offline-first, vanilla JS, GitHub Pages; interfaz y explicaciones en español.
- Cursos disponibles: portugués brasileño (pt-BR), inglés estadounidense (en), italiano (it) y francés (fr), A1–B2.
- Catálogo técnico actual: pt-BR, en, it, fr, de, nl, ru, ja, ko. Solo los cuatro primeros están disponibles. Alemán sigue en trabajo separado y no debe tratarse como publicado.
- Hoja de ruta objetivo: pt-BR → en → it → fr → de → nl → ru → ja → ko → zh-Hans; completar A1–B2 antes de avanzar al siguiente idioma.
- El usuario trabaja desde Android; no pedir comandos locales, PC, ZIP ni instalaciones. Preferir GitHub Actions y enlaces directos a workflows.

## Retirada de indonesio — PR #1309
- PR #1309 está fusionada; la retirada llegó a main.
- El catálogo activo, runtime y manifiesto de audio conservan pt-BR, en, it y fr; el manifiesto multilingüe contiene 16.575 entradas y cero entradas con language=id.
- Se preservaron IndexedDB v1 y backup JSON v3. No reactivar el idioma ni regenerar/distribuir audio indonesio sin revisión independiente de derechos.

## Trabajo alemán
- PR #1313 permanece abierta en borrador para integrar el currículo alemán A2 de 40 unidades y auditar cobertura. Alemán sigue no disponible.
- Inventario A2: 1.197 textos únicos; 196 audios reutilizables; 1.001 textos sin audio reutilizable. No se generó audio en esa auditoría.
- No publicar alemán hasta validar el currículo y cerrar la brecha de audio con licencias claras.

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
