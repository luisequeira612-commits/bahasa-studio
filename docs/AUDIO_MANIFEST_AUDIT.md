# Auditoría del manifiesto de audio para Guardi online-first

**Fecha:** 25 de diciembre de 2026  
**Base:** `main`, después de PR #1338.  
**Alcance:** lectura estática de `audio-engine.js`, `service-worker.js` y manifiestos publicados. No modifica audio, runtime ni datos curriculares.

## Hallazgo principal

`audio-engine.js` ejecuta `loadAudioManifest()` durante `init()`. Esa función solicita siempre `./audio/manifest-multilingual.json`, aunque el usuario solo estudie un idioma. El archivo tiene aproximadamente 3,55 millones de caracteres y contiene el índice de varios idiomas.

El motor convierte todas las entradas en un `Map` indexado por idioma y hash del texto. Para reproducir una frase solo consulta el idioma activo y el hash calculado por `hashText()`. Por tanto, la carga inicial de todos los textos y rutas de audio no es necesaria para resolver una frase del idioma actual.

## Comparación de manifiestos por idioma

Los manifiestos `audio/<idioma>/manifest.json` existen, pero no son una optimización automática: son arrays con texto, ruta, idioma, fuentes curriculares y, en algunos casos, firma de voz. Su tamaño inspeccionado fue:

| Idioma | Entradas | Caracteres aproximados |
|---|---:|---:|
| Inglés (en) | 7.175 | 4.016.914 |
| Portugués brasileño (pt-BR) | 2.610 | 868.889 |
| Francés (fr) | 3.595 | 2.162.174 |
| Italiano (it) | 3.195 | 2.019.180 |
| Alemán (de) | 1.028 | 710.293 |

No se deben sustituir las descargas por idioma por esos arrays completos sin rediseñar su formato: el manifiesto inglés por sí solo es mayor que el manifiesto multilingüe actual. Los manifiestos por idioma son útiles como fuente de generación y auditoría, no necesariamente como payload de runtime.

## Diseño recomendado para la siguiente subfase

1. Mantener los manifiestos curriculares completos como fuente de verdad y conservar sus atribuciones y firmas de voz.
2. Generar un índice de runtime compacto por idioma, usando el identificador/hash ya existente para localizar la ruta del clip. El runtime no necesita descargar el texto de cada entrada para resolver `hashText(text)`.
3. Cargar únicamente el índice del idioma activo y hacerlo bajo demanda, con una promesa compartida para evitar solicitudes duplicadas al cambiar de pantalla o reproducir varias frases.
4. Mantener reproducción directa/fallback TTS cuando el índice no esté disponible; un fallo de índice no debe bloquear la lección ni alterar progreso.
5. Retirar el manifiesto multilingüe del precache solo cuando el nuevo índice esté integrado y cubierto por pruebas.
6. Medir tamaños generados y solicitudes de red en CI; no afirmar mejoras de transferencia sin mediciones reales.

## Límites de esta auditoría

- No se eliminó ningún clip, manifiesto, metadato, atribución ni voz.
- No se cambió la política de caché de audio ni la migración de cachés existentes.
- No se modificó IndexedDB v1, progreso, preferencias ni backup JSON v3.
- No se ejecutaron pruebas ni mediciones de red/dispositivo en esta auditoría.
- La precarga del shell y el manifiesto multilingüe siguen pendientes de modificación.

## Criterio de aceptación

El primer arranque no debe descargar el índice de audio de idiomas que no se están estudiando. La reproducción de frases del idioma activo debe resolver el clip correcto; los fallos de red deben permitir el fallback sin corromper progreso. Los manifiestos fuente y sus atribuciones deben permanecer íntegros.
