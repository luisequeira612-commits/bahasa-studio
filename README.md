# Guardi — learn languages from Spanish

**Guardi** is a progressive web app (PWA) for Spanish speakers who want to learn other languages. It offers structured courses, vocabulary practice, progress tracking, and offline study after the required resources have been downloaded.

- **[Open Guardi](https://luisequeira612-commits.github.io/bahasa-studio/)**
- **[Source code](https://github.com/luisequeira612-commits/bahasa-studio)**

The app is designed to run as a static website: no account, personal backend, or subscription is required. Learning progress is stored locally on the device, so it does not automatically sync between browsers or devices. The detailed documentation below is currently maintained in Spanish because Guardi is built for Spanish-speaking learners.

---

# Guardi — aprende idiomas

**Guardi** (antes *Bahasa Studio*) es una aplicación web progresiva (PWA) para aprender idiomas desde el español. La aplicación está pensada para funcionar como sitio estático: no necesita cuentas, backend, servidor propio ni suscripción para estudiar.

**Abrir Guardi:** https://luisequeira612-commits.github.io/bahasa-studio/

## Idiomas y disponibilidad

Guardi tiene una arquitectura multilingüe, pero un idioma registrado en el sistema no se considera automáticamente un curso publicado. La disponibilidad depende del catálogo del runtime y de que el contenido haya superado las comprobaciones necesarias.

| Idioma | Estado |
|---|---|
| Portugués brasileño (pt-BR) | Disponible: A1, A2, B1 y B2 |
| Inglés estadounidense (en-US) | Disponible: A1, A2, B1 y B2; audio pregenerado incluido |
| Francés (fr) | Disponible: A1, A2, B1 y B2; audio pregenerado incluido |
| Italiano (it) | Disponible: A1, A2, B1 y B2; audio pregenerado incluido |
| Alemán (de) | Siguiente curso en planificación; no habilitado; diseño pendiente del usuario |
| Neerlandés, ruso, japonés, coreano y chino mandarín simplificado | Planificados; no habilitados |

La lista anterior describe el estado publicado, no una promesa de fecha para los cursos planificados. Alemán es el siguiente curso en planificación, pero su diseño curricular aún no ha comenzado: primero se definirá con el usuario cómo estructurarlo y cómo aplicar BS-ADS. El indonesio se retiró en diciembre de 2026 por problemas de audio y falta de claridad suficiente sobre los derechos de la voz utilizada. El chino mandarín simplificado queda como reemplazo planificado; no está habilitado todavía. El griego moderno queda como posible idioma adicional si hay capacidad después de los diez objetivos.

No selecciones un idioma como disponible solo porque exista su carpeta, configuración o contenido parcial.

## Qué ofrece la aplicación

- Interfaz, navegación e instrucciones en español.
- Cursos por niveles y unidades, con vocabulario, lecciones y ejercicios.
- Práctica y repaso de vocabulario, con progreso guardado en el dispositivo.
- Diccionario del vocabulario incluido en los cursos.
- Audio pregenerado incluido para inglés estadounidense, portugués brasileño, italiano y francés. Italiano y francés se publicaron con audio empaquetado en la integración del 4 dic 2026.
- Instalación como PWA y caché para estudiar sin conexión después de descargar los recursos.
- Exportación e importación del progreso mediante copias JSON versión 3.

El audio sintético no equivale a una grabación de hablante nativo ni certifica pronunciación. La disponibilidad de clips depende del idioma y del material generado.

## Instalar y empezar

1. Abre [Guardi](https://luisequeira612-commits.github.io/bahasa-studio/) en un navegador compatible.
2. Realiza la primera carga con conexión para descargar la aplicación y los recursos disponibles.
3. En Android/Chrome, abre el menú del navegador y selecciona **Instalar aplicación** o **Añadir a pantalla de inicio**, si aparece.
4. Abre Guardi desde el icono y elige uno de los cursos disponibles.

La instalación y algunas funciones PWA dependen del navegador. El uso offline requiere que la aplicación y los recursos necesarios se hayan descargado previamente. Algunos clips pueden necesitar conexión durante su primera descarga.

## Progreso, privacidad y copias de seguridad

- El progreso se guarda localmente en IndexedDB, en el dispositivo y navegador que utilizas.
- No hay cuentas ni sincronización automática entre dispositivos.
- Estudiar no requiere claves API ni suscripciones.
- Exporta periódicamente desde **Perfil → Exportar JSON** y conserva la copia fuera del dispositivo.
- La importación admite el formato de progreso JSON v3.

Borrar los datos del sitio, cambiar de navegador o perder el dispositivo puede eliminar el progreso local si no tienes una copia externa.

La práctica de reconocimiento de voz solo se activa cuando el usuario pulsa el control correspondiente. El navegador puede enviar el audio a su proveedor de reconocimiento; el tratamiento depende del navegador y del sistema operativo.



**Audio manifest integrity note (14 Dec 2026):** The latest `docs/WORK_STATE.md` records an unresolved discrepancy between the curricular text export and the runtime audio manifest for the retained languages. The exact affected entries and current count have not been re-audited. Audio playback availability should not be interpreted as proof that manifest coverage is complete.

## Desarrollo y pruebas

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
