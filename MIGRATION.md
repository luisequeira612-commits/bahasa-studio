# Guardi — plan de migración online-first y Android

**Estado:** dirección aprobada el 25 de diciembre de 2026. Las fases no se consideran implementadas por estar documentadas. Cada fase se ejecutará en una PR pequeña con pruebas y revisión del repositorio real.

## Objetivo
Retirar el requisito de estudio completamente offline, conservar el progreso local y preparar una aplicación Android mantenible. No romper cursos publicados, IndexedDB v1 ni copias de seguridad JSON v3.

## Reglas
- Leer código y pruebas reales antes de cada fase.
- Reutilizar auditorías y decisiones anteriores.
- Una PR por fase o cambio cohesivo.
- No fusionar con CI rojo ni sin verificar el HEAD exacto.
- No borrar contenido curricular, audio ni progreso como parte de retirar el modo offline.
- No introducir backend, cuentas ni sincronización multidispositivo.
- No introducir Rust sin mediciones.
- El flujo de trabajo debe poder gestionarse desde GitHub móvil y GitHub Actions, sin depender de Android Studio instalado en el teléfono.

## Fases

### Fase 0 — documentación y línea base
- [x] Registrar la decisión online-first.
- [x] Definir arquitectura objetivo y compatibilidad.
- [x] Revisar workflows, pruebas y estado real de cachés.
- [x] Registrar línea base reproducible de CI, tamaño del shell y carga.

**Línea base (25-12-2026):** Regression #8453 y JavaScript type checks #4571 pasaron sobre HEAD `e0bdf70dafa4b6c87325982fb76ac85e5fdc60fe` (PR #1337). En `main` tras el merge: `index.html` 220.702 bytes; `service-worker.js` 21.644 bytes; `audio-engine.js` 15.999 bytes; `curriculum-loader.js` 22.841 bytes; `audio/manifest-multilingual.json` 3.556.933 bytes. Son tamaños UTF-8 sin compresión, no mediciones de transferencia ni rendimiento móvil. La ocupación real de Cache Storage depende del dispositivo y sigue sin medirse.
**Aceptación:** la documentación distingue comportamiento actual de objetivo futuro.

### Fase 1 — auditoría de dependencias offline
- [x] Inventariar Service Worker, offline-audio-manager.js, Cache API, precargas y pruebas offline.
- [x] Identificar qué código es exclusivamente offline y qué sirve para rendimiento, instalación o actualización.
- [x] Trazar IndexedDB y separar progreso/historial/preferencias de caché regenerable.
- [x] Trazar copias JSON v3 y validadores.
- No modificar runtime en esta fase.
**Aceptación:** inventario con rutas, consumidores, riesgos y propuesta de retirada.

### Fase 2 — contrato de carga online
- [x] Definir estados de carga, error, timeout y reintento para cursos y recursos.
- [x] Confirmar que currículos estáticos se cargan bajo demanda desde el hosting actual.
- [x] Evitar que los bloques curriculares formen parte del precache del Service Worker.
- [x] Añadir pruebas para red lenta/timeout, desconexión, error HTTP y recuperación sin tocar progreso.
- [x] Mantener mensajes claros cuando no haya conexión.
**Aceptación:** cursos publicados se cargan online y los fallos de red no corrompen el progreso.

### Fase 2B — retirar Gemini del runtime
- [x] Auditoría inicial: integración opcional localizada en el tutor de `index.html`; no era dependencia del cargador curricular ni de los ejercicios.
- [x] Identificados cliente, clave opcional en IndexedDB, controles y pruebas/workflow asociados.
- [x] Eliminados la llamada remota, la configuración y la lectura/escritura de claves.
- [x] Retirados el cliente, sus pruebas específicas y referencias del workflow.
- [x] Sustituida la pantalla de chat por ayuda local con accesos al curso y al diccionario.
- [x] La inicialización elimina únicamente `settings/geminiApiKey`; no cambia el esquema, otros ajustes, progreso ni JSON v3.
- [x] Actualizadas pruebas E2E y pruebas de migración; la política de terceros ya prohíbe dependencias de IA durante el estudio.
- [x] La IA queda fuera del runtime publicado y puede seguir utilizándose como herramienta interna de desarrollo/revisión.
**Aceptación:** sin llamadas ni dependencias de IA en el runtime; ayuda local honesta y probada; estudiar no requiere IA ni cuentas externas.

