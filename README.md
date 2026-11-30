# Guardi — aprende idiomas

**Guardi** (antes *Bahasa Studio*) es una aplicación web progresiva (PWA) para aprender idiomas desde el español. La aplicación está pensada para funcionar como sitio estático: no necesita cuentas, backend, servidor propio ni suscripción para estudiar.

**Abrir Guardi:** https://luisequeira612-commits.github.io/bahasa-studio/

## Idiomas y disponibilidad

Guardi tiene una arquitectura multilingüe, pero un idioma registrado en el sistema no se considera automáticamente un curso publicado. La disponibilidad depende del catálogo del runtime y de que el contenido haya superado las comprobaciones necesarias.

| Idioma | Estado |
|---|---|
| Portugués brasileño (pt-BR) | Disponible: A1, A2, B1 y B2 |
| Indonesio (id) | Disponible: A1, A2, B1 y B2 |
| Inglés estadounidense (en-US) | Disponible: A1, A2, B1 y B2 (sin audio) |
| Francés | En desarrollo; el currículo B1 sigue en borrador y el idioma no está habilitado |
| Italiano | En preparación; no habilitado como curso publicado |
| Alemán, neerlandés, ruso, coreano y japonés | Planificados/en preparación; no habilitados |

La lista anterior describe el estado del proyecto, no una promesa de fecha de publicación. No selecciones un idioma como disponible solo porque exista su carpeta, configuración o contenido parcial.

## Qué ofrece la aplicación

- Interfaz, navegación e instrucciones en español.
- Cursos por niveles y unidades, con vocabulario, lecciones y ejercicios.
- Práctica y repaso de vocabulario, con progreso guardado en el dispositivo.
- Diccionario del vocabulario incluido en los cursos.
- Audio sintético pregenerado para indonesio y portugués brasileño; inglés estadounidense se ofrece sin audio.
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

## BS-ADS: herramientas de preparación curricular

El repositorio incluye **BS-ADS (Bahasa Studio Autonomous Development System)**, un conjunto de herramientas de desarrollo separado de la aplicación Guardi. Su objetivo es ayudar a ChatGPT y a otros agentes que trabajan con GitHub a preparar nuevos cursos de forma más repetible, con menos errores estructurales y con trazabilidad.

El flujo integrado puede ayudar a:

- convertir investigación y fuentes en briefs de unidades;
- preparar prompts de autoría y revisión por unidad o por lotes;
- ensamblar propuestas y revisiones usando identificadores de unidad y hashes;
- ejecutar comprobaciones editoriales y validadores deterministas;
- preparar un paquete de entrega para integración humana.

**Límites actuales:** BS-ADS no es todavía un sistema completamente autónomo. No certifica la naturalidad de un idioma, la exactitud de las traducciones, el nivel MCER/BIPA ni los derechos de uso de cada fuente. Las pruebas automáticas comprueban reglas explícitas y estructura, no sustituyen la revisión lingüística competente. Los estados como `not_checked` y `not_certified` deben conservarse cuando no exista evidencia suficiente.

El flujo actual mantiene la integración curricular bajo revisión humana: no debe escribir directamente en los cursos publicados, crear commits o pull requests, fusionar cambios ni publicar cursos por sí solo. Las funciones de proveedores externos/red no se consideran habilitadas por defecto. Una propuesta que supere los validadores sigue siendo una candidata, no una certificación.

Consulta `AGENTS.md`, `SKILL.md`, `MEMORY.md`, `PROJECT_RULES.md` y `docs/WORK_STATE.md` para conocer las reglas de trabajo, el estado detallado y las limitaciones vigentes. Esos documentos operativos pueden cambiar con más frecuencia que este resumen.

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
- `scripts/`, `autonomous/` y `docs/`: auditorías, validadores, herramientas BS-ADS y documentación.

Antes de cambiar código, datos curriculares o herramientas de calidad, revisa las reglas y el estado de trabajo del repositorio. Preserva la compatibilidad de IndexedDB v1 y de las copias de seguridad JSON v3.

## Licencia

El código de este repositorio se distribuye bajo **MIT License**; consulta el archivo [LICENSE](LICENSE). Esta licencia del repositorio no concede automáticamente derechos sobre datasets, diccionarios, voces, modelos, grabaciones o materiales de terceros incluidos o referenciados. Cada recurso conserva sus propias condiciones y atribuciones; compruébalas antes de reutilizarlo o redistribuirlo.
