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
- [ ] Revisar workflows, pruebas y estado real de cachés.
- [ ] Registrar línea base reproducible de CI, tamaño del shell y carga.
**Aceptación:** la documentación distingue comportamiento actual de objetivo futuro.

### Fase 1 — auditoría de dependencias offline
- Inventariar Service Worker, offline-audio-manager.js, Cache API, precargas y pruebas offline.
- Identificar qué código es exclusivamente offline y qué sirve para rendimiento, instalación o actualización.
- Trazar IndexedDB y separar progreso/historial/preferencias de caché regenerable.
- Trazar copias JSON v3 y validadores.
- No modificar runtime en esta fase.
**Aceptación:** inventario con rutas, consumidores, riesgos y propuesta de retirada.

### Fase 2 — contrato de carga online
- Definir estados de carga, error, timeout y reintento para cursos y recursos.
- Confirmar que currículos estáticos se cargan bajo demanda desde el hosting actual.
- Evitar descargas masivas o precargas de todos los niveles.
- Añadir pruebas para red lenta, fallo HTTP, desconexión y recuperación.
- Mantener mensajes claros cuando no haya conexión.
**Aceptación:** cursos publicados se cargan online y los fallos de red no corrompen el progreso.

### Fase 2B — retirar Gemini del runtime
- Auditoría inicial: las búsquedas de código encuentran una integración Gemini opcional en el tutor de `index.html`; no aparece como dependencia del cargador curricular ni de los ejercicios del curso.
- La integración incluye `gemini-request.js`, una clave opcional guardada en IndexedDB bajo `settings/geminiApiKey`, controles de configuración y pruebas/workflow propios.
- Eliminar la llamada remota y la configuración de clave; Guardi no debe enviar consultas de estudiantes a Google ni exigir claves/API para estudiar.
- Retirar `gemini-request.js`, sus pruebas específicas y referencias del workflow solo cuando ya no existan consumidores.
- Resolver expresamente el destino de la pantalla de tutor: no conservar un chat que prometa respuestas útiles si solo devuelve un mensaje genérico. Sustituirlo por ayuda local útil basada en el curso/diccionario o retirar el chat con una navegación clara a esos recursos. No introducir otro proveedor de IA como reemplazo.
- Limpiar únicamente la entrada obsoleta `settings/geminiApiKey` de IndexedDB durante la migración, sin borrar la base, otros ajustes, progreso ni backups. No cambiar el esquema de IndexedDB ni JSON v3.
- Actualizar pruebas E2E, accesibilidad, documentación y textos de privacidad para reflejar que el tutor no transmite consultas a proveedores externos.
- Mantener IA como herramienta opcional de desarrollo/revisión de contenido, fuera del runtime publicado; los cursos deben ser completos, revisados y versionados antes de publicarse.
**Aceptación:** no quedan llamadas, claves ni dependencias Gemini en el runtime; el área de ayuda tiene un comportamiento local honesto y probado; estudiar cursos no requiere IA ni cuentas externas.

### Fase 3 — retirar el requisito offline
- Reducir la precarga del Service Worker y eliminar cachés dedicadas al estudio offline tras confirmar sus consumidores.
- Retirar la gestión de descargas de audio offline si deja de tener uso.
- Mantener únicamente caché acotada para rendimiento/actualización si aporta valor medible.
- No borrar IndexedDB ni backups.
- Actualizar textos para no prometer estudio offline.
**Aceptación:** conexión requerida para contenido y lecciones; progreso y preferencias persisten localmente; la desconexión no provoca pérdida de datos.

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
- service-worker.js contiene precarga amplia de shell, currículos y audio, además de cachés específicas.
- README.md describe estudio offline después de descargar recursos.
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
- 2026-12-25 — Aprobado: retirar Gemini del runtime; mantener IA solo como herramienta de desarrollo/revisión. La auditoría inicial localiza Gemini en el tutor opcional, no en la carga curricular.