### Fase 3 — retirar el requisito offline
- [ ] Reducir la precarga del shell del Service Worker y revisar la caché de audio por idioma.
- [x] Retirar la gestión de descargas manuales de audio, su interfaz y módulo; conservar clips y cachés oportunistas usadas por la reproducción.
- [ ] Sustituir la carga inicial del manifiesto multilingüe por un índice compacto del idioma activo; no descargar los arrays de manifiesto completos por idioma.
- Mantener únicamente caché acotada para rendimiento/actualización si aporta valor medible.
- No borrar IndexedDB ni backups.
- Actualizar textos para no prometer estudio offline.
**Auditoría 3B:** `audio-engine.js` solicita el manifiesto multilingüe de aproximadamente 3,55 millones de caracteres durante `init()`. Los manifiestos por idioma existentes son arrays más grandes en conjunto; el de inglés por sí solo ronda 4,02 millones de caracteres. No deben cargarse íntegros como sustituto. Véase `docs/AUDIO_MANIFEST_AUDIT.md` para tamaños, límites y diseño de un índice compacto por hash/ruta.
**Aceptación:** conexión requerida para contenido y lecciones; progreso y preferencias persisten localmente; la desconexión no provoca pérdida de datos. El audio del idioma activo se resuelve sin descargar índices de otros idiomas.

### Fase 4 — estabilizar y modularizar
- Separar carga de cursos, progreso, audio, navegación y UI mediante contratos claros.
- Evitar duplicar reglas de negocio entre web y Android.
- Añadir pruebas de regresión antes de mover lógica.
- Preservar catálogo y contenido curricular.
**Aceptación:** módulos con responsabilidades claras y pruebas de regresión.

### Fase 5 — migración gradual a TypeScript
- Convertir módulos aislados, empezando por contratos, datos y servicios puros.
- Activar strict por etapas, no mediante un cambio masivo.
- No reescribir todo index.html de una vez.
- Mantener interoperabilidad temporal con JavaScript.
**Aceptación:** cada módulo migrado compila con tipos útiles y conserva sus pruebas.

### Fase 6 — Android con Capacitor
- Crear proyecto Android mínimo y reproducible mediante CI.
- Configurar identificador, permisos mínimos, navegación segura y ciclo de vida.
- Mantener la web como base compartida al inicio.
- Compilar APK mediante GitHub Actions y comprobar instalación en un Android real.
**Aceptación:** APK instalable y flujo principal verificado en dispositivo.

### Fase 7 — TTS nativo con Kotlin
- Implementar un puente pequeño para Android TextToSpeech.
- Detectar motores y voces disponibles por idioma.
- Priorizar Google Speech Services cuando esté instalado y ofrezca voz compatible.
- Manejar idiomas ausentes y permitir abrir ajustes/instalación con intervención del usuario.
- Mantener fallback web en navegador.
- Retirar Kokoro/Piper del runtime solo tras comprobar sustitución y cobertura.
**Aceptación:** prueba de voz por idioma en Android real y estados de error claros.

### Fase 8 — evaluación opcional de Rust
- Perfilar CPU, memoria y latencia en dispositivo real.
- Identificar un componente aislado con cuello de botella medido.
- Comparar TypeScript/Kotlin con un prototipo Rust.
- Incorporar Rust solo si la mejora compensa FFI, compilación y mantenimiento.
**Aceptación:** benchmark reproducible; es válido concluir que Rust no hace falta.

### Fase 9 — endurecimiento y publicación
- Ejecutar regresión completa y pruebas de migración/restauración.
- Verificar IndexedDB y JSON v3.
- Revisar tamaño APK, permisos, consumo y errores de red.
- Probar actualización desde una versión anterior.
- Publicar candidata y documentar limitaciones.
**Aceptación:** CI verde, instalación/actualización verificadas y sin pérdida de progreso.

## Estado actual conocido al crear el plan
- La aplicación publicada sigue siendo una PWA estática.
- service-worker.js conserva precarga del shell y cachés específicas; los currículos ya se cargan bajo demanda.
- README.md describe la política online-first y aclara que la caché técnica no garantiza estudio offline.
- El audio combina clips pregenerados con speechSynthesis como respaldo según el idioma.
- IndexedDB v1 contiene progreso y otros datos persistentes.
- Las copias de progreso usan JSON v3.
- No hay backend de cuentas ni sincronización automática.
- Capacitor y un puente Kotlin todavía no están implementados.

Estos puntos deben comprobarse de nuevo al iniciar cada fase; no sustituyen una auditoría.

## Registro de decisiones
- 2026-12-25 — Aprobado: retirar el requisito de funcionamiento completamente offline; Guardi será online-first.
- 2026-12-25 — Conservar progreso/preferencias locales y backups; no introducir cuentas o sincronización sin aprobación independiente.
- 2026-12-25 — Dirección tecnológica: TypeScript para lógica/interfaz compartida, Kotlin para integración Android y Rust solo si las mediciones justifican un componente aislado.
- 2026-12-25 — Aprobado y ejecutado en la fase 2B: retirar Gemini del runtime; mantener IA solo como herramienta de desarrollo/revisión.
- 2026-12-25 — Fase 3A: retirar la descarga manual de audio sin borrar clips, créditos, motor TTS ni cachés de reproducción.
- 2026-12-25 — Auditoría 3B: no reemplazar el manifiesto multilingüe por arrays completos por idioma; diseñar índices compactos por hash/ruta y cargar solo el idioma activo.
