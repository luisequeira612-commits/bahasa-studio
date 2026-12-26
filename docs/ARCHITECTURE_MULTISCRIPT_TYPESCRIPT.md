# Guardi: arquitectura de lenguajes y soporte multiescritura

Estado: decisión aprobada el 26 de diciembre de 2026.

## Objetivo

Preparar Guardi para ampliar el catálogo de idiomas, incluidos idiomas que usan alfabetos y sistemas de escritura distintos, sin multiplicar innecesariamente los lenguajes de programación ni asumir que todos los textos funcionan como el español o el inglés.

## Lenguajes de implementación

| Lenguaje | Responsabilidad | Política |
| --- | --- | --- |
| TypeScript | Aplicación web/PWA, interfaz, lógica de cursos y dominio compartido | Lenguaje principal del producto web. Migrar los módulos propios de ejecución desde JavaScript real a archivos `.ts`. |
| Kotlin | Integración Android nativa, permisos, ciclo de vida, servicios y puente con TTS del sistema | Incorporar cuando se prepare la capa Android. |
| Python | Herramientas internas de autoría, preparación, análisis y validación de contenido | Solo tooling; no forma parte del runtime de la app. |
| Rust | Componentes computacionalmente intensivos o sensibles a seguridad/memoria | Evaluar únicamente si benchmarks identifican un cuello de botella y una interfaz estable justifica el coste. |
| Swift | Aplicación nativa iOS | Descartado; no forma parte de la hoja de ruta aprobada. |

No se incorporarán Go, Java u otros lenguajes al runtime sin una necesidad concreta demostrada.

## Reglas para texto y sistemas de escritura

1. **Unicode de extremo a extremo.** Mantener UTF-8 en archivos, contenido, almacenamiento, exportaciones y comunicación entre capas. No limitar caracteres a ASCII ni asumir que una unidad UTF-16 equivale a un carácter visible.
2. **Normalización sin pérdida.** Definir dónde se usa normalización Unicode (por ejemplo NFC para comparar formas canónicamente equivalentes). No eliminar diacríticos ni aplicar transliteración como transformación destructiva del texto original.
3. **Grafemas y segmentación.** Usar APIs conscientes del idioma y del texto, como `Intl.Segmenter` cuando esté disponible, para límites de palabras, frases y grafemas. No implementar reglas universales basadas en `split("")`, longitud de cadenas o índices de una letra por posición.
4. **Direccionalidad.** Soportar idiomas RTL y texto bidireccional mezclado. Preferir propiedades CSS lógicas (`margin-inline`, `padding-inline`, `text-align: start`) y aislamiento de fragmentos de texto dinámicos con mecanismos como `<bdi>` cuando corresponda.
5. **Escrituras complejas.** No asumir que cada carácter se dibuja de forma independiente. La representación, combinación de marcas, ligaduras y conformación de escritura deben quedar a cargo de motores de texto compatibles del navegador/sistema operativo.
6. **Fuentes.** Definir fallback por cobertura de glifos y probar que los textos no terminen en cuadros vacíos. No forzar una única tipografía para todas las escrituras.
7. **Búsqueda y ordenación.** Separar el texto original de las claves de búsqueda. Aplicar reglas específicas de idioma/locale; no ordenar ni comparar todos los idiomas con reglas españolas.
8. **Pronunciación y audio.** Mantener separados el contenido escrito, la transliteración auxiliar (si existe), la representación fonética y el proveedor/motor TTS. La transliteración nunca sustituye al texto original.
9. **Metadatos explícitos.** Cada idioma debe poder declarar locale, escritura/script cuando sea relevante, dirección de escritura, sistema de segmentación y necesidades de fuentes/entrada, sin inferir todo únicamente del código del idioma.
10. **Datos curriculares.** Los cursos deben conservar sus cadenas Unicode exactamente. Las herramientas de validación pueden advertir sobre normalización inconsistente, caracteres invisibles o mezcla sospechosa de escrituras, pero no corregir silenciosamente el contenido.

## Matriz de pruebas multiescritura

La validación debe crecer por familias de comportamiento, no limitarse a un único idioma de muestra:

- Latín con diacríticos y caracteres combinados.
- Cirílico.
- Griego.
- Árabe y hebreo, incluida mezcla RTL/LTR con números, puntuación y fragmentos latinos.
- Devanagari y otras escrituras índicas, con marcas combinantes y secuencias consonánticas.
- Japonés (hiragana, katakana y kanji).
- Chino (caracteres CJK y segmentación por idioma).
- Coreano (hangul).
- Escrituras adicionales según se incorporen cursos.

Cada familia debe probar al menos: renderizado, copia/pegado, entrada, normalización, búsqueda, segmentación, persistencia local, exportación/importación, accesibilidad y visualización móvil. El soporte se declara por capacidad comprobada, no solo porque UTF-8 acepte los caracteres.

## Migración real a TypeScript y publicación PWA

La migración debe ser gradual y mantener la aplicación operativa en GitHub Pages:

1. Auditar todos los puntos de entrada, dependencias globales, orden de carga, rutas relativas, Service Worker, manifiesto y pruebas que cargan módulos directamente.
2. Diseñar una compilación reproducible que convierta fuentes TypeScript a JavaScript ejecutable para navegador. El navegador no ejecuta archivos `.ts` directamente.
3. Mantener inicialmente los nombres/rutas de los artefactos JavaScript requeridos por el HTML, las pruebas y el Service Worker, mientras las fuentes TypeScript viven en una ubicación separada.
4. Marcar los artefactos compilados como generados para GitHub Linguist, sin ocultar las fuentes TypeScript ni los tests relevantes.
5. Añadir una comprobación CI que falle si los artefactos publicados no corresponden a las fuentes.
6. Migrar módulos por grupos pequeños, respetando dependencias y orden de carga. No renombrar todos los archivos en un único cambio.
7. Confirmar que GitHub Pages publica los artefactos compilados, que el ámbito/ruta del Service Worker sigue correcto y que las pruebas de regresión siguen pasando.
8. Verificar el desglose de lenguajes de GitHub después de la migración; no asumir que el cambio de extensiones por sí solo garantiza las estadísticas deseadas.

Los datos curriculares y recursos lingüísticos no se convertirán artificialmente en TypeScript. Se conservarán en formatos adecuados a su función.

## Orden de ejecución

- Primero: estabilizar la compilación, publicación y verificación de artefactos.
- Después: migrar módulos web TypeScript por grupos independientes.
- En paralelo cuando no haya conflictos: preparar contratos de Unicode, dirección de escritura y metadatos de escritura, junto con pruebas multiescritura.
- Más adelante: evaluar Capacitor/capa Android y Kotlin.
- Solo con evidencia: Rust para componentes concretos.
- No se desarrollará una capa iOS ni Swift bajo la decisión actual.

## Criterios de aceptación

- Las fuentes propias de la app web están en TypeScript real.
- Los artefactos JavaScript publicados son reproducibles y están marcados como generados.
- La PWA, GitHub Pages y Service Worker conservan sus rutas y comportamiento.
- Las pruebas cubren escrituras RTL, complejas y CJK además de latín.
- No se pierde ni se altera silenciosamente texto curricular.
- Las verificaciones CI pasan en el HEAD exacto que se fusiona.
- Las decisiones de añadir Rust u otra tecnología se basan en mediciones y requisitos verificables.
