# Guardi — learn languages from Spanish

**Guardi** is a progressive web app (PWA) for Spanish speakers who want to learn other languages. It offers structured courses, vocabulary practice, and progress tracking. The approved target architecture is online-first; progress remains stored locally.

- **[Open Guardi](https://luisequeira612-commits.github.io/bahasa-studio/)**
- **[Source code](https://github.com/luisequeira612-commits/bahasa-studio)**

The app is designed to run as a static website: no account, personal backend, or subscription is required. Learning progress is stored locally on the device, so it does not automatically sync between browsers or devices. The detailed documentation below is currently maintained in Spanish because Guardi is built for Spanish-speaking learners.

---

# Guardi — aprende idiomas

**Guardi** (antes *Bahasa Studio*) es una aplicación web progresiva (PWA) para aprender idiomas desde el español. La aplicación se publica actualmente como sitio estático y no necesita cuentas ni suscripción. El propietario aprobó una transición a una experiencia online-first: cursos y contenido requerirán conexión; el progreso y las preferencias seguirán guardándose localmente. No se ha introducido backend ni sincronización entre dispositivos.

**Abrir Guardi:** https://luisequeira612-commits.github.io/bahasa-studio/

## Idiomas y disponibilidad

Guardi tiene una arquitectura multilingüe, pero un idioma registrado en el sistema no se considera automáticamente un curso publicado. La disponibilidad depende del catálogo del runtime y de que el contenido haya superado las comprobaciones necesarias.

| Idioma | Estado |
|---|---|
| Portugués brasileño (pt-BR) | Disponible: A1, A2, B1 y B2 |
| Inglés estadounidense (en-US) | Disponible: A1, A2, B1 y B2 (sin audio) |
| Francés (fr) | Disponible: A1, A2, B1 y B2; audio pregenerado incluido |
| Italiano (it) | Disponible: A1, A2, B1 y B2; audio pregenerado incluido |
| Alemán (de) | Disponible: A1 (35 unidades publicadas; vocabulario pendiente de validación editorial; audio pregenerado) |
| Neerlandés, ruso, japonés, coreano y chino mandarín simplificado | Planificados; no habilitados |

La lista anterior describe el estado publicado, no una promesa de fecha para los cursos planificados. Alemán A1 tiene sus 35 unidades publicadas. Esto no equivale a una validación lingüística completa ni a una certificación MCER: el vocabulario conserva el estado interno `not_checked`. A2–B2 permanecen ocultos. El indonesio se retiró en diciembre de 2026 por falta de claridad suficiente sobre los derechos de la voz utilizada. El chino mandarín simplificado queda como reemplazo planificado; no está habilitado todavía. El griego moderno queda como posible idioma adicional si hay capacidad después de los diez objetivos.

No selecciones un idioma como disponible solo porque exista su carpeta, configuración o contenido parcial.

## Qué ofrece la aplicación

- Interfaz, navegación e instrucciones en español.
- Cursos por niveles y unidades, con vocabulario, lecciones y ejercicios.
- Práctica y repaso de vocabulario, con progreso guardado en el dispositivo.
- Diccionario del vocabulario incluido en los cursos.
- Audio pregenerado incluido para inglés estadounidense, portugués brasileño, italiano, francés y alemán A1. El acceso alemán está limitado a U1; el resto de A1 sigue en validación.
- Instalación como PWA en la versión actual. Guardi sigue una arquitectura online-first: se requiere conexión para cargar cursos y contenido.
- Exportación e importación del progreso mediante copias JSON versión 3.

El audio sintético no equivale a una grabación de hablante nativo ni certifica pronunciación. La disponibilidad de clips depende del idioma y del material generado.

## Instalar y empezar

1. Abre [Guardi](https://luisequeira612-commits.github.io/bahasa-studio/) en un navegador compatible.
2. Mantén conexión a Internet para cargar Guardi, los cursos y el contenido que abras.
3. En Android/Chrome, abre el menú del navegador y selecciona **Instalar aplicación** o **Añadir a pantalla de inicio**, si aparece.
4. Abre Guardi desde el icono y elige uno de los cursos disponibles.

La instalación y algunas funciones PWA dependen del navegador. Guardi requiere conexión para cargar cursos y contenido; ya no ofrece descargas manuales de audio ni precarga todos los módulos al instalar, y no garantiza el estudio offline. Las lecciones y los clips se solicitan al utilizarlos. El manifiesto grande de audio ya no se descarga al iniciar: los archivos grabados se resuelven por idioma y el inventario de integridad se consulta al reproducir el primer clip. El navegador conserva como máximo 100 recursos dinámicos y 100 clips verificados por idioma; los más antiguos se sustituyen al superar el límite. Eso no garantiza disponibilidad sin conexión.

## Progreso, privacidad y copias de seguridad

- El progreso se guarda localmente en IndexedDB, en el dispositivo y navegador que utilizas.
- No hay cuentas ni sincronización automática entre dispositivos.
- Estudiar no requiere claves API ni suscripciones.
- Exporta periódicamente desde **Perfil → Exportar JSON** y conserva la copia fuera del dispositivo.
- La importación admite el formato de progreso JSON v3.

Borrar los datos del sitio, cambiar de navegador o perder el dispositivo puede eliminar el progreso local si no tienes una copia externa.

La práctica de reconocimiento de voz solo se activa cuando el usuario pulsa el control correspondiente. El navegador puede enviar el audio a su proveedor de reconocimiento; el tratamiento depende del navegador y del sistema operativo.



**Audio manifest integrity note (14 Dec 2026):** The latest `docs/WORK_STATE.md` records an unresolved discrepancy between the curricular text export and the runtime audio manifest for the retained languages. The exact affected entries and current count have not been re-audited. Audio playback availability should not be interpreted as proof that manifest coverage is complete.

## Dirección arquitectónica aprobada\n\nEl 25 de diciembre de 2026 se aprobó retirar el requisito de estudio completamente offline. La implementación se realizará por fases: primero inventariar Service Worker, cachés y persistencia; después simplificar la carga online sin perder progreso. IndexedDB v1 y las copias JSON v3 deben preservarse durante la transición. Esta decisión no significa que el cambio ya esté desplegado.\n\nConsulta [la arquitectura objetivo](docs/ARCHITECTURE.md) y el [plan de migración](MIGRATION.md).\n\n## Desarrollo y pruebas

La aplicación publicada es estática. El repositorio contiene pruebas automatizadas, herramientas de auditoría curricular y flujos de GitHub Actions.

**Requisitos para las pruebas locales:**

- Node.js 22
- npm
- Chromium instalado mediante Playwright para pruebas de navegador

Instala las dependencias y Chromium:

```sh
npm install
npx playwright install chromium
```

Ejecuta la suite de calidad curricular:

```sh
npm run quality:tests
```

Ejecuta TypeScript:

```sh
npm run typecheck
```

Ejecuta una prueba concreta:

```sh
node --test tests/regression.test.cjs
```

Un resultado verde significa que pasaron las comprobaciones implementadas en esa ejecución. No certifica por sí solo la calidad lingüística ni el cumplimiento del MCER.

Para probar la PWA localmente, sirve los archivos mediante un servidor HTTP local desde la raíz del repositorio. No abras `index.html` directamente como archivo si quieres comprobar el service worker y el comportamiento offline.

## Estructura principal

- `index.html`: interfaz y lógica principal.
- `language-manager.js`: catálogo de idiomas y disponibilidad.
- `languages/<idioma>/curriculum/`: currículos por idioma y nivel.
- `service-worker.js`: caché y recursos offline.
- `manifest.json`: metadatos de la PWA.
- `styles.css`: estilos.
- `audio-engine.js`, `pronunciation-engine.js`: reproducción y reconocimiento de voz.
- `audio/`: índices, manifiestos y bibliotecas de audio.
- `tests/`: pruebas automatizadas.
- `scripts/`, `autonomous/` y `docs/`: herramientas de mantenimiento, auditoría y documentación del proyecto.

Antes de cambiar código, datos curriculares o herramientas de calidad, revisa las reglas y el estado de trabajo del repositorio. Preserva la compatibilidad de IndexedDB v1 y de las copias de seguridad JSON v3.

## Licencia

El código de este repositorio se distribuye bajo **MIT License**; consulta el archivo [LICENSE](LICENSE). Esta licencia del repositorio no concede automáticamente derechos sobre datasets, diccionarios, voces, modelos, grabaciones o materiales de terceros incluidos o referenciados. Cada recurso conserva sus propias condiciones y atribuciones; compruébalas antes de reutilizarlo o redistribuirlo.
