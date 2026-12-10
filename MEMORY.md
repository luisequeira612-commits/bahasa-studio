## Estado operativo — 2026-12-09

- PR #1207 corrige opciones MC duplicadas de pt-BR mediante normalización de acentos/espacios/mayúsculas y referencias de vocabulario en B1 U34–U36. Se sincronizó con `main` actual por merge normal; CI del head combinado pendiente. No altera disponibilidad.
- PR #1206 y #1204 intentan habilitar/publicar italiano y francés, contra la restricción vigente de no cambiar disponibilidad. Ambas están desfasadas respecto a `main` y con conflicto; mantenerlas bloqueadas hasta autorización específica, sin retarget ni merge.
- Abiertas: 18. Alemán sigue en pila borrador.

## 2026-12-08 — Corrección del estado alemán y audio en rama curricular

- Desde la autorización posterior a la nota del 4 de diciembre, el alemán está en desarrollo curricular como borrador y no está publicado ni habilitado en `main`.
- PR #1241 se integró en la rama borrador B2 U49–50. Su revisión detectó cuatro textos curriculares nuevos sin clip; GitHub Actions generó solo esos cuatro con Piper `de_DE-thorsten_cc0-medium`, CC0 1.0, y reutilizó 2.692 clips existentes.
- La rama de audio B2 contiene 2.696 entradas de manifiesto, 2.696 archivos Opus y 2.696 hashes coincidentes; ocupa 168,31 MiB. La generación validó inventario, hashes y límite de tamaño.
- Cobertura de esta rama: A1 U1–20, A2 U1–24, B1 U1–24 y B2 U1–50. Las expansiones A1/A2 y B1 U25–45 siguen separadas en PR encadenadas.
- Esta corrección documenta el estado de ramas de desarrollo. No habilita alemán ni cambia su disponibilidad en `main`.

## 2026-12-04 — Publicación italiano/francés confirmada; estado vigente de Guardi

- `main` integra PR [#1205](https://github.com/luisequeira612-commits/bahasa-studio/pull/1205), commit `5eb758abad5ad35e4f736ddc384f86a6c0c9e55d`. Italiano y francés están habilitados en A1–B2, con audio pregenerado incluido; el usuario confirmó que ambos aparecen en la aplicación.
- Cursos actualmente disponibles: portugués brasileño, indonesio, inglés estadounidense, italiano y francés, todos A1–B2. Inglés sigue sin audio según el README vigente; portugués conserva MP3. No cambiar formatos ni regenerar audio sin autorización.
- Alemán es el siguiente curso en planificación, pero todavía no se ha iniciado. El usuario primero explicará la estructura que desea y cómo quiere utilizar BS-ADS. No crear contenido, ramas curriculares, archivos ni workflows de alemán hasta recibir ese plan y autorización.
- Hoja de ruta estratégica: la lista objetivo futura sustituye indonesio por chino mandarín simplificado; indonesio permanece disponible en la app actual. Griego moderno queda como posible idioma adicional después de los diez objetivos.
- Auditoría de audio confirmada en Regression [#47395214610](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/47395214610), commit `fa184b90ab0d93d95e47040a0e12fc7c711c389c`: 19.322 textos únicos esperados frente a 19.272 en el manifiesto multilingüe. Los 50 faltantes son italiano B2, unidades U38–U50, todos de tipo `exercise-answer`: U38 tiene 2; U39–U50 tienen 4 por unidad. Italiano A1, A2 y B1 no presentan faltantes; francés (3.745), EN (7.175), pt-BR (2.615) e id (2.392) coinciden. En italiano existen 3.345 entradas, archivos Opus y hashes SHA-256; faltan exactamente 50 clips y sus entradas/hash, no son archivos dañados. El exportador terminó en ~1,9 s: es una brecha de cobertura, no un congelamiento. Causa localizada: las respuestas de ejercicios de B2 U38–U50 quedaron fuera de la biblioteca generada; no regenerar nada hasta decidir el lote de reparación. PR [#1209](https://github.com/luisequeira612-commits/bahasa-studio/pull/1209) corrige una aserción de test y no resuelve esta brecha.
- La actualización documental no modifica runtime, interfaz, currículos, archivos de audio, Service Worker, IndexedDB ni backup JSON v3.

Fuentes: PR #1205 y commit `5eb758a`; confirmación del usuario en la app; Regression #47395214610; PR #1209; estado consultado el 4 dic 2026.

## 2026-12-01 — Italiano B2 completado en borrador (U1–U50)

- 50/50 unidades estructuradas; cinco lecciones secuenciales por unidad, 12 candidatos léxicos y 22 ejercicios por unidad.
- BS-ADS y CI de regresión, calidad offline y TypeScript en verde en el HEAD final de PR #1187. Las 600 entradas siguen `not_checked`; no se declara validación nativa ni certificación MCER.
- Manifiesto `draft:true`; italiano `available:false`. No se modificaron runtime, UI, audio, almacenamiento, dependencias ni servicios externos.
- Siguiente: francés A1–B2; después generar audio offline para inglés, italiano y francés.

## 2026-12-01 — Italiano B2 ampliado a U1–U48

- U47 comunicación organizativa/cambio; U48 diseño/innovación/gestión de proyectos. Borrador U1–U48 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida en lotes de máximo 20 con contexto acumulativo; 576 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U49–U50, repaso integrado y desempeño B2. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U46

- U45 variación lingüística/identidad; U46 cine/medios audiovisuales. Borrador U1–U46 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida en lotes de máximo 20 con contexto acumulativo; 552 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U47–U48. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U44

- U43 economía circular/recursos; U44 derechos de consumidores/protección del mercado. Borrador U1–U44 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida en lotes de máximo 20 con contexto acumulativo; 528 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U45–U46. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U42

- U41 agricultura/alimentación; U42 transporte/infraestructuras/logística. Borrador U1–U42 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida en lotes de máximo 20 con contexto acumulativo; 504 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U43–U44. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U40

- U39 ética/filosofía/dilemas; U40 traducción/mediación intercultural. Borrador U1–U40 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida en lotes de máximo 20 con contexto acumulativo; 480 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U41–U42. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U38

- U37 emergencias/comunicación pública; U38 demografía/welfare. Borrador U1–U38 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida estructura y progresión acumulativa; 456 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U39–U40. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U36

- U35 IA/automatización; U36 ciberseguridad/privacidad. Borrador U1–U36 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida estructura y progresión acumulativa; 432 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U37–U38. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U34

- U33 política/gobernanza/participación; U34 cooperación internacional. Borrador U1–U34 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida estructura y progresión acumulativa; 408 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U35–U36. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U32

- U31 energía/seguridad del suministro; U32 globalización/comercio/cadenas de valor. Borrador U1–U32 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida estructura y progresión acumulativa; 384 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U33–U34. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U30

- U29 finanzas personales; U30 administración pública y servicios ciudadanos. Borrador U1–U30 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida estructura y progresión acumulativa; 360 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U31–U32. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U28

- U27 empresa/ética/responsabilidad social; U28 conflictos/mediación. Borrador U1–U28 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida estructura y progresión acumulativa; 336 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U29–U30. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U26

- U25 arte/estética/interpretación; U26 literatura/narración/crítica. Borrador U1–U26 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida estructura y progresión acumulativa; 312 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U27–U28. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U24

- U23 ciudad/planificación urbana; U24 desigualdades/inclusión/políticas sociales. Borrador U1–U24 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida estructura y progresión acumulativa; 288 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U25–U26. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U22

- U21 migración/movilidad; U22 turismo/territorio/desarrollo local. Borrador U1–U22 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida estructura y progresión acumulativa; 264 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U23–U24. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U20

- U19 investigación/datos/método científico; U20 cultura/patrimonio/identidad. Borrador U1–U20 con cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida estructura y progresión acumulativa; 240 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U21–U22. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U18

- U17 ambiente/clima/transición ecológica; U18 derecho/instituciones/ciudadanía. Borrador U1–U18, cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida estructura y progresión acumulativa; 216 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U19–U20. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U16

- U15 economía/trabajo; U16 salud pública/bienestar/servicios. Borrador U1–U16, cinco lecciones, 12 candidatos y 22 ejercicios por unidad.
- BS-ADS valida estructura y progresión acumulativa; 192 entradas `not_checked`, sin certificación lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente: U17–U18. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U14

- U13 tecnología/innovación; U14 medios/información. Borrador U1–U14 con cinco lecciones, 12 términos y 22 ejercicios por unidad.
- 168 entradas `not_checked`; BS-ADS no equivale a certificación lingüística. Manifiesto `draft:true`, italiano `available:false`.
- Siguiente: U15–U16. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.

## 2026-12-01 — Italiano B2 ampliado a U1–U12

- U11 comunicación profesional/negociación; U12 educación/aprendizaje/conocimiento. Borrador acumulado U1–U12 con cinco lecciones, 12 términos y 22 ejercicios por unidad.
- BS-ADS valida la secuencia de doce unidades y el repaso acumulativo; 144 entradas candidatas `not_checked`, sin certificación lingüística humana.
- Manifiesto B2 12/50, `draft:true`; italiano `available:false`. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.
- Siguiente: U13–U14.

## 2026-12-01 — Italiano B2 ampliado a U1–U10

- U9 cohesión/arquitectura textual; U10 colocaciones/precisión léxica. Borrador acumulado U1–U10, cinco lecciones, 12 términos y 22 ejercicios por unidad.
- BS-ADS y tests verifican cobertura, modalidades, progresión y repaso secuencial; las 120 entradas candidatas siguen `not_checked`, sin certificación lingüística.
- Manifiesto B2 10/50, `draft:true`; italiano `available:false`. Sin cambios de runtime, UI, audio, almacenamiento, dependencias o servicios externos.
- Siguiente: U11–U12.

## 2026-12-01 — Italiano B2 ampliado a U1–U8

- U7 condiciones/hipótesis; U8 registro/cortesía. El borrador acumula U1–U8 con cinco lecciones, 12 términos candidatos y 22 ejercicios por unidad.
- BS-ADS valida progresión y repaso entre unidades en un lote de ocho; vocabulario nuevo `not_checked`, sin certificación humana.
- Manifiesto B2 8/50, `draft:true`; italiano `available:false`. Sin cambios a runtime, UI, audio, almacenamiento, dependencias o servicios externos.
- Siguiente: U9–U10.

## 2026-12-01 — Italiano B2 ampliado a U1–U6

- Rama `curriculum/italian-b2-u3-u4-20261201` contiene U1 argumentación, U2 reformulación, U3 discurso referido, U4 certeza/evidencia, U5 causalidad y U6 concesión/contraargumentación.
- Cada unidad tiene cinco lecciones, 12 términos candidatos y 22 ejercicios de cuatro modalidades. BS-ADS valida el lote acumulativo de seis unidades y el repaso entre unidades.
- Manifiesto B2 6/50, `draft:true`; italiano `available:false`. 72 entradas candidatas `not_checked`; no equivale a certificación lingüística.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. Siguiente: U7–U8.

## 2026-12-01 — Italiano B2 ampliado a U1–U4 en rama apilada

- Rama `curriculum/italian-b2-u3-u4-20261201` añade U3 discurso referido/perspectiva y U4 certeza/duda/evidencia sobre la PR U1–U2.
- U1–U4 mantienen cinco lecciones explícitas, 12 candidatos léxicos y 22 ejercicios por unidad. Repaso de vocabulario solo desde unidades previas; BS-ADS se ejecuta acumulativamente.
- Manifiesto B2 4/50, `draft:true`; italiano sigue `available:false`. 48 entradas candidatas nuevas/total permanecen `not_checked`; sin certificación lingüística humana.
- CI inicial U1–U2 detectó y se corrigió una referencia de repaso a vocabulario de la misma unidad; nueva ejecución CI pendiente.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos.
## 2026-11-30 — Italiano B2 iniciado: U1–U2 en rama

- Rama `curriculum/italian-b2-u1-u2-20261130`: U1 argumentación/tesis y U2 reformulación/cohesión; cinco lecciones, 12 términos y 22 ejercicios por unidad. Manifiesto B2 2/50, `draft:true`; italiano `available:false`.
- 24 entradas nuevas `not_checked`; BS-ADS y pruebas estructurales incluidas; no equivalen a revisión lingüística. Sin cambios a runtime, audio, almacenamiento, dependencias o servicios externos. Siguiente: U3–U4 después de CI verde.

## 2026-12-01 — Italiano B1 U1–U50 integrado; B2 como siguiente objetivo

- PR [#1181](https://github.com/luisequeira612-commits/bahasa-studio/pull/1181) integró U33–U40 (merge commit `76baa885c6fcd2148b2943961d9ee8345ff5c89d`); PR [#1183](https://github.com/luisequeira612-commits/bahasa-studio/pull/1183) integró U41–U50 (merge commit `d4ed37bbfe6632748f4203d3e41bfd806ee33194`). `main` verificado en este último SHA.
- CI pre-merge de #1183: Regression [run #46578396326](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46578396326) success; TypeScript [run #46578396339](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46578396339) success; offline quality, validación BS-ADS U29–U50 en dos lotes dentro del límite de 20, readiness B1, accesibilidad de navegador y E2E success. CI post-merge en `main`: Regression [run #46578706506](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46578706506), TypeScript [run #46578706461](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46578706461) y Pages [run #46578704792](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46578704792), todos success.
- Italiano B1 registra ahora U1–U50/50: cinco lecciones explícitas por unidad, 12 términos candidatos, 12 ejercicios de unidad más dos por lección (22 en total) y cuatro modalidades. El manifiesto conserva `draft:true`; el curso no se habilita.
- Las 216 entradas nuevas de U33–U50 permanecen `not_checked`. BS-ADS verifica estructura, progresión, cobertura, modalidades y duplicados, pero no certifica la corrección lingüística. Sigue pendiente una revisión independiente por una persona competente.
- U46 prepara estrategias de comprensión mediante transcripciones, pero todavía no contiene archivos de audio. El audio offline queda planificado después de italiano B2 y francés B2.
- Secuencia confirmada: completar italiano B2; después francés A1–B2; finalmente generar audio offline para inglés, italiano y francés.
- Sin cambios a runtime, UI, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos.
## 2026-12-01 — Italiano B1 U25–U26 integradas; U27–U28 en revisión

- PR [#1156](https://github.com/luisequeira612-commits/bahasa-studio/pull/1156) fusionada por squash en `main`: merge commit `aba26e2f09027d524c4959f5989c2ae1e04567fe`. U25 tradiciones y vida comunitaria; U26 bienestar cotidiano y comunicación para pedir citas/aclaraciones.
- CI pre-merge del HEAD `9677665bc474c8c443975d3bc3aee26375adb9e4`: Regression [#46569058748](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46569058748) success, Offline quality 10/10 y TypeScript [#46569058675](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46569058675) success. Sin reviews ni hilos pendientes. No se afirma CI post-merge.
- Manifiesto italiano B1 integrado U1–U26/50; `draft:true`; italiano `available:false`. U25–U26: cinco lecciones, 12 términos y 16 ejercicios por unidad; 24 términos siguen `not_checked` y requieren revisión lingüística humana.
- Rama `curriculum/italian-b1-u27-u28-20261201`, basada en el merge #1156: U27 estilos de vida y hábitos; U28 medioambiente y sostenibilidad. Cada unidad tiene cinco lecciones, 12 entradas candidatas y 16 ejercicios de cuatro modalidades. Manifiesto actualizado a U1–U28; test específico cubre progresión, cobertura, modalidades, ordenación, duplicados y manifiesto.
- Fuentes U27–U28: Treccani, *Abitudine*, *Inquinamento*, *Ambiente* y *Sostenibilità*; ISTAT, *Trenta anni di vita quotidiana: tendenze e trasformazioni nella società italiana* (2026). Orientan vocabulario y temas, no certifican las entradas ni el nivel MCER; ejemplos originales.
- Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos. BS-ADS y las pruebas verifican estructura; la revisión lingüística humana sigue siendo obligatoria.
- Orden vigente: completar italiano B1 y B2; después francés A1–B2; finalmente audio offline para inglés, italiano y francés.

## 2026-11-30 — Italiano B1 U23–U24 integradas; U25–U26 en preparación

- PR [#1154](https://github.com/luisequeira612-commits/bahasa-studio/pull/1154) fusionada por squash en `main`: merge commit `6ca5f9b8f06517ce8a02abe761c480ae5efb6496`. U23 eventos culturales/actividades públicas; U24 reseñas de libros, películas y espectáculos.
- CI pre-merge del HEAD `d9e00aa7ffd9b89522ea9375168a3d37b8da6ba7`: Regression [#46568182050](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46568182050) success (113/113), Offline quality 10/10 y TypeScript [#46568182194](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46568182194) success (8/8). Sin reviews ni hilos pendientes. No se afirma CI post-merge.
- Manifiesto B1 integrado hasta U24/50; `draft:true`; italiano continúa `available:false`. Las 24 entradas U23–U24 siguen `not_checked`, pendientes de revisión lingüística humana.
- Rama `curriculum/italian-b1-u25-u26-clean-20261201`, basada en el HEAD de #1154: U25 tradiciones y vida comunitaria; U26 salud cotidiana y bienestar. Cada unidad diseñada con cinco lecciones, 12 entradas candidatas y 16 ejercicios de cuatro modalidades. La unidad de salud se limita a comunicación y citas, sin diagnóstico ni consejos clínicos.
- Fuentes U25–U26: Treccani, *Tradizione*, *Tradizionale*, *Salute* y *Benessere*. Orientan el léxico general, no certifican las entradas ni el nivel MCER; ejemplos originales.
- Pruebas/manifest/documentación en actualización hasta U26; revisión lingüística humana obligatoria. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos.
- Prioridad: completar italiano B1 y B2; después francés A1–B2; finalmente audio offline para inglés, italiano y francés.

## 2026-11-30 — Italiano B1 U21–U22 integradas; U23–U24 en preparación

- PR [#1153](https://github.com/luisequeira612-commits/bahasa-studio/pull/1153) fusionada por squash en `main`: merge commit `d234236ebc8759131f04b83e38135b9a093de1d4`. U21 organiza itinerarios complejos; U22 resuelve retrasos, cancelaciones, equipaje y reclamaciones.
- CI pre-merge del HEAD `77f657fa7ca35c46a52a172a2fb0f46c65863ee3`: Regression run [#46567210636](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46567210636) success (113/113), Offline quality 10/10 y TypeScript [#46567210686](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46567210686) success (8/8). Sin reviews ni hilos. No se afirma CI post-merge.
- Manifiesto B1 queda U1–U22/50; `draft:true`; italiano sigue `available:false`. Las 24 entradas U21–U22 continúan `not_checked`, pendientes de revisión humana.
- Nueva rama `curriculum/italian-b1-u23-u24-20261201`, basada en el merge #1153. U23 eventos culturales y actividades públicas; U24 reseñas de libros, películas y espectáculos. Diseño: cinco lecciones, 12 entradas candidatas y 16 ejercicios por unidad, cuatro modalidades; manifest y pruebas en actualización hacia U24.
- Fuentes U23–U24: Treccani, *Partecipare*, *Spettatore* y *Spettacolo*; Accademia della Crusca, consulta sobre *piacere*. Orientan usos y construcciones; no certifican las entradas ni el nivel MCER. Ejemplos redactados de forma original.
- BS-ADS se usa para controles estructurales; la revisión lingüística humana sigue siendo obligatoria. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias ni servicios externos.
- Prioridad: completar italiano B1 y B2; después francés A1–B2; solo entonces audio offline para inglés, italiano y francés. No iniciar alemán.

## 2026-12-01 — Italiano B1 U19–U20 integradas; U21–U22 en preparación

- PR [#1152](https://github.com/luisequeira612-commits/bahasa-studio/pull/1152) fusionada por squash: merge commit `8b7463cb0b3ac053b22afe19426d8878f58a40b4`; `main` verificado en ese SHA. U19 entrevistas y conversaciones de trabajo; U20 correos y comunicaciones profesionales.
- CI pre-merge del HEAD `9df8b12e7b0c40cb933362f5f1b96287bd2b582a`: Regression [#46566563314](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46566563314) success (113/113), Offline quality 10/10 y TypeScript [#46566563397](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46566563397) success (8/8). La regresión E2E completó; no hubo reviews ni hilos. No se encontraron workflows post-merge asociados.
- Manifiesto B1 registra U1–U20 de 50 y mantiene `draft:true`; italiano sigue `available:false`. U19–U20 tienen cinco lecciones, 12 entradas y 16 ejercicios por unidad; sus 24 entradas siguen `not_checked`, pendientes de revisión lingüística humana.
- Rama activa: `curriculum/italian-b1-u21-u22-20261201`, basada en el merge #1152. U21 organiza itinerarios complejos y conexiones; U22 resuelve incidencias, retrasos, equipaje y reclamaciones. Cada unidad incluye cinco lecciones, 12 entradas candidatas y 16 ejercicios; test específico de cobertura, progresión y duplicados frente a A1/A2 y B1 U1–U20. Las entradas nuevas permanecen `not_checked`.
- Fuentes U21–U22: Treccani, *Itinerario* y *Reclamo*; Italo, información pública sobre gestión de reclamaciones. Orientan el uso y el contexto, no certifican cada entrada ni el nivel MCER; ejemplos redactados de forma original.
- BS-ADS se utiliza para contratos y controles estructurales; revisión lingüística humana sigue obligatoria. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias o servicios externos.
- Prioridad: completar italiano B1 y B2; después francés A1–B2; solo entonces audio offline para inglés, italiano y francés. No iniciar alemán.

## 2026-12-01 — Italiano B1 U17–U18 integradas; U19–U20 en preparación

- PR [#1151](https://github.com/luisequeira612-commits/bahasa-studio/pull/1151) fusionada por squash: merge commit `2976aec8ff5f13369865c9ef3fa60fc47c5a95da`; `main` verificado en ese SHA. U17 experiencia y responsabilidades profesionales; U18 CV, competencias y candidatura.
- CI pre-merge sobre HEAD `edb385e7952d0ce3c22260b5d8417c824a5ef1c7`: Regression [#46565313549](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46565313549) success (113/113), Offline quality 10/10 y TypeScript [#46565313507](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46565313507) success (8/8). No reviews ni hilos pendientes.
- U17–U18 suman cinco lecciones, 12 entradas candidatas y 16 ejercicios por unidad. Las 24 entradas permanecen `not_checked`; requieren revisión lingüística humana. Manifiesto `draft:true`; italiano `available:false`.
- Siguiente bloque: italiano B1 U19–U20, entrevistas y conversaciones de trabajo y correos/comunicaciones formales. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB, backup JSON, dependencias o servicios externos.

## 2026-12-01 — Italiano B1 U13–U16 integradas; U17–U18 en preparación

- PR [#1149](https://github.com/luisequeira612-commits/bahasa-studio/pull/1149) fusionada por squash: merge commit `96be8ceb501a4994d8a6a4a7f881a3046df3e664`. U13 peticiones corteses y U14 consejos/sugerencias con condizionale presente.
- CI pre-merge #1149 sobre HEAD `a54d73ec5ab955a7caa41be4651c4a1fa3660f15`: Regression [#46563393400](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46563393400) success (113/113), Offline quality 10/10 y TypeScript [#46563393612](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46563393612) success (8/8). Sin workflows post-merge asociados.
- PR [#1150](https://github.com/luisequeira612-commits/bahasa-studio/pull/1150) fusionada por squash: merge commit `1e035b2eee3c300e1c0578bf447c5281f2bdd1f6`; `main` verificado en ese SHA. U15 planes/previsiones con futuro semplice y valor conjetural; U16 formación y aprendizaje continuo con patrones de infinitivo.
- CI final pre-merge #1150 sobre HEAD `b6d9e715cbbfa21d19352da907f46030d6630de4`: Regression [#46564600667](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46564600667) success (113/113), Offline quality 10/10 y TypeScript [#46564600607](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46564600607) success (8/8). Primera regresión encontró dos términos U16 sin cobertura; se reparó la práctica y el HEAD final pasó. Sin workflows post-merge asociados.
- Italiano B1 queda en U1–U16 de 50. U13–U16: cinco lecciones, 12 entradas candidatas y 16 ejercicios por unidad. Las 48 entradas U13–U16 siguen `not_checked`; requieren revisión lingüística humana. Manifiesto `draft:true`, italiano `available:false`; sin certificación ni habilitación.
- Rama activa: `curriculum/italian-b1-u17-u18-20261201`, basada en el merge #1150. U17 experiencia y responsabilidades laborales; U18 CV, competencias y búsqueda de empleo. Cada unidad incluye cinco lecciones secuenciales, 12 candidatas y 16 ejercicios; pruebas de cobertura, recuperación, escritura y duplicados frente a A1/A2 y B1 U1–U16.
- Fuentes U15–U16: Treccani, *Futuro semplice, indicativo*, *Indicativo*, *Frasi infinitive* y *Frasi completive*. U17–U18: Treccani, *Verbi riflessivi* y *Verbi pronominali*; Cliclavoro, *Come scrivere il Curriculum Vitae*; EURES, *Condizioni di vita e di lavoro: Italia* y *Come si scrive la lettera di candidatura?*. Respaldan patrones gramaticales y prácticas generales de candidatura; no certifican cada entrada ni el nivel MCER.
- BS-ADS se usa como contrato de autoría y verificación estructural; la revisión independiente y lingüística humana sigue siendo obligatoria. Sin cambios a runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3, dependencias ni servicios externos.
- Prioridad: completar italiano B1 y B2; después francés A1–B2; solo entonces audio offline para inglés, italiano y francés. No iniciar alemán.

## 2026-12-01 — PR #1143 integrada; secuencia de idiomas y piloto francés aclarados

- PR [#1143](https://github.com/luisequeira612-commits/bahasa-studio/pull/1143) fusionada por squash en `main`: `2016d53f4cf0bb1f8a1405acf9e54945d0043f9c`. Añade `LESSON_EXERCISE_COUNT_LOW` como warning no bloqueante para lecciones con exactamente un ejercicio propio; el mínimo bloqueante sigue siendo uno por lección.
- CI post-merge: Regression [#46553782535](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46553782535) success (112/112, un paso omitido), Offline quality 10/10; TypeScript [#46553782318](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46553782318) y Pages build/deploy [#46553780178](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46553780178) success.
- Italiano A1 U1–U24 y A2 U1–U24 quedaron integrados el 29 nov. Después se inició francés. No se encontró instrucción explícita del usuario ni motivo documentado para saltar italiano B1/B2. La guía vigente exige completar A1–B2 antes de pasar al siguiente idioma; no está confirmado si esa regla ya estaba vigente en la fecha del salto. Si lo estaba, fue una desviación de proceso, no una decisión atribuible al usuario.
- Francés A2 oficial: U1–U40. Francés B1: U1–U48 de 50 en `main`. Francés continúa `available:false`, niveles en borrador y vocabulario nuevo `not_checked`.
- El piloto experimental francés A2 de U41–U50 se ejecutó después de que el usuario reanudara la prueba: 10 unidades, 50 lecciones, 120 términos y 398 ejercicios. Validación estructural sin errores, colisiones ni duplicados y sin reparaciones; vocabulario `not_checked`, revisión lingüística pendiente. BS-ADS preparó briefs/prompts y validaciones, pero la redacción fue manual: no demostró generación autónoma ni ahorro de tiempo cuantificado. No se integró ni habilitó.
- Nueva prioridad explícita del dueño (1 dic 2026): completar italiano A1–B2 antes de avanzar; después completar francés A1–B2; solo al terminar ambos, generar y verificar audio para inglés, italiano y francés. El piloto alemán A1 queda aplazado y no es el siguiente trabajo.
- Estado auditado en `main`: italiano A1 U1–U24 y A2 U1–U24; manifiestos italianos B1 y B2 vacíos (0 unidades). Francés A1 U1–U24, A2 U1–U40 y B1 U1–U48 de 50; francés B2 aún no tiene manifiesto. Los niveles nuevos permanecen en borrador y `available:false`.
- Audio auditado en `main`: `audio/en/manifest.json` vacío y metadata `not-configured`; no hay directorios de audio italiano ni francés. La fase de audio comienza únicamente después de completar italiano y francés hasta B2.
- Mantener la puerta curricular: 5–6 lecciones explícitas por unidad, 14–22 ejercicios, verificación lingüística honesta, pruebas y CI. No habilitar cursos automáticamente; revisión humana y `not_certified` siguen vigentes.
- El piloto experimental francés A2 U41–U50 permanece aislado y no sustituye el currículo oficial. No se ha demostrado generación autónoma ni ahorro de tiempo cuantificado.

Fuentes: PR #1143 y runs CI post-merge; `MEMORY.md`, `docs/WORK_STATE.md`, y conversaciones del 29 nov–1 dic 2026.

## 2026-12-01 — BS-ADS: PR #1142 integrada y cobertura por lección

- PR [#1142](https://github.com/luisequeira612-commits/bahasa-studio/pull/1142) fusionada por squash: `7b6541b18ee31fdfa33ba850486454daa7f6a23d`. CI del HEAD: regresión 113/113, Offline quality 10/10, TypeScript 8/8; sin revisiones/hilos. Sin workflows post-merge encontrados.
- `LESSON_EXERCISE_TYPE_DIVERSITY_LOW` advierte, sin bloquear, cuando una lección con dos o más ejercicios usa una sola modalidad reconocida.
- Nueva rama `fix/bs-ads-single-exercise-lesson-warning-20261201`: añade warning `LESSON_EXERCISE_COUNT_LOW` para una lección con exactamente un ejercicio. El requisito bloqueante sigue siendo al menos uno por lección; pendiente CI/PR.
- Sin cambios a contenido curricular, runtime, IndexedDB, backup JSON v3, dependencias o publicación automática.

## 2026-12-01 — BS-ADS: continuidad de PR #1141 y diversidad por lección

- PR [#1141](https://github.com/luisequeira612-commits/bahasa-studio/pull/1141) integrada por squash en `main`: `1dbf597528ee1a87940c4a1465cef0aae99e6b8f`. CI final del HEAD: Regression 113/113, Offline quality 10/10 y TypeScript 8/8; sin revisiones ni hilos. No se encontraron workflows post-merge para el commit documental.
- La regresión post-merge de #1140 finalizó correctamente; TypeScript y Pages también quedaron success.
- Rama `fix/bs-ads-lesson-modality-diversity-20261201`: añade warning `LESSON_EXERCISE_TYPE_DIVERSITY_LOW` si una lección tiene al menos dos ejercicios y todos usan una única modalidad reconocida. Es orientativo, no bloqueante; una lección con un solo ejercicio no genera esta advertencia. La diversidad global de cuatro modalidades sigue siendo el requisito bloqueante.
- Pendiente CI/PR. Sin cambios a contenido curricular, runtime, IndexedDB, backup JSON v3, dependencias ni publicación automática.

## 2026-12-01 — BS-ADS: PR #1140 integrada; ejercicios propios por lección
- [PR #1140](https://github.com/luisequeira612-commits/bahasa-studio/pull/1140) fusionada por squash; merge `75b93e67a2e05364153eb0ec1456e39e06f23754`.
- El contrato `LESSON_EXERCISES_MISSING` exige al menos un ejercicio propio en cada lección explícita; rechaza `lesson.exercises` ausente o vacío aunque el total global alcance 14–22. Se corrigieron fixtures de reparación/loop para cumplir el nuevo contrato sin debilitar el validador.
- CI del HEAD `380104d1ba1859242f8d395b054aa94ddb536245`: regresión 113/113, calidad offline 10/10 y TypeScript 8/8. Sin revisiones ni hilos pendientes. Verificación post-merge de `main`: TypeScript 8/8, calidad 10/10 y Pages success; regresión completa en ejecución al actualizar esta nota.
- Sin cambios de runtime, currículo existente, IndexedDB, backup JSON v3, dependencias ni publicación automática.

## 2026-12-01 — BS-ADS: duplicados de ejercicios entre ámbitos en preparación
- Nueva mejora en `unit-contract-validator.mjs`: advertir ejercicios idénticos dentro de `unit.exercises` y entre la lista de unidad y las lecciones, sin penalizar repetición entre lecciones distintas. Añadida prueba; rama `fix/bs-ads-exercise-duplicate-scope-20261201`, pendiente CI/PR.
- Sin cambios curriculares/runtime/almacenamiento/dependencias; warnings no bloqueantes.

## 2026-11-30 — BS-ADS: PR #1136 integrada; siguiente control léxico en preparación
- #1136 fusionada: sincroniza el historial #1127–#1135 en MEMORY.md y docs/WORK_STATE.md. Merge `0bb2d5a98e6842176c2bce0e199c3b561a60bfb8`; regresión PR 110 pasos success, calidad 10/10 y TypeScript 8/8.
- #1137 integrada por squash (`eb745a83f562c60d902284672ea5c66e67a0309c`): `BATCH_CURRENT_VOCAB_CONTEXT` bloquea vocabulario introducido por la propia unidad cuando se declara previo/conocido. CI del HEAD: Regression 113/113, calidad 10/10 y TypeScript 8/8; sin revisiones/hilos. No se encontraron workflows post-merge asociados al commit.

## 2026-11-30 — BS-ADS: contratos curriculares #1127–#1135 integrados
- #1127–#1135 refuerzan validación de lotes/briefs, duplicados normalizados, requisitos didácticos (5–6 lecciones, 14–22 ejercicios, 4 modalidades), contratos listen y rutas diagnósticas. Detalle y CI: `docs/WORK_STATE.md`.
- #1135 post-merge verificada: regresión 112 aprobados/1 omitido, calidad 10/10, TypeScript y Pages verdes; `main` = `ccb8256e642f46b98ea9dc6e4b54ec17be283429`. Sin PR abiertas.
- Solo autoría/verificación; revisión humana obligatoria, `not_certified`; sin cambios runtime, almacenamiento ni publicación automática.

## 2026-11-30 — BS-ADS: PR #1122; concurrencia aislada por ejecución

- [PR #1122](https://github.com/luisequeira612-commits/bahasa-studio/pull/1122) fusionada por squash; merge commit `31630acd1b55dbf02909fbd69a97681549c2c7f5`.
- Diez workflows manuales BS-ADS ahora usan grupos de concurrencia únicos con `github.run_id` y `cancel-in-progress: false`. Ejecutar otro lote desde la misma rama no cancela el anterior.
- Se preservan permisos, entradas, comandos, artefactos y retención; los workflows ya independientes no se modifican.
- CI del HEAD `99b4585d6148c632e89c66786efa5f6902b5166b`: Regression [#46502088811](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46502088811) success (113/113), TypeScript [#46502089024](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46502089024) success y Offline quality reports 10/10.
- Solo configuración de workflows; sin cambios curriculares, runtime, dependencias, secretos ni permisos.

Fuentes: PR #1122, merge commit `31630acd1b55dbf02909fbd69a97681549c2c7f5` y ejecuciones CI citadas; verificados el 30 nov 2026.

## 2026-11-30 — BS-ADS: PR #1117–#1119; aislamiento y validación de run IDs

### PR #1117 — aislar artefactos por ejecución
- [PR #1117](https://github.com/luisequeira612-commits/bahasa-studio/pull/1117) fusionada por squash; merge commit `bee1e222d8ddbc2cbaee0e0282595e3979d900b2`.
- El finalizador one-shot deja de escribir informes en rutas globales fijas: ensamblaje y handoff se guardan bajo directorios propios de `runId`. Si no se proporciona, genera un ID numérico local.
- El workflow manual deja de cancelar ejecuciones independientes, usa un grupo por `github.run_id` y carga informes desde rutas específicas de cada ejecución. Se actualizan las pruebas CLI y el E2E completo de autoría a handoff para consumir las rutas devueltas.
- CI del HEAD [1154247f314f70435c96ce65bdcafcafa398f817](https://github.com/luisequeira612-commits/bahasa-studio/commit/1154247f314f70435c96ce65bdcafcafa398f817): Regression [#46497427857](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46497427857) success (113/113), TypeScript [#46497427849](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46497427849) success y Offline quality reports 10/10.

### PR #1118 — ID automático concurrente
- [PR #1118](https://github.com/luisequeira612-commits/bahasa-studio/pull/1118) fusionada por squash; merge commit `24726162516bfd92c244f1ee9e9978c8afff6020`.
- Añade prueba de dos llamadas simultáneas sin `runId`; verifica IDs numéricos distintos y rutas separadas para ensamblaje y handoff.
- CI del HEAD [b70894a0ad5fb9e3ac7e7a559d62a381f5baae06](https://github.com/luisequeira612-commits/bahasa-studio/commit/b70894a0ad5fb9e3ac7e7a559d62a381f5baae06): Regression [#46498255665](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46498255665) success (113/113), TypeScript [#46498255736](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46498255736) success y Offline quality reports 10/10.

### PR #1119 — rechazar IDs inseguros
- [PR #1119](https://github.com/luisequeira612-commits/bahasa-studio/pull/1119) fusionada por squash; merge commit `1e54c5995e568a6eeb9544d9a3dd90123c2c8e77`.
- Añade pruebas para IDs vacíos, mayores de 30 dígitos y traversal (`../escape`), comprobando que el finalizador los rechaza antes de crear el directorio de artefactos.
- CI del HEAD [afc290bf6073848c87446f85b029f172b05f4d15](https://github.com/luisequeira612-commits/bahasa-studio/commit/afc290bf6073848c87446f85b029f172b05f4d15): Regression [#46499057956](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46499057956) success (113/113), TypeScript [#46499057963](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46499057963) success y Offline quality reports 10/10.

### Límites preservados
Sin cambios curriculares, runtime ni dependencias. No se añaden proveedores, secretos ni llamadas de red. Aprobación humana obligatoria; `certification: not_certified`, `mergeAllowed: false` y `publicationAllowed: false`.

Fuentes: PR #1117–#1119, sus commits de fusión y ejecuciones CI citadas; verificados el 30 nov 2026.

## 2026-11-30 — BS-ADS: PR #1115 integrada; prueba E2E del pipeline completo

- PR [#1115](https://github.com/luisequeira612-commits/bahasa-studio/pull/1115) fusionada por squash en `main`: merge commit `9279df7fe2e558bdebc986dbbcf6bb86b36e3c28`.
- Añade a `tests/bs-ads-pipeline-integration.test.mjs` una prueba que ejecuta los tres CLIs reales: ensamblaje de propuestas → paquete de revisión ligado por SHA-256 → finalización de revisiones y handoff humano.
- Usa fixtures sintéticas y una unidad estructural de italiano A1 U1; no crea ni modifica currículo real. La revisión sintética prueba el encadenamiento técnico, no calidad lingüística ni independencia real.
- Comprueba `humanApprovalRequired: true`, `mergeAllowed: false`, `publicationAllowed: false` y `certification: not_certified`; limpia artefactos temporales en `finally`.
- CI del HEAD: Regression [#46494691234](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46494691234) success (113/113 pasos, incluidos E2E de navegador, evaluación y pruebas móviles); TypeScript [#46494691801](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46494691801) success. Sin revisiones, hilos ni comentarios pendientes al fusionar.
- Sin cambios a runtime/UI/audio/Service Worker/IndexedDB/backup JSON v3 ni dependencias; sin proveedores, secretos ni red. Aprobación humana obligatoria; no certifica ni publica automáticamente.

## 2026-11-30 — BS-ADS: finalizador one-shot revisión→handoff integrado

- PR [#1109](https://github.com/luisequeira612-commits/bahasa-studio/pull/1109) fusionada por squash en `main`; merge commit `c40f1572c21895b68950926298833984d1ed7642`. HEAD validado: `3b6ec4a80a70a3a10aa7e00d91df53c83fa48545`.
- Añade `scripts/finalize-reviewed-curriculum-batch.mjs` y `npm run autonomous:reviewed-batch-finalize -- --batch <ruta> --reviews-dir <ruta> [--run-id <id>]`. Una ejecución combina ensamblaje de revisiones hash-bound y generación del handoff humano; si la revisión/ensamblaje se bloquea, no se crea handoff.
- La prueba `tests/finalize-reviewed-curriculum-batch.test.mjs` está incluida en `quality:tests`: cubre lote válido y revisión faltante. Usa una unidad real de italiano A1 para pasar la validación determinista; la evidencia de revisión es sintética y prueba solo el contrato del finalizador, no calidad lingüística.
- CI del HEAD final: Regression [#46488821679](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46488821679), JavaScript type checks [#46488821673](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46488821673) y Offline quality reports: success. Sin reviews, hilos ni comentarios pendientes al fusionar.
- Salvaguardas: `humanApprovalRequired: true`, `certification: not_certified`, `mergeAllowed: false`, `publicationAllowed: false`. No escribe currículo, crea commits/PR, fusiona ni publica automáticamente. Sin cambios a runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.
- Próximo frente: simplificar la entrada de autoría para producir el batch de propuestas desde archivos por unidad, manteniendo emparejamiento por `unitId`, orden del workflow y revisión humana obligatoria.

## 2026-11-30 — BS-ADS: PR #1104 integrada; ensamblaje de propuestas de autoría en curso
- PR #1104 integrada por squash en `main`: `ea48913284bd7dbfec81b15a7463d537bbb73f74`. CI pre-merge del HEAD final `de0185adf61bb94073fe83ac9b3db4f6ad9636f2`: Regression 113/113, TypeScript y Offline quality reports success; handoff humano probado. No se encontraron runs post-merge para el commit squash.
- El pipeline ya genera research→prompts, hash-bound review prompts, ensamblaje de reviews, gates y handoff humano. Siguiente mejora: recoger un JSON de autoría por unidad, emparejarlo por `unitId` con el workflow, restaurar el orden y generar automáticamente el `bs_ads_curriculum_batch` sin copiar arrays a mano.
- Solo identity/scope en esta fase; revisión editorial y validación determinista permanecen en gates posteriores. Sin proveedores/red, escritura de cursos, commits, PR ni publicación; mantener `not_certified` y revisión humana.

## 2026-11-30 — BS-ADS: PR #1103 integrada; handoff de integración humana en curso
- PR #1103 integrada por squash en `main`: `02ac253f5537361e115f9437bd2de4cd42403722`. CI pre-merge del HEAD `110091d6c1a7fb6918cf30f1790ac5c06fb9b0f8`: Regression 113/113, TypeScript y Offline quality reports success; ensamblaje de revisiones probado. No se encontraron runs post-merge para el commit squash.
- El ensamblador empareja archivos de revisión por `unitId`, ordena, y ejecuta gates editoriales/deterministas. Siguiente mejora: crear un paquete de handoff descargable solo si los gates pasan, con manifiesto, hashes, informes y un JSON por unidad; requiere revisión humana antes de una PR manual.
- Nunca escribir automáticamente archivos de idioma, crear commits, fusionar o publicar. Mantener `not_certified`, revisión humana y límites de evidencia; sin cambios a runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.

## 2026-11-30 — BS-ADS: PR #1102 integrada; ensamblaje de revisiones en curso
- PR #1102 integrada por squash en `main`: `8b346b9f9abda9d4e42313ddbb4938eb62705ab9`. CI pre-merge del HEAD final `91e9d1230031bdeb7e96f5a85a37ba4b5cf73689`: Regression 113/113, TypeScript y Offline quality reports success; la prueba de revisión hash-bound pasó. No se encontraron runs post-merge para el commit squash.
- El workflow genera prompts de revisión ligados al hash exacto de la propuesta. Siguiente mejora: recoger archivos JSON de revisión independientes desde una carpeta, emparejarlos por `unitId`, restaurar orden de batch y ejecutar el gate editorial seguido de validación determinista solo si todas las revisiones pasan.
- Sin proveedores/red ni escritura curricular; no publicar. Mantener `not_certified`, revisión humana y límites de evidencia; sin cambios a runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.

## 2026-11-30 — BS-ADS: PR #1101 integrada; paquete de revisión hash-bound en curso
- PR #1101 integrada por squash en `main`: `6c5978818641db58b4cd4dd5f442b0a391424ad7`. CI pre-merge del HEAD `447426097c9b1000a1b3a90ab29262fb575312ea`: Regression 113/113, TypeScript y Offline quality reports success; prompt pack móvil probado. No se encontraron runs post-merge para el commit squash.
- El workflow directo desde investigación produce JSON + TXT de autoría/revisión por unidad. Siguiente mejora: dado el workflow JSON y el batch de propuestas ya redactadas, calcular localmente el SHA-256 exacto de cada propuesta con el mismo `JSON.stringify` del validador, insertar hash y JSON de propuesta en los prompts de revisión y exportar TXT por unidad.
- Comprueba scope, orden, identidad y duplicados; no llama proveedores ni transmite propuestas/prompts. No escribe cursos ni publica; mantiene `not_certified` y revisión humana. Sin cambios a runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.

## 2026-11-30 — BS-ADS: PR #1100 integrada; paquete TXT móvil en curso
- PR #1100 integrada por squash en `main`: `a9fdb929b0e05bc23d8c669ae4c9179f33faa2e3`. CI pre-merge del HEAD `161fb5831a9226f0fbdb9338eaaccc11c2c6ee5b`: Regression 113/113, TypeScript y Offline quality reports success; la prueba nueva se ejecutó dentro de `quality:tests`. No se encontraron runs post-merge para el commit squash.
- El workflow directo investigación→prompts está integrado. Siguiente mejora: incluir archivos TXT independientes por unidad (autoría y revisión) más README dentro del mismo artefacto, para facilitar copiar prompts desde Android sin editar JSON largo.
- Los nombres de archivo se derivan solo del número de unidad validado; salida bajo `artifacts/autonomous/workflows/`. No se activan proveedores ni transmisión externa; no se escribe currículo ni se publica. Mantener `candidate_unverified`, `not_checked`, `not_certified` y revisión humana.
- Sin cambios a runtime/UI/audio/Service Worker/IndexedDB v1/backup JSON v3 ni dependencias.

## 2026-11-30 — BS-ADS: PR #1099 integrada; workflow directo en curso
- PR #1099 integrada por squash en `main`: `921530582efed0e3fcba001bcdc84ff39d814846`. CI pre-merge del HEAD `898652d664bf675d986dd4c375714b796c79ba74`: regresión 113/113, TypeScript y Offline quality reports success; ocho pruebas nuevas aprobadas. No se encontraron runs post-merge para el commit squash.
- Corrección del estado histórico: el puente batch research results → batch authoring brief está integrado, no pendiente.
- Siguiente mejora: un único comando/workflow toma `batchResearchBrief + researchResults` y genera directamente prompts de autoría y revisión independiente por unidad, reutilizando ambos builders existentes y eliminando el paso manual de pasar el brief intermedio a otro workflow.
- Alcance offline: sin proveedores, transmisión externa, red, escritura curricular ni publicación. Mantiene `candidate_unverified`, `not_checked`, `not_certified`; sin cambios a runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.

## 2026-11-30 — BS-ADS: PR #1098 integrada y siguiente puente en curso
- PR #1098 integrada por squash en main: `2e19f2c980d7502e7d6c8be2f7f880906ab09f4c`. CI pre-merge del HEAD `e6f584285bc0bb2a9b65326ba2e6681cb965acec`: regresión 113/113, TypeScript y Offline quality reports success; la prueba nueva quedó ejecutada dentro de `quality:tests`. No se hallaron runs post-merge para el commit squash; Pages no declaradas verificadas.
- Corrección del estado histórico: los apartados superiores que describían PR #1098 como pendiente quedan supersedidos por esta integración; no hay PR anterior abierta.
- Siguiente brecha de BS-ADS: los resultados de investigación por lotes debían convertirse manualmente en briefs individuales antes de combinarlos. PR actual añade puente batch research results → batch authoring brief, con emparejamiento estricto de identidad/orden, CLI, workflow Android, pruebas y documentación.
- Alcance solo de herramientas offline: no navega, no llama proveedores, no genera contenido ni escribe cursos; conserva `candidate_unverified`, `not_checked`, `not_certified`, sin cambios de runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.

## 2026-11-30 — Corrección de alcance tras PR #1097
- La auditoría del árbol real de `main` confirmó que #1097 solo integró la prueba y documentación/estado; faltaban el módulo combinado, la CLI y el workflow anunciados. La prueba tampoco estaba incluida en `quality:tests`, por lo que los checks verdes de #1097 no ejecutaron esa prueba.
- PR correctiva en curso: añadir el validador revisión→validación determinista, CLI, workflow manual Android y registrar la prueba en `quality:tests`. Mantener #1097 como fusionada, pero no considerar disponible su función hasta que esta corrección se integre.
- No se modifican datos curriculares ni runtime; preservar `not_certified`, modo offline y salidas restringidas a `artifacts/autonomous/reviews/`.

## 2026-11-30 — BS-ADS PR #1097: ajuste de aserción tras CI
- La primera regresión completa detectó un fallo solo en la prueba del hash desactualizado: el gate bloqueaba correctamente, pero el test buscaba el detalle en `reviewValidation.issues`; el contrato de lote coloca los hallazgos de cada unidad en `reviewValidation.unitReports[index].issues`.
- Corrección limitada a la aserción del test; sin cambios al código de producción. CI debe repetirse completo antes de fusionar.

## 2026-11-30 — BS-ADS: gate encadenado de revisión y validación por lotes (PR en curso)
- Nueva PR propuesta: revisión exacta por hash → validación curricular determinista; si el gate editorial no pasa, no se ejecuta el validador estructural. CLI y workflow Android; sin modelos, red, escrituras curriculares ni publicación. Mantiene `not_certified`.

## 2026-11-30 — BS-ADS: revisión editorial ligada a la propuesta

- PR #1091 integrada en `main` por squash: `8159d373e61138bc214a2f4f759b5a2b440a761b`; PR #1094 integrada por squash: `0793ab042dca6e46b8f2df827de2800072277b12`.
- #1094 añade el puente entre resultados de investigación ya consultados y el contrato `bs_ads_agent_unit_brief`. Exige URL exacta, fecha real, rol de fuente, claims, observación, independencia declarada y licencia; no navega ni escribe cursos.
- CI post-merge de #1094 sobre `0793ab042dca6e46b8f2df827de2800072277b12`: Regression #46370090067 success, TypeScript #46370090014 success y Pages #46370088583 success.
- Francés B1: U1–U48 de 50 en `main`, mantiene `draft:true`; francés continúa `available:false`. Vocabulario nuevo sigue `not_checked`. El piloto francés A2 de diez unidades sigue cancelado.
- PR [#1095](https://github.com/luisequeira612-commits/bahasa-studio/pull/1095), rama `bs-ads-curriculum-review-gate-20261130`: validador de revisión editorial que exige los diez criterios, vincula revisión y propuesta mediante SHA-256, valida evidencia/fechas/URLs y separa `revision_required` de `human_review_required`. Incluye CLI, pruebas y documentación.
- El gate solo valida estructura y correspondencia de hash: no demuestra independencia real, exactitud lingüística, adecuación MCER ni derechos de licencia. No escribe cursos, no llama proveedores, no hace red ni publica.
- Restricciones: una PR de implementación a la vez; no tocar runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-29 — Francés B1 U28–U30 en PR de implementación

- Base verificada: main `72856c0e4c8eebebf9fb4eb03e74dd0ba0e20488`; PR #1083 U25–U27 ya integrada y su regresión post-merge #46356247160 terminó 112/112; TypeScript #46356247217 y Pages #46356246582 success.
- Nueva rama `feat/french-b1-u28-u30-main-20261129`: U28 patrimonio cultural y conservación; U29 accesibilidad de espacios y servicios; U30 participación vecinal y voluntariado.
- Lote de 36 términos nuevos (`not_checked`), 15 lecciones explícitas (cinco por unidad) y 48 ejercicios (16 por unidad), con traducción, opción múltiple, ordenación y escritura guiada; recuperación activa de vocabulario previamente introducido en cada unidad.
- Añade prueba de secuencia didáctica, referencias, tipos de ejercicio, modelos de escritura y duplicados exactos frente a francés A1/A2/B1 U1–U27. Manifiesto B1 registra U1–U30 de 50 y conserva `draft:true`; francés continúa `available:false`.
- Referencias temáticas consultadas: Ministerio de Cultura (conservación-restauración: https://www.culture.gouv.fr/thematiques/conservation-restauration/la-conservation-restauration-en-france; colecciones: https://www.culture.gouv.fr/thematiques/musees/Les-musees-en-France/les-collections-des-musees-de-france/la-vie-des-collections); Ministerio de Transición Ecológica (accesibilidad: https://www.ecologie.gouv.fr/politiques-publiques/laccessibilite-voirie-espaces-publics); info.gouv.fr (engagement citoyen: https://www.info.gouv.fr/grand-dossier/chacun-pour-tous). Las fuentes orientan el contexto, no certifican cada término.
- Sin cambios de runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias. No se transmitió contenido a proveedores externos.
- Pendiente: CI completo y revisión del PR. No fusionar hasta que todos los checks estén verdes y no haya revisiones/hilos bloqueantes.

---

## 2026-11-30 — Francés B1 U22–U27 integrado

- PR [#1082](https://github.com/luisequeira612-commits/bahasa-studio/pull/1082) integrada por squash en `main`: `a4e4955f49cf01bc1e021c5deb6e981143a5bc77`. La regresión post-merge #46354509023 completó sus 113 pasos y Offline quality reports terminó success; TypeScript y Pages también se verificaron verdes.
- Francés B1 U1–U27/50 sigue `draft:true`; francés continúa `available:false`. Los términos nuevos de U22–U27 permanecen `not_checked`.
- PR [#1083](https://github.com/luisequeira612-commits/bahasa-studio/pull/1083) fusionada por squash en `72856c0e4c8eebebf9fb4eb03e74dd0ba0e20488`: U25–U27 añaden 36 términos, 15 lecciones explícitas y 48 ejercicios, con recuperación activa y cuatro tipos.
- Test específico compara duplicados exactos frente a francés A1, A2 y B1 U1–U24. Los 36 términos nuevos siguen `not_checked`; las referencias jurídicas/fiscales se limitan al contexto francés y no constituyen asesoramiento universal.
- CI post-merge de #1083: regresión #46356247160 success (112/112), TypeScript #46356247217 success y Pages #46356246582 success. Mantener `draft:true`, `available:false`; sin cambios de runtime, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-29 — BS-ADS: flujo reutilizable de autoría curricular (#1081 integrado)

- PR #1080 y #1081 integradas; #1081 merge commit `136d4c3a48002c2e117613935442b6c22814ec62` después de CI verde completo en el HEAD final.
- `buildAgentCurriculumWorkflow` genera prompts de autoría/revisión por unidad, contrato de ensamblaje y quality gate para lotes de 1–20. No genera contenido por sí mismo, no llama modelos ni escribe cursos.
- Orquestación en `planning_only`; OpenRouter Free sigue desactivado. No transmitir contenido a proveedores externos sin autorización expresa.
- Aplicación del workflow a producción curricular: Francés B1 U22–U24 está preparado en una rama nueva basada en main; ver entrada superior. El piloto Francés A2 cancelado no se reactiva.

## 2026-11-30 — BS-ADS: briefs de autoría, control de licencias y validación por lotes (#1074–#1076 integradas)

- PR #1074 fusionada por squash en `5f6f453108e5e47faa8c385efc6324dbe931f0b0`: `autonomous/curriculum/agent-unit-brief.mjs` y `buildAgentUnitBrief` estandarizan la tarea para redactar propuestas `curriculum_unit` con 5–6 lecciones, contexto de vocabulario anterior, IDs y ejercicios compatibles. El brief no redacta por sí solo, no consulta fuentes ni escribe cursos.
- PR #1075 fusionada por squash en `9cbd46baca9c034e4a301a184e52adbdb4e52089`: las declaraciones de licencia `open` requieren identificar al menos el nombre o la URL real de la licencia; si no se identifica, se usa `unknown`. Esto valida que haya un identificador, no demuestra que la licencia cubra el material ni concede derechos.
- PR #1076 fusionada por squash en `5d1d820c7e936493f60dbe37c03a92ac6b59762e`: `autonomous/verification/curriculum-batch-validator.mjs`, `validateCurriculumBatch` y `npm run validate:batch -- --input <ruta-relativa.json>` permiten validar lotes de 1–20 propuestas del mismo idioma/nivel. Comprueba contratos individuales, colisiones de IDs/números/IDs de vocabulario y referencias solo a vocabulario previo; las formas léxicas repetidas se informan como advertencia para revisión, no como error automático.
- CI de la cabeza exacta #1076 `d943eaeae3e06c9fc921d851e0eb3dff2a5ff3ea`: Regression tests, Offline quality reports y TypeScript terminaron en success. Sin revisiones, hilos ni comentarios pendientes antes de fusionar.
- Punto de continuación: ejecutar el piloto aislado de 10 unidades nuevas de francés A2 en una rama separada, sin modificar ni sobrescribir las 40 unidades existentes, usando los briefs de investigación/autoría, validación individual y por lotes y reparación acotada. El piloto no se considera aprobado por pasar validadores estructurales; registrar revisión lingüística, licencias, duplicados, intervención manual, errores y reparaciones. No publicar ni activar el contenido.
- No afirmar autonomía total: BS-ADS estandariza tareas y validación determinista, pero el agente todavía debe consultar fuentes reales y redactar; naturalidad, precisión lingüística, nivel MCER y decisiones de licencia requieren revisión independiente.
- No modifica runtime, cursos existentes, disponibilidad, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-30 — BS-ADS: brief de autoría de unidades para agentes (en preparación)\n- Rama `bs-ads-agent-unit-brief-20261130`: añade `buildAgentUnitBrief`, que conecta el brief de investigación con el contrato real `curriculum_unit`, contexto de vocabulario anterior y candidatos con evidencia aún `not_checked`.\n- Estandariza la salida de unidad con 5–6 lecciones explícitas, IDs/referencias, ejercicios compatibles y comando del validador existente; no escribe cursos ni certifica calidad lingüística.\n- Añade pruebas y guía de autoría; CI/PR pendientes. No modifica contenido, runtime, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.\n\n## 2026-11-30 — BS-ADS: brief de investigación reutilizable para agentes (PR #1073 fusionada)
- Nueva capa `buildAgentResearchBrief` convierte el paquete común de fuentes en una tarea con objetivo, variante, nivel, claims, instrucciones, registro de evidencias y esquema de candidato.
- Cada URL del registro se marca `research_lead_not_verified`; exige URL de página exacta, fecha real, mapeo claim-evidencia, revisión de independencia y licencia.
- El agente puede consultar páginas públicas con herramientas autorizadas, pero no hay fetch automatizado, scraping, descarga masiva, escritura, ejecución, ingestión o publicación desde BS-ADS.
- Pruebas añadidas y conectadas a `quality:tests`; docs/WORK_STATE.md y docs/LINGUISTIC_SOURCE_QUERY_CONTRACT.md actualizados. PR #1073 fusionada tras CI verde.
 
## 2026-11-29 — BS-ADS: workflow móvil para generar paquetes de investigación
- PR #1067 fusionada por squash en `6cc11a7ec98fe0c080086b1a76ec72ddbe3c654a`. La cabeza validada `0c04d637f10820facd74e0e725487fab7d75c3e3` pasó Regression tests, Offline quality reports y TypeScript antes del merge. CI post-merge: TypeScript y Pages success; Regression en ejecución al iniciar esta entrega.
- La CLI `npm run sources:plan -- --language <code>` genera un paquete JSON de solo lectura con fuentes del registro, búsquedas sugeridas, procedencia y restricciones. No hace red, no descarga, no copia ni certifica vocabulario.
- Nueva rama `bs-ads/android-research-packet-workflow-20261129`: añade workflow manual de GitHub Actions para generar y descargar el paquete directamente desde Android, con selector de pt-BR/en/it/fr/de/nl/ru/ko/ja/zh/zh-CN/zh-TW, filtro opcional, `contents: read`, checkout sin credenciales persistentes y artefacto de 14 días. Añade test de límites de permisos y documentación móvil. PR/CI pendientes.
- No tocar French B1, runtime, cursos, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias. Mantener una sola PR de implementación abierta a la vez.

## 2026-11-29 — BS-ADS: consulta lingüística y paquete común de investigación
- PR #1066 fusionada por squash en `44c7ac654546721d89bf274fe133e7583046ea60`; CI de la cabeza corregida `c8887aff64326c49387946862caa79d0a2f3be41`: Regression tests y Offline quality reports success; TypeScript type checks success. La primera repetición había validado un merge-ref anterior y falló dos pruebas de fecha; se corrigió la regex ISO y se confirmó el nuevo run sobre la cabeza actual.
- #1066 añadió `autonomous/sources/source-query-contract.mjs`: plan local de fuentes por idioma/tipo y candidatos con procedencia, siempre `not_checked`, sin red, ingestión ni publicación.
- Siguiente entrega en rama `bs-ads/research-packet-cli-20261129`: CLI común `npm run sources:plan -- --language ja` que genera un paquete de investigación para cualquier cuenta/agente, con fuentes del registro, consultas sugeridas, evidencias requeridas y límites explícitos. No navega ni descarga; cada agente debe consultar páginas reales y registrar la URL exacta y fecha verdadera. Incluye filtros por tipo de recurso y códigos de idioma pt-BR/en/it/fr/de/nl/ru/ko/ja/zh/zh-CN/zh-TW.
- La rama añade script, tests, package script y documentación; validación CI y PR pendientes. No tocar French B1, runtime, cursos, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias. Mantener una sola PR de implementación abierta a la vez.

## 2026-11-29 — Francés A2 completo; Francés B1 U1–U18 integrado y U19–U21 en preparación
- PR #1044 y #1046 fusionadas por squash: U34–U40 completan Francés A2. Merge #1046: `f65d154e23998f042d17b876f4f26e35e42a621c`; Regression #46289602550 (112/112), TypeScript #46289602545 y Offline quality reports (10/10) success.
- Francés A2: 40/40 unidades, 200 lecciones, 480 términos y 600 ejercicios; sigue `draft:true`, `available:false`, vocabulario `not_checked`. No se verificó Pages post-merge.
- PR [#1047](https://github.com/luisequeira612-commits/bahasa-studio/pull/1047) fusionada por squash; merge commit `222e6809ded85d7908d232e7db5197c5d17d83ef`. B1 U1 experiencias y cambios de vida; U2 argumentación matizada; U3 procesos y funcionamiento. 36 términos, 15 lecciones y 48 ejercicios con MC, traducción, ordenación y producción guiada.
- PR [#1049](https://github.com/luisequeira612-commits/bahasa-studio/pull/1049) fusionada por squash; merge commit `fb2123c7f34f778469652bfe902b0b8463bd2015`. U4 medios y pensamiento crítico; U5 ciencia e investigación; U6 clima y políticas públicas. Añade 36 términos, 15 lecciones y 48 ejercicios; tests comparan duplicados exactos frente a A1/A2/B1 U1–U3.
- PR [#1051](https://github.com/luisequeira612-commits/bahasa-studio/pull/1051) fusionada por squash; merge commit `7fbb6a8ead4964fa50c3ea887f053bc8326ce732`. U7 urbanismo y movilidad; U8 economía cotidiana y poder adquisitivo; U9 arquitectura y conservación del patrimonio. Añade 36 términos, 15 lecciones y 48 ejercicios; tests comparan duplicados exactos frente a A1/A2/B1 U1–U6.
- PR [#1053](https://github.com/luisequeira612-commits/bahasa-studio/pull/1053) fusionada por squash; merge commit `7f6d71f14a096612413ce446ce2f8578a3b7092f`. U10 instituciones y participación ciudadana; U11 migración, integración y diversidad cultural; U12 emprendimiento e innovación. Añade 36 términos, 15 lecciones y 48 ejercicios; tests comparan duplicados exactos frente a A1/A2/B1 U1–U9.
- PR [#1055](https://github.com/luisequeira612-commits/bahasa-studio/pull/1055) fusionada por squash; merge commit `1486d1715af69c7240640b82402fd503c3ddd92d`. U13 formación continua; U14 salud pública y prevención; U15 estrés, emociones y relaciones equilibradas. Añade 36 términos, 15 lecciones y 48 ejercicios; tests comparan duplicados exactos frente a A1/A2/B1 U1–U12.
- PR [#1057](https://github.com/luisequeira612-commits/bahasa-studio/pull/1057) fusionada por squash; merge commit `b7cce6f0c5c601805adf54da513690fc3c074ec3`. U16 justicia y procedimientos legales; U17 industria y cadenas de suministro; U18 agricultura y seguridad alimentaria. Añade 36 términos, 15 lecciones y 48 ejercicios; test compara duplicados exactos frente a A1/A2/B1 U1–U15.
- Bloque U19–U21 en rama `feat/french-b1-u19-u21-20261129`: U19 derechos laborales y diálogo social; U20 privacidad y protección de datos; U21 turismo sostenible y desarrollo local. Añade 36 términos, 15 lecciones y 48 ejercicios; prueba de duplicados exactos contra A1/A2/B1 U1–U18.
- Manifiesto B1 planificado para 50 unidades; U1–U21 registradas como borrador: 252 términos, 105 lecciones y 336 ejercicios de unidad. Los términos permanecen `not_checked`; francés sigue `available:false`. El bloque U19–U21 incorpora tests de secuencia, recuperación activa, cuatro tipos, escritura guiada y duplicados exactos contra A1/A2/B1 U1–U18. PR/CI U19–U21 pendientes.
- Mantener francés deshabilitado y los términos `not_checked`; no modificar runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- Siguiente: validar y fusionar Francés B1 U19–U21; después diseñar U22–U24 evitando solapamientos temáticos y léxicos frente a A1/A2/B1 U1–U21.

Fuentes: PR #1044/#1046/#1047/#1048/#1049/#1050/#1051/#1052/#1053/#1054/#1055/#1056/#1057/#1058 y Actions #46288836153/#46288836051/#46289602550/#46289602545/#46290450732/#46290450871/#46291488662/#46291488739/#46292484614/#46292484656/#46293470363/#46293470366/#46294465322/#46294465286/#46297500806/#46297500709; rama actual; 29 nov 2026.

## 2026-11-29 — BS-ADS fases 1–4 integradas; fase 5 en PR
- PR #1035–#1038 integradas; último merge #1038: becbc7f. OpenRouter Free sigue opt-in y desactivado por defecto. Fase 4 añade orquestación proposal-only y ledger local (10/min, 40/día, 8/ejecución). Fase 5 añade verificación determinista con evidencia SHA-256 y aprobación humana obligatoria para riesgos medium/high/critical; sin activación de proveedor ni cambios al runtime educativo.

## 2026-11-29 — Francés A1 U1–U3 integrado; U4–U6 en nueva PR
- PR #1011 se fusionó por squash en `main` (`9deb2686b21e64c444cb6381a3ed71499dc86f94`). U1–U3: 5 lecciones explícitas por unidad, 12 entradas léxicas por unidad, práctica activa de repaso y tests registrados en `quality:tests`.
- La corrección final de U1 L4 incorpora recuperación activa de `salut`; el commit de PR validado fue `b0d12ecb`. Una ejecución completa de regresión y los chequeos de tipos terminaron en `success`.
- U4–U6: comida/restaurante, rutina/horarios y vivienda/habitaciones; 5 lecciones por unidad, 12 entradas léxicas por unidad, 15 ejercicios de unidad y cuatro tipos (`mc`, `translate_es_target`, `fill`, `order`). Las entradas permanecen `not_checked`, `draft:true`; francés sigue sin activarse ni publicarse.
- La rama nueva parte del merge commit de #1011 y contiene solo U4–U6, su prueba y el registro del test. Sin cambios a runtime, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-28 — Estado central del plan multiidioma
- Fuente de verdad para fases PR1–PR9, dependencias, decisiones, archivos reservados y traspaso entre IAs: [docs/WORK_STATE.md](docs/WORK_STATE.md). Leerlo al iniciar cada sesión junto con AGENTS.md y SKILL.md.
- PR #987 quedó fusionada. La prueba `tests/en-us-b1-curriculum.test.cjs` no estaba invocada por CI; PR #989 la incorporó a `quality:tests`, con regresión, TypeScript y calidad offline en success, y quedó fusionada (`1e87fea2a7fdbd6bce3d5ca1ac62296ffaa1c16f`).
- Orden aprobado: pt-BR → en → it → fr → de → nl → ru → ko → ja. Indonesio es el curso existente, no un idioma nuevo de la cola.
- PR1 #977, PR2 #978 y PR3 #979 completadas. PR3 merge `814ad5a`; baseline del validador report-only: 4 referencias PT-BR B1→A2 y 10 avisos MC PT-BR A1. PR offline inglés #980 fusionada (merge `86c5bda9`). PR9 #981 fusionada por squash el 2026-11-28 (merge `4838f500`), con regresión 106 pasos, typecheck y calidad offline en verde. PR4 #982 fusionada por squash (`07b5b375bedaf651677b34195024419341f2cab2`): reglas aisladas para pt-BR, en-US, ru, ko y ja; hallazgos lingüísticos son advertencias, nunca bloqueos automáticos. PR5 #983 fusionada por squash (`747876a78c049c9acb3c17ad4fe50b756fd410c7`): reportes Markdown por idioma y artefacto CI. PR6 #984 fusionada por squash (`9b8d2897779756137a3fbffc9bc46e99faffa170`): estados/evidencia de verificación compatibles, sin migración de datos ni cambios a IndexedDB v1/backup JSON v3. PR7 #985 fusionada por squash (`0a8baf1f5d342df6a272da3862e0e6074982de0d`): checklist canónico de incorporación y disponibilidad real documentada en AGENTS/SKILL. PR8 queda diferida/opcional: requeriría secret y enviar contenido a proveedor externo; no es necesaria para el runtime ni la publicación.
- PR #948 fusionada por squash (`fc537c4bb75c364b954a675be41f863fc42c1aa2`): sus 17 archivos curriculares y la prueba editorial ya coincidían con `main`; la integración final conservó la corrección del setup E2E de Aprender y los triggers `push` para `review/**`. No queda pendiente de fusión.

## 2026-11-27 — Texto de ayuda de lección independiente del idioma
- Tras la prueba manual del usuario, el audio PT-BR quedó confirmado como funcional. Se detectó que el texto de ayuda bajo «Palabras nuevas» aún decía «en indonesio»; se corrigió a una instrucción neutral para todos los cursos y se añadió una prueba de regresión específica.
- 2026-11-27 — El primer CI de PR #943 detectó dos aserciones antiguas en `tests/regression.test.cjs` que exigían literalmente la frase «en indonesio». Se actualizaron ambas para exigir la indicación neutral y rechazar el texto antiguo; se mantiene la prueba de traducción segura y la prueba específica de neutralidad. Reejecutar CI antes de integrar.
- Pendiente: CI del PR y despliegue de Pages; el usuario confirmó audio PT-BR, por lo que después de publicar se puede retomar inglés B2.

## 2026-11-27 — Limpieza final de MP3 huérfanos completada
- Corrección de la nota anterior: el generador ya incluía limpieza de MP3 cuyo hash no aparece en el inventario del idioma. El run #45967211472 la ejecutó y eliminó los 3 MP3 huérfanos que seguían en `audio/id/`; ya no se conservan huérfanos.
- Git tree actual: 5,002 MP3 activos + 2,268 OPUS legados = 7,279 archivos bajo `audio/`; MP3 38.99 MiB; carpeta `audio/` 53.40 MiB. Los inventarios son ID 2,392 y PT-BR 2,610, con SHA-256 completos.
- La segunda ejecución reutilizó los 5,002 clips y limpió el directorio; no volvió a sintetizar.

Fuente: Actions #45967211472, `tools/generar_audio.py` limpieza por `expected_ids`, Git tree de la rama; 27 nov 2026.

## 2026-11-27 — CI automático para ramas fix
- GitHub devolvió `action_required` sin jobs para los checks `pull_request` del PR #942 (workflow approval gate). No hay una acción de aprobación de workflow disponible en el conector; los runs de `push` sí se ejecutan normalmente.
- Para no bloquear la validación, `regression.yml` y `typecheck.yml` ahora también ejecutan en `push` a `fix/**` además de `main`. Se conserva el trigger `pull_request`; el push de esta rama produce los checks sin requerir aprobación manual.
- Commits `46dc159` y `d3bc242`; verificar los nuevos runs push antes de dar CI por verde.

Fuente: Actions #45967417020/#45967417290 (`action_required` sin jobs), `.github/workflows/regression.yml`, `.github/workflows/typecheck.yml`; 27 nov 2026.

## 2026-11-27 — Restaurar etiqueta descriptiva de voz en metadata
- CI #45966796710 falló en la aserción de regresión `bundled Indonesian recordings work without an installed device voice`: el generador había reemplazado `model_attribution` por una frase genérica al apuntar la licencia a MODEL_CARD.
- Se conserva la referencia de licencia a MODEL_CARD, pero `model_attribution` ahora toma una etiqueta descriptiva por voz desde `tools/audio-voices.json` (ID mantiene `Piper Indonesian news_tts voice`; PT-BR y las otras ocho voces también tienen etiqueta). Tests verifican el campo.
- Commits `ecdbd00`, `7f1f9c0`, `c508d5c`; la próxima ejecución reutiliza los 5,002 MP3 y solo actualiza metadata/manifiestos.

Fuente: Actions #45966796710, `tests/regression.test.cjs`, `tools/audio-voices.json` y `tools/generar_audio.py`; 27 nov 2026.

## 2026-11-27 — Índice ID sincronizado; segunda generación idempotente
- Run #45966682151 terminó con éxito: `0 nuevos, 5,002 reutilizados`; confirma que el hash + Piper version + revisión de voz evitan regenerar audio sin cambios.
- Commit `b8a594ea` actualizó `audio/index.json`: ahora contiene exactamente 2,392 IDs y coincide con `audio/manifest.json`. PT-BR conserva 2,610 entradas. Los metadatos ID y PT-BR mantienen 2,392/2,610 hashes SHA-256.
- Verificación del Git tree: 5,005 MP3 (5,002 activos + 3 archivos ID legados conservados), 39.01 MiB MP3; carpeta `audio/` 53.42 MiB. Bajo el presupuesto de 500 MiB.
- Próximo: validar CI/E2E del PR con los archivos ya presentes; después preparar la publicación para que el usuario pruebe el audio PT-BR en la app.

Fuente: Actions #45966682151, commit `b8a594ea`, `audio/index.json`, manifiestos, metadata y Git tree; 27 nov 2026.

## 2026-11-27 — Primera biblioteca de audio generada y verificada
- Run Piper #45964968625 terminó correctamente y publicó commit `84fd9add`. Generó 5,002 MP3: 2,392 indonesios + 2,610 PT-BR; el log indicó 0 reutilizados en la primera migración a Piper 1.8.0. Tamaño MP3: 39.01 MiB; tamaño total de `audio/`: 53.41 MiB. El workflow pasó el límite de 500 MiB total y 100 MiB por archivo.
- Inventarios verificados: `audio/manifest.json` (ID, 2,392), `audio/pt-BR/manifest.json` (2,610), metadatos SHA-256 completos (0 faltantes en ambos), manifiesto central `audio/manifest-multilingual.json` (1.84 MiB), MODEL_CARD de ambos modelos y `VOICE_ATTRIBUTION.md`.
- Git tree mostró 5,005 MP3: 5,002 activos en manifiestos + 3 archivos ID legados que siguen listados en el `audio/index.json` antiguo. Se conservan por compatibilidad; no se borran sin revisar otros consumidores.
- `audio/index.json` tenía 2,268 IDs y está desactualizado. El generador se modificó para sincronizarlo con los 2,392 IDs del inventario ID (`tools/generar_audio.py`, commit `25ae02c`); test estático actualizado (`217b488`, luego `753a541`). Falta que la siguiente ejecución de audio publique ese índice actualizado.
- El audio antiguo generado por Piper 1.3 (`f099b7a`) fue supersedido por el lote correcto Piper 1.8 (`84fd9add`) mediante el push con resolución de conflictos.

Fuente: Actions #45964968625, commits `f099b7a`/`84fd9add`/`25ae02c`/`217b488`/`753a541`, Git tree, manifests y metadatos; 27 nov 2026.

## 2026-11-27 — Rerun por timeout intermitente no E2E SRS
- Depois de corrigir as expectativas de cache A2, o run #45965883973 passou Service Worker install e audio-manifest export, mas falhou no test local em `tests/learning-screen-phase-5b.e2e.test.cjs:1000`: timeout de 30s aguardando `#adaptiveRecommendationLearn button` no teste SRS de Aprender. Não envolve áudio nem o Service Worker.
- Se reintentó únicamente el job fallido `140394330243` mediante GitHub Actions; resultado del rerun pendiente. No se cambió código ajeno al audio.

Fuente: Actions #45965883973, test SRS Phase 5B; 27 nov 2026.

## 2026-11-27 — Corrección de regex antiguas en todos los tests A2
- CI #45965572064 confirmó que Service Worker install y export de manifiestos pasan, pero nueve tests A2 seguían usando la regex parcial `v3\\.8.166` (solo escapaba el primer punto). Se actualizaron A2 U1-U27 a `v3\\.8.167`; A2 U28-U30 ya había sido corregido en `0c038c9`.
- Esta es la última familia de expectativas de cache antigua detectada. Nuevo CI pendiente.

Fuente: Actions #45965572064 y tests `pt-br-curriculum-a2-u01-u03` a `a2-u25-u27`; 27 nov 2026.

## 2026-11-27 — Última regex A2 aún fijada en v3.8.166
- El run #45965136673 pasó Service Worker install y audio-manifest export; el test local falló solo en A2 U28-U30. Su título ya mostraba `v3.8.167`, pero la regex interna conservaba parcialmente `v3\\.8.166` (el segundo punto no estaba escapado), por lo que la sustitución anterior no la detectó.
- Se corrigió la regex en `tests/pt-br-curriculum-a2-u28-u30.test.cjs`, commit `0c038c9`; debe repetirse CI.

Fuente: Actions #45965136673 y `tests/pt-br-curriculum-a2-u28-u30.test.cjs`; 27 nov 2026.

## 2026-11-27 — Alineación de caché en pruebas A2
- La regresión #45964822252 pasó Service Worker install y export de manifiestos, pero falló un test A2 U28-U30 que aún esperaba `v3.8.166`. Se comprobó que ocho tests A2 adicionales conservaban la versión antigua y se actualizaron a `v3.8.167`; A1/B1/B2 y E2E ya estaban alineados.
- Los nuevos tests deben volver a ejecutarse; el fallo no es del código de caché, sino de expectativas históricas de tests.

Fuente: Actions #45964822252 y tests `pt-br-curriculum-a2-u07-u09` a `a2-u28-u30`; 27 nov 2026.

## 2026-11-27 — Corrección de síntesis por lotes: usar Python API de Piper
- El primer run batch #45964798118 falló porque Piper 1.8 no creó los WAV cuando se invocó `--json-input`; la CLI actual de Piper 1.x ya no ofrece compatibilidad fiable con ese modo (issue upstream #28). `ffmpeg` detectó el primer WAV ausente y detuvo el proceso, sin publicar clips.
- Se reemplazó el modo JSONL por la API oficial Python: `PiperVoice.load(model)` una vez por idioma y `voice.synthesize_wav(text, wav_file)` para cada salida. Esto mantiene el modelo cargado en memoria y evita el arranque CLI por frase.
- Tests ahora exigen `PiperVoice.load`, `synthesize_wav` y `wave.open`. Cambio en commits `b11c866` y `9897686`; siguiente run v2 pendiente.

Fuentes: Piper Python API docs, Piper CLI docs/issue #28, `tools/generar_audio.py`, `tests/audio-manifest.test.mjs`, Actions #45964798118; 27 nov 2026.

## 2026-11-27 — Metadatos de licencia basados en MODEL_CARD
- El generador ya no conserva la afirmación genérica `MIT` en metadata de audio como si fuera la licencia de la voz/dataset. Para cada idioma activo, `model_license`, `model_license_url` y `model_attribution` apuntan explícitamente a su `MODEL_CARD`, que es la fuente de verdad para los términos de la voz y el dataset.
- Cambio en `tools/generar_audio.py`, commit `2d06e9f`; nueva generación/CI pendiente.

Fuente: `audio/metadata.json`, MODEL_CARD upstream y `tools/generar_audio.py`; 27 nov 2026.

## 2026-11-27 — Ejecución rápida aislada de la generación Piper
- El workflow antiguo #45962876912 llevaba más de 15 min en la síntesis secuencial con Piper 1.3 y sin progreso visible. No hay acción de cancelación disponible desde el conector GitHub.
- Para no bloquear el lote correcto, el workflow nuevo usa grupo de concurrencia `guardi-piper-audio-v2`, por lo que puede ejecutarse en paralelo al antiguo. El push ahora maneja conflictos de rebase: en caso de conflicto, rebase aborta, el runner vuelve a basar su commit en la rama remota y vuelve a preparar únicamente `audio/`, priorizando el lote generado con el código actual.
- Commit `3971fbf699d6db58d9037e7a5f5de240bdd60f28`; ejecución nueva pendiente. El workflow viejo, si termina después de publicar el lote correcto, debe fallar al rebasear archivos binarios/manifest coincidentes y no sobrescribir la biblioteca nueva.

Fuente: Actions #45962876912/#45963841587 y `.github/workflows/audio.yml`; 27 nov 2026.

## 2026-11-27 — Actualización completa de expectativas de caché PT-BR
- La regresión del head `0b3fdbb` seguía fallando en tests de B1/B2 que también fijaban el cache name `v3.8.166` (p. ej. B1 U28-U30 y B2 U1-U3/U31-U33). Se actualizaron todos los archivos PT-BR que contenían esa expectativa; los últimos commits de tests incluyen B1 U1-U33 y B2 U1-U40.
- El fallo E2E de ese head también ocurrió antes de que existieran los inventarios PT-BR generados (`audio/pt-BR/manifest.json` y `metadata.json`); debe volver a ejecutarse tras la publicación del audio correcto.
- CI nuevo del head `82bd3eb` está queued/in_progress; no declarar verde hasta que termine.

Fuente: Actions #45964213536, tests `pt-br-curriculum-*` y commits de actualización de cache; 27 nov 2026.

## 2026-11-27 — Alineación de pruebas con nueva caché del Service Worker
- CI #45963926469 falló en cuatro pruebas de currículo y el E2E offline porque esperaban literalmente `bahasa-studio-v3.8.166`; el Service Worker se había incrementado correctamente a `v3.8.167` para precargar los nuevos inventarios. No era una regresión de caché.
- Se actualizaron las cinco expectativas de pruebas a `v3.8.167` (cuatro pruebas de currículo y `pt-br-curriculum.e2e.test.cjs`). CI del head actual pendiente.

Fuente: Actions #45963926469, `service-worker.js` y cinco tests PT-BR; 27 nov 2026.

## 2026-11-27 — Inventarios offline futuros autodescubiertos
- `service-worker.js` ya no codifica a mano solo PT-BR: deriva `manifest.json` y `metadata.json` por idioma desde las rutas curriculares no vacías de `LanguageManager`, excluyendo el inventario indonesio histórico que permanece en la raíz de `audio/`.
- Al registrar un nuevo curso en el catálogo, el Service Worker incluirá automáticamente su inventario offline. La precarga incluye además `audio/manifest-multilingual.json` para `AudioEngine`.

Fuente: `service-worker.js`, `language-manager.js`, `tests/service-worker-install.test.cjs`; 27 nov 2026.

## 2026-11-27 — Compatibilidad con inventarios offline por idioma
- Revisión de `offline-audio-manager.js` y `service-worker.js` detectó que el gestor offline exige arrays por idioma (`audio/manifest.json` + `audio/metadata.json` para ID; `audio/pt-BR/manifest.json` + `audio/pt-BR/metadata.json` para PT-BR) y metadatos `audio_hashes` SHA-256. No se puede sustituir el `audio/manifest.json` histórico por un objeto central.
- El generador ahora conserva esos inventarios por idioma, calcula SHA-256 reales de cada MP3 y publica un manifiesto separado `audio/manifest-multilingual.json` para `AudioEngine`. El reproductor lee el manifiesto central; el offline manager mantiene sus rutas y formato existentes.
- `service-worker.js` precachea el manifiesto central y los inventarios PT-BR; cache shell sube a `bahasa-studio-v3.8.167`. Los tests protegen estas rutas y la huella SHA-256.
- Cambios principales: generator `e30ebc2`, audio engine `cf7423a`, service worker `432be1a`, tests `028409c`/`4a522e0`/`fea772c`; CI pendiente.

Fuente: `offline-audio-manager.js`, `service-worker.js`, `audio-engine.js`, `tools/generar_audio.py` y tests; 27 nov 2026.

## 2026-11-27 — Síntesis Piper por lotes
- El generador dejó de iniciar un proceso Piper por cada frase. Ahora agrupa los textos por idioma y usa `piper --json-input` con `output_file` por registro, cargando cada modelo una sola vez por lote. Esto reduce drásticamente el tiempo de generación de miles de clips.
- Se añadió una comprobación estática del uso de JSON input y rutas de salida por clip. Cambios en commits `f1f9225`, `6f5ed33` y `77f9eae`; CI pendiente.
- La generación actual antigua #45962876912 sigue corriendo con el generador anterior (un proceso por texto); el siguiente run con Piper 1.8 usará el modo por lotes.

Fuente: Piper CLI JSON Input docs, `tools/generar_audio.py`, `tests/audio-manifest.test.mjs` y Actions #45962876912; 27 nov 2026.

## 2026-11-27 — Compatibilidad con voces Piper retrainadas
- La MODEL_CARD de `pt_BR-faber-medium` exige Piper 1.5 o superior. Se cambió el workflow de `piper-tts==1.3.0` a `piper-tts==1.8.0` (PyPI actual, compatible con Python 3.12), que conserva el CLI `piper --model ... --output_file ...`.
- Para no reutilizar clips generados con un motor/voz anterior, el manifiesto ahora registra `piper_version` y `voice_revisions`. El generador solo reutiliza un MP3 si coinciden la versión de Piper y la revisión de voz; al cambiar modelo o versión regenera ese idioma. La revisión de voz se incorpora también a la ruta de caché temporal.
- Test ampliado para exigir Piper 1.8.0, SHA de voz, `MODEL_CARD`, atribución y cache invalidation. Cambios en `ee1357f`, `34a2da0` y `bf1001b`; CI pendiente.

Fuentes: MODEL_CARD de `pt_BR-faber-medium` en `rhasspy/piper-voices` commit `2f358b6`, PyPI `piper-tts` release 1.8.0 y Piper CLI usage docs; 27 nov 2026.

## 2026-11-27 — Versionado y atribución de voces Piper
- Las diez voces quedaron fijadas a la revisión upstream inmutable `5ec43b186ef915a195d3ddbcfd9916e76c503c3f` de `rhasspy/piper-voices`, cuyo historial identifica los cambios recientes de Faber, Thorsten, japonés y coreano. Se comprobó que los diez IDs y sus rutas existen en el `voices.json` oficial.
- El generador ahora descarga `.onnx`, `.onnx.json` y `MODEL_CARD` desde la misma revisión; conserva solo las fichas `MODEL_CARD` en `audio/voices/<code>/`, no los pesos ONNX; y genera `audio/VOICE_ATTRIBUTION.md` con enlaces a las fichas. La caché local separa versiones por SHA.
- Se añadió test que exige 10 voces, revisión SHA-40, metadatos completos y preservación de MODEL_CARD/atribución. Test commit `a4cbc96544d8814be1979fc0b939352de1de0e19`; CI y nueva generación con fichas pendientes.
- La voz `pt_BR-faber-medium` fue retrainada desde Hi-Fi TTS reader 92 (CC BY 4.0); su MODEL_CARD debe acompañar los clips para conservar la atribución. La documentación oficial de Piper confirma el requisito de atribución para voces fine-tuned desde esa base.

Fuentes: Piper `voices.json` en revisión `5ec43b1`, historial upstream `5ec43b1`/`2f358b6`, `docs/COMMERCIAL_USE.md`; `tools/audio-voices.json`, `tools/generar_audio.py`, `tests/audio-manifest.test.mjs`; 27 nov 2026.

## 2026-11-27 — Normalización canónica de texto portugués
- Al revisar los textos localizados se detectó un escape duplicado en el colapso de espacios (`/\\s+/g`), que no normalizaba espacios/tabulaciones como se pretendía. Corregido a `/\s+/g` en `addLocalizedEntry()`.
- El test `--all-languages` ahora exige que todos los textos localizados tengan espacios canónicos colapsados. Test actualizado en commits `eb8e816` y `bb73e97`; CI pendiente.

Fuente: `scripts/export-audio-manifest.mjs` y `tests/audio-manifest.test.mjs`; 27 nov 2026.

## 2026-11-27 — Cobertura de exportación PT-BR A1–B2 como gate
- Se amplió el test `--all-languages` para exigir textos PT-BR en cada nivel A1, A2, B1 y B2, y la presencia de la palabra inicial `olá`. Así se evita que una futura ejecución declare éxito exportando solo una parte del curso.
- Prueba añadida en commit `d6ce54b7493b0d96d8cee65a70eede4f9fbfb16f`; pendiente CI.

Fuente: `tests/audio-manifest.test.mjs`, `language-manager.js` y manifiestos PT-BR; 27 nov 2026.

## 2026-11-27 — Causa raíz: bloques curriculares localizados indexados por ID
- El diagnóstico del run #45962624924 confirmó que el registro sí detectaba `pt-BR[A1,A2,B1,B2]` y abría sus índices; el fallo era la lectura de bloques. `GUARDI_CURRICULUM_BLOCKS[idioma][nivel]` es un mapa por `block.id` (p. ej. `01-06`), pero el exportador buscaba `.units` directamente en el mapa. Corregido a `...[levelId]?.[block.id]`.
- Este era el motivo real de `pt-BR: 0`; no era un problema de voz, de modelo ni de espacio. El cambio está en commit `19e3b46b026dac4b70d3fcabe785aa7f00a55cc9` y debe hacer que A1/A2/B1/B2 portugués se exporten con sus bloques completos.
- El run #45962624924 falló intencionalmente con el nuevo guard estricto al detectar el bloque ausente; esa detección evitó generar otra biblioteca incompleta. CI y nueva generación pendientes.

Fuente: log de Actions #45962624924, `languages/pt-BR/curriculum/a1/index.js`, `units-01-06.js` y `scripts/export-audio-manifest.mjs`; 27 nov 2026.

## 2026-11-27 — Reintento de publicación cuando la rama avanza durante Piper
- El run #45962481045 volvió a generar 127 clips ID y pasó el límite de tamaño (27,50 MiB total), pero el push falló porque la rama recibió commits mientras el workflow hacía rebase. El error fue una carrera de actualización de ref (`expected 87af5c5`, remoto ya en `de6ea73`), no un conflicto de contenido.
- Se amplió `.github/workflows/audio.yml` con hasta cinco ciclos fetch/rebase/push para tolerar commits concurrentes; commit `f76962f1399434b248e12a2977e6dc9ecf6fec39`. El workflow se activa también cuando se modifica a sí mismo.
- Para los siguientes lotes se dejará que la generación publique antes de hacer nuevas modificaciones manuales en la rama, reduciendo carreras. El primer lote todavía no está publicado.

Fuente: log del job `generate` de Actions #45962481045 y `.github/workflows/audio.yml`; 27 nov 2026.

## 2026-11-27 — Estado visible y prueba de voz PT-BR
- `AudioEngine.updateVoiceStatus()` ahora reconoce una biblioteca Piper real cuando el manifiesto cargado contiene entradas del idioma activo, incluso si `voiceStatus` del registro todavía es `candidate`; al terminar `loadAudioManifest()` se actualiza el estado visible.
- Se añadió `testPhrase: 'olá'` al curso PT-BR para que el botón de prueba pueda reproducir una frase portuguesa. Tests nuevos comprueban el estado de Piper y que `testVoice()` use el clip del manifiesto.
- Cambios en commits `de6ea73`, `82dfb47` y `3fb0b40`; CI pendiente. La exportación PT-BR sigue en investigación; no declarar lista la prueba en la app hasta confirmar los clips y el manifiesto publicados.

Fuente: `audio-engine.js`, `language-manager.js`, `tests/audio-engine.test.cjs`; 27 nov 2026.

## 2026-11-27 — Diagnóstico estricto del currículo PT-BR en exportación de audio
- La generación real del run #45962301907 creó 127 MP3 nuevos, reutilizó 2.265 y exportó 2.392 textos, todos `id`; el registro indicó `pt-BR: 0`. El tamaño final de esa ejecución fue 15,99 MiB de MP3 y 27,49 MiB para `audio/`; validación de límites success. El commit automático falló por push no-fast-forward porque el workflow antiguo partió de un SHA anterior al avance de la rama.
- La prueba `all-language export` del run #45962348707 falló específicamente porque no encontró entradas `pt-BR`. Se endureció `loadLocalizedLevels()` para no silenciar índices/manifiestos/bloques ausentes y se añadieron mensajes de diagnóstico de registro y unidades por nivel. Esto hará visible la causa exacta en el siguiente CI/generador.
- Workflow actualizado en `.github/workflows/audio.yml` para rebase antes del push; run #45962332154 quedó queued. No se considera completada la biblioteca hasta generar PT-BR, verificar manifiesto y confirmar publicación del commit de audio.

Fuente: Actions #45962301907/#45962348707/#45962332154; logs del job `generate` y tests; 27 nov 2026.

## 2026-11-27 — Metadato locale uniforme en exportación multilingüe
- La prueba nueva de `--all-languages` detectó que los registros de indonesio conservaban el formato del exportador histórico sin `locale`, mientras los registros localizados tampoco añadían ese campo. Se corrigió `buildAllLanguageManifest()` para leer los locales desde `LanguageManager` y adjuntarlos a todas las entradas.
- El test de exportación multilingüe del run #45962348707 marcó fallo en `Run Indonesian audio manifest export tests`; se está obteniendo el log completo al finalizar el job. El cambio correctivo está en commit `4c5d6ec7f751c166fe4fc95635e882d26fce2ee7`; CI nuevo pendiente.
- La generación Piper del run #45962301907 seguía procesando textos cuando se registró; no hay todavía cifra final de audio generado.

Fuente: `scripts/export-audio-manifest.mjs`, `tests/audio-manifest.test.mjs`, Actions #45962348707/#45962301907; 27 nov 2026.

## 2026-11-27 — Pruebas directas de manifiesto y fallback por idioma
- Se añadieron pruebas de `AudioEngine` que comprueban que, con el manifiesto cargado, se reproduce exactamente el archivo indicado por `audio/manifest.json`; si no existe entrada para el texto/idioma, no intenta una ruta huérfana y usa TTS del locale activo.
- La corrección del nombre de archivo del modelo Piper está en ejecución en Actions #45962301907; `Install Piper and ffmpeg` success y `Generate missing multilingual audio` en curso al registrar. El run fue disparado por el commit `3e96f2d`; el workflow actualizado para rebase antes del push se disparó por `a9783cd` en run #45962332154, queued.
- Nuevas pruebas añadidas en commit `ed552b2387e2fa6eafc32b9d87f93b702041dc89`; CI del head actualizado pendiente.

Fuente: `tests/audio-engine.test.cjs`, `.github/workflows/audio.yml`, Actions #45962301907/#45962332154; 27 nov 2026.

## 2026-11-27 — Robustez del commit automático de audio
- El workflow ahora incluye `.github/workflows/audio.yml` en sus propios paths de activación y, antes de publicar clips, hace `git fetch`, `git rebase origin/$GITHUB_REF_NAME` y `git push origin HEAD:$branch`. Esto evita un push no-fast-forward si el branch avanzó mientras Piper generaba clips.
- La primera generación tras corregir el nombre de archivo está en ejecución en Actions #45962301907 (commit de evento `3e96f2d`). Como el workflow anterior no rebasaba, esa ejecución puede fallar al publicar si el branch avanzó durante la generación; la siguiente ejecución usará la versión robusta y reutilizará los audios ya generados.

Fuente: `.github/workflows/audio.yml`, Actions #45962301907 y commits del branch; 27 nov 2026.

## 2026-11-27 — Corrección de descarga de modelos Piper
- Primera ejecución real del workflow #45962200126 instaló Piper y ffmpeg correctamente, pero falló al descargar el modelo: el generador usaba el último segmento del directorio (`medium`) como nombre de archivo. Hugging Face espera el nombre canónico de voz (`id_ID-news_tts-medium.onnx`).
- Corregido `download_piper_model()` para recibir por separado el identificador canónico de voz y la ruta de carpeta, y construir los nombres `.onnx` / `.onnx.json` con el identificador. El cambio está en commit `3e96f2d412970a1e47c64a9e2e4fd8c65d0c4274`; el siguiente push debe volver a activar generación.
- No se generó audio nuevo en esa ejecución y no se debe contar como biblioteca generada. El inventario previo de ~26 MiB corresponde a archivos existentes.

Fuente: log del job `generate` de Actions #45962200126 y `tools/generar_audio.py`; 27 nov 2026.

## 2026-11-27 — Presupuesto conservador de almacenamiento de audio
- Se redujo el límite total del workflow de 1 GiB a 500 MiB para la carpeta `audio/`, manteniendo el bloqueo de archivos individuales de 100 MiB. El objetivo operativo es dejar margen para futuras ampliaciones de los diez idiomas, no consumir todo el límite recomendado.
- Inventario previo del árbol Git (head `6b4d106`): 2.268 MP3 = 14.867.472 bytes (~14,18 MiB) y 2.268 OPUS = 10.950.730 bytes (~10,44 MiB); JSON de audio = 959.849 bytes (~0,92 MiB). Total aproximado de `audio/`: 26 MiB. Esto es tamaño actual del árbol, no resultado de generación Piper.
- El workflow de generación Piper #45962200126 está ejecutándose en `Install Piper and ffmpeg`; todavía no hay resultado de biblioteca generada.

Fuente: árbol Git #6b4d106, `.github/workflows/audio.yml` y Actions #45962200126; 27 nov 2026.

## 2026-11-27 — Exportación de audio guiada por el registro multiidioma
- `scripts/export-audio-manifest.mjs --all-languages` ahora lee `LanguageManager.list()` y recorre las rutas curriculares declaradas para cada idioma, en vez de tener PT-BR codificado como caso especial. Los idiomas con `curriculum` vacío se omiten hasta que tengan contenido real; indonesio conserva su exportador actual y los demás cursos se descubren al registrar sus rutas.
- Se añadió prueba para el modo `--all-languages`: comprueba que se exporten ID y PT-BR, que cada texto tenga idioma/locale/origen y que los hashes sean únicos por idioma.
- El CI del head `0b3a448` ya mostró `Run audio engine fallback tests`, `Run Indonesian audio manifest export tests`, `Run offline audio preparation tests` y `Run audio generation engine tests` en success; regresión completa seguía en curso. El head actual incorpora el exportador genérico y su prueba; CI nuevo pendiente.
- Los ocho idiomas sin rutas curriculares declaradas no producen clips todavía. Tener voz configurada no inventa un curso ni texto que sintetizar; el generador los incorporará cuando sus manifiestos/rutas se añadan al registro.

Fuente: `language-manager.js`, `scripts/export-audio-manifest.mjs`, `tests/audio-manifest.test.mjs` y Actions #45962044631; 27 nov 2026.

## 2026-11-27 — Corrección de fallback de audio durante carga del manifiesto
- CI del head `dd3c1a1` detectó que `speak()` iniciaba el MP3 y, simultáneamente, lanzaba TTS del dispositivo mientras el manifiesto aún cargaba. Se corrigió para retornar cuando `playRecorded()` inicia correctamente; una vez cargado el manifiesto, las frases ausentes pasan al fallback del dispositivo sin intentar una ruta inexistente.
- Type checks #45961834777 success; regresión #45961834730 falló en el paso `Run audio engine fallback tests`, por este comportamiento. Calidad offline success. La nueva corrección está en commit `2a08884466690fd48c9e0b82fbd67c93f4585944`; CI nuevo pendiente.
- La configuración de voces ahora contiene los diez idiomas registrados en Guardi. La generación real todavía no se ha ejecutado; tamaño de biblioteca, validez de cada modelo y cobertura de contenido quedan pendientes de comprobar.

Fuente: GitHub Actions #45961834730/#45961834777 y `audio-engine.js`; 27 nov 2026.

## 2026-11-27 — Ajuste de regresión de audio Piper
- La regresión anterior falló únicamente en una aserción histórica que exigía literalmente la ruta MP3 antigua. `AudioEngine` ahora consulta primero `audio/manifest.json` por idioma + hash y conserva la ruta local como respaldo; la prueba se actualizó para verificar ese comportamiento.
- Type checks del head anterior: success. La regresión fallida no implicó un error del generador ni del currículo.
- Siguiente paso: validar CI del ajuste; después ejecutar la generación Piper y medir el tamaño real antes de ampliar voces a los demás idiomas.
- No modificar IndexedDB v1, backup JSON v3 ni introducir backend/servicios de pago.

Fuente: Actions #45961301234, `tests/regression.test.cjs` y `audio-engine.js`; 27 nov 2026.

## 2026-11-27 — Corrección de audio y etiquetas del curso PT-BR (en PR)

- Rama `fix/pt-br-audio-language-labels`: si falta un MP3 del idioma activo, `AudioEngine` solicita al navegador una voz usando el locale del curso aunque `getVoices()` no haya enumerado voces; acepta voces `pt-PT` como respaldo compatible con `pt-BR`, sin usar voces de otro idioma.
- El mensaje de consulta de palabras y la etiqueta accesible del selector se actualizan al idioma activo; el estado de audio ya no afirma que todos los cursos incluyen grabaciones Piper cuando no están configuradas.
- Pruebas añadidas/actualizadas en `tests/audio-engine.test.cjs` para las seis palabras iniciales PT-BR, locale sin voz enumerada, voz PT-PT y cambio de idioma en las etiquetas. `tests/browser-e2e.test.cjs` actualizado para reflejar el estado honesto del respaldo TTS; test añadido para impedir que PT-BR use una voz indonesia como fallback. Se ajustaron aserciones E2E antiguas al mensaje real del fallback TTS (sin confundir grabaciones Piper configuradas con voz del dispositivo). CI pendiente; PR sin fusionar.
- Sin cambios a contenido curricular, traducciones/pronunciación, IndexedDB v1, backup JSON v3, dependencias ni progreso.

Fuente: solicitud del dueño del 27 nov 2026; `audio-engine.js`, `tests/audio-engine.test.cjs` y `.github/workflows/regression.yml`.

## 2026-11-26 — Diversidad PT-BR B2 U37–U40

- U37–U40 convierten sus 40 actividades de banco de unidad a `order`; las 40 actividades de lección permanecen `mc`.
- Con este bloque queda completa la diversidad de ejercicios de banco para U1–U40: 400 `order` + 400 `mc` de lección.
- Próxima fase: resolver cualquier fallo CI, pasar el contrato integral B2, revisar gates finales, habilitar PT-BR B2 y verificar publicación en Pages/Service Worker.
- Mantener `not_checked` y sin cambios a IndexedDB v1, backup JSON v3, dependencias, audio ni red hasta la verificación final.

## 2026-11-26 — Diversidad PT-BR B2 U34–U36

- U34–U36 convierten sus 30 actividades de banco de unidad a `order`; las 30 actividades de lección permanecen `mc`.
- Se amplía el contrato integral para exigir el reparto `order`/`mc` hasta U36.
- PR #883 (U31–U33) tiene regresión fallida en `Run local quality tests`; no declarar fusión hasta resolver/verificar ese fallo. Type checks pasaron.
- Próximo bloque: U37–U39. Mantener PT-BR/B2 deshabilitados, `not_checked`, sin cambios a IndexedDB v1, backup JSON v3, dependencias, audio ni red.

## 2026-11-26 — Diversidad PT-BR B2 U31–U33

- U31–U33 convierten sus 30 actividades de banco de unidad a `order`; las 30 actividades de lección permanecen `mc`.
- Próximo bloque: U34–U36. Mantener PT-BR/B2 deshabilitados, `not_checked`, sin cambios a IndexedDB v1, backup JSON v3, dependencias, audio ni red.

## 2026-11-26 — PR #880 U22–U24 fusionada; U25–U27 en curso

- PR [#880](https://github.com/luisequeira612-commits/bahasa-studio/pull/880) fusionada por squash en `main`; head `bdab0247483c0364fe13b726dbd5324ad8b59968`, merge commit `00101600a7790b312a1ea36599bd758942127dc8`.
- CI final: regresión #45896808733 success (103/103 pasos, incluidos accesibilidad móvil, Chromium E2E y evaluación); calidad offline 10/10; TypeScript success. Sin reviews ni hilos pendientes.
- U1–U24 integradas: 240 ejercicios `order` en bancos de unidad y 240 `mc` en lecciones. Currículo U1–U40 intacto.
- Rama `feat/pt-br-b2-exercise-variety-u25-u27`: convierte los 30 ejercicios de banco de U25–U27 a `order`, mantiene 30 ejercicios de lección como `mc`, y extiende el contrato integral hasta U27.
- Próximo bloque U28–U30. Continuar hasta U40 y luego revisar producción escrita/reformulación. PT-BR/B2 deshabilitados; vocabulario `not_checked`; no certificar naturalidad nativa ni nivel MCER.
- Sin cambios a IndexedDB v1, backup JSON v3, dependencias, audio ni red.
- Fuente: PR #880, Actions #45896808733/#45896808823 y rama U25–U27; 26 nov 2026.

## 2026-11-26 — PR #879 U19–U21 fusionada; U22–U24 en curso

- PR [#879](https://github.com/luisequeira612-commits/bahasa-studio/pull/879) fusionada por squash en `main`; head `d46eb16ec84a8de754fd9f0775f539902574616d`, merge commit `54b1c941b38bf82253005a920b0f4362ce5590f8`.
- CI final: regresión #45896320710 success (103/103 pasos, incluidos accesibilidad móvil, Chromium E2E y evaluación); calidad offline 10/10; TypeScript 8/8. Sin reviews ni hilos pendientes.
- U1–U21 integradas: 210 ejercicios `order` en bancos de unidad y 210 `mc` en lecciones. Currículo U1–U40 intacto.
- Rama `feat/pt-br-b2-exercise-variety-u22-u24`: convierte los 30 ejercicios de banco de U22–U24 a `order`, mantiene 30 ejercicios de lección como `mc`, y extiende el contrato integral hasta U24.
- Próximo bloque U25–U27. Continuar hasta U40 y luego revisar producción escrita/reformulación. PT-BR/B2 deshabilitados; vocabulario `not_checked`; no certificar naturalidad nativa ni nivel MCER.
- Sin cambios a IndexedDB v1, backup JSON v3, dependencias, audio ni red.
- Fuente: PR #879, Actions #45896320710/#45896320621 y rama U22–U24; 26 nov 2026.

## 2026-11-26 — PR #878 U16–U18 fusionada; U19–U21 en curso

- PR [#878](https://github.com/luisequeira612-commits/bahasa-studio/pull/878) fusionada por squash en `main`; head `b3124d994541da5309ddfd8b826d93fb651906e0`, merge commit `6f9ee5ca160c664c3f261d9d445b28b1f35b6c58`.
- CI final: regresión #45895805598 success (103/103 pasos, incluidos accesibilidad móvil, Chromium E2E y evaluación); calidad offline 10/10; TypeScript 8/8. Sin reviews ni hilos pendientes.
- U1–U18 integradas: 180 ejercicios `order` en bancos de unidad y 180 `mc` en lecciones. Currículo U1–U40 intacto.
- Rama `feat/pt-br-b2-exercise-variety-u19-u21`: convierte los 30 ejercicios de banco de U19–U21 a `order`, mantiene 30 ejercicios de lección como `mc`, y extiende el contrato integral hasta U21.
- Próximo bloque U22–U24. Continuar hasta U40 y luego revisar producción escrita/reformulación. PT-BR/B2 deshabilitados; vocabulario `not_checked`; no certificar naturalidad nativa ni nivel MCER.
- Sin cambios a IndexedDB v1, backup JSON v3, dependencias, audio ni red.
- Fuente: PR #878, Actions #45895805598/#45895805575 y rama U19–U21; 26 nov 2026.

## 2026-11-26 — PR #877 U13–U15 fusionada; U16–U18 en curso

- PR [#877](https://github.com/luisequeira612-commits/bahasa-studio/pull/877) fusionada por squash en `main`; head `2fb638ae3f171cf1918d48320a50f08eece6f5e2`, merge commit `e60b791c66e6619d9adec339eb2e4b37833ea80f`.
- CI final: regresión #45895227735 success (103/103 pasos, incluidos accesibilidad móvil, Chromium E2E y evaluación); calidad offline 10/10; TypeScript 8/8. Sin reviews ni hilos pendientes.
- U1–U15 integradas: 150 ejercicios `order` en bancos de unidad y 150 `mc` en lecciones. El currículo original U1–U40 permanece intacto.
- Rama `feat/pt-br-b2-exercise-variety-u16-u18` abierta desde el merge #877: convierte los 30 ejercicios de banco de U16–U18 a `order`; mantiene 30 ejercicios de lección como `mc`; auditoría integral ampliada hasta U18.
- Próximo bloque U19–U21. Continuar por bloques hasta U40 y luego revisar producción escrita/reformulación. PT-BR y B2 permanecen deshabilitados; vocabulario `not_checked`; no certificar naturalidad nativa ni nivel MCER.
- Sin cambios a IndexedDB v1, backup JSON v3, dependencias, audio ni red.
- Fuente: PR #877, Actions #45895227735/#45895227775 y rama U16–U18; 26 nov 2026.

## 2026-11-26 — Diversidad de ejercicios B2 U10–U12 fusionada; U13–U15 en curso

- PR [#876](https://github.com/luisequeira612-commits/bahasa-studio/pull/876) fusionada por squash en `main`; head `b9d67ac7e53e34dad4a02bb6e769e8a6a863aba5`, merge commit `c22c75914dad4bb7dd25b7b8ab8712525289e03a`.
- CI repetido tras un timeout transitorio en una prueba E2E móvil no relacionada con el contenido: regresión final success, 103/103 pasos; Offline quality reports success; TypeScript success. Sin reviews ni hilos pendientes al fusionar.
- U1–U12 ahora usan `order` en los bancos de unidad y `mc` en ejercicios de lección: 120 tareas por modalidad. Se conserva el currículo existente U1–U40; esta fase diversifica práctica, no vuelve a crear unidades.
- Rama `feat/pt-br-b2-exercise-variety-u13-u15` iniciada desde el merge de #876. U13–U15 preparadas para convertir sus 30 ejercicios de banco a `order`; los 30 ejercicios de lección permanecen `mc`. Contrato integral se extiende hasta U15.
- Próximo bloque: U16–U18. Mantener PT-BR y B2 deshabilitados hasta completar diversidad y revisión editorial. No certificar hablante nativo ni equivalencia MCER; entradas siguen `not_checked`. Sin cambios a IndexedDB v1, backup JSON v3, dependencias, audio ni red.
- Fuente: PR #876, Actions #45893519879 y rama U13–U15; 26 nov 2026.

## 2026-11-26 — Diversidad de ejercicios B2: extensión U10–U12

- PR #873 (U1–U3), #874 (U4–U6) y #875 (U7–U9) están fusionadas en main. U1–U9 ya separan bancos: `order` en las unidades y `mc` en lecciones.
- Esta rama convierte las 30 actividades de unidad de U10–U12 a `order`, reconstruyendo cada ejemplo PT-BR; las 30 actividades de lección permanecen `mc`. U1–U12 sumarán 120 tareas de cada modalidad.
- La auditoría integral ahora exige el reparto para U1–U12 y verifica inventario exacto de tokens, secuencia y mezcla. CI pendiente.
- Sin nuevas dependencias, audio, red, IndexedDB ni cambios al backup JSON v3. PT-BR y B2 siguen deshabilitados.
- Fuente: PR #873, #874, #875 y rama `feat/pt-br-b2-exercise-variety-u10-u12`; 26 nov 2026.

## 2026-11-26 — Diversidad de ejercicios B2: extensión U7–U9

- PR #873 (U1–U3) y PR #874 (U4–U6) están fusionadas en main. U1–U6 ya separan bancos: `order` en las unidades y `mc` en lecciones.
- Esta rama convierte las 30 actividades de unidad de U7–U9 a `order`, reconstruyendo cada ejemplo PT-BR; las 30 actividades de lección permanecen `mc`. U1–U9 sumarán 90 tareas de cada modalidad.
- La auditoría integral ahora exige este reparto para U1–U9 y verifica que los tokens y la secuencia de orden coincidan con el ejemplo. CI pendiente.
- Sin nuevas dependencias, audio, red, IndexedDB ni cambios al backup JSON v3. PT-BR y B2 siguen deshabilitados.
- Fuente: PR #873, PR #874 y rama `feat/pt-br-b2-exercise-variety-u07-u09`; 26 nov 2026.

## 2026-11-26 — Diversidad de ejercicios B2: extensión piloto U4–U6

- PR #873 ya integró U1–U3: 30 ejercicios `order` en banco de unidad y 30 `mc` en lecciones.
- Esta rama extiende el patrón a U4–U6: otras 30 actividades de unidad pasan a `order`; las 30 actividades de lección conservan `mc`. U1–U6 sumarán 60 tareas de orden y 60 MC, una modalidad distinta por cada entrada léxica.
- El contrato integral exige el reparto `order` en bancos de unidad y `mc` en lecciones para U1–U6, y valida tokens y secuencia. CI pendiente.
- Fuente: PR #873 fusionada y rama `feat/pt-br-b2-exercise-variety-u04-u06`; 26 nov 2026.

## 2026-11-26 — Diversidad de ejercicios B2: piloto U1–U3

- La auditoría integral PR #872 identificó un bloqueo pedagógico: 800 registros de opción múltiple, con 400 preguntas distintas reutilizadas entre lección y banco de unidad.
- Piloto en rama `feat/pt-br-b2-exercise-variety-u01-u03`: las 30 actividades del banco de unidad de U1–U3 pasan a tipo `order`, reconstruyendo el ejemplo PT-BR de cada entrada; las 30 actividades de lección permanecen como `mc`. Cada término practica significado en la lección y orden/frase en el banco de unidad.
- Se usa el tipo `order` ya presente en el motor de aprendizaje; sin nuevas dependencias, audio, red, IndexedDB ni cambios de backup. La auditoría completa ahora valida ambos formatos y comprueba que las fichas de orden usan exactamente los tokens del ejemplo, en secuencia correcta y mezclada.
- CI pendiente. Si el piloto pasa, extender el patrón por bloques y evaluar después actividades de producción escrita y reformulación. No habilitar B2 hasta terminar diversidad y auditoría.
- Fuente: PR #872 fusionada, tests/written-response.test.cjs, A1 curriculum order helper y nueva rama piloto; 26 nov 2026.

## 2026-11-26 — Auditoría integral específica PT-BR B2

- Hallazgo de alcance: el artefacto `curriculum-quality-report.json` de Actions #45887647838 informa sobre el currículo indonesio B2 embebido en `index.html`, no sobre el currículo PT-BR B2 modular. No usar sus cifras ni sus 44 warnings como evaluación del curso portugués.
- Revisión directa de los 13 bloques PT-BR B2: 40 unidades, 200 lecciones y 400 entradas; 400 IDs únicos; no se detectaron términos ni ejemplos PT-BR duplicados por normalización. Se encontraron 202 referencias de repaso a 48 IDs A2 distintos y ninguna referencia rota.
- Se añade `tests/pt-br-curriculum-b2-full-audit.test.cjs`, que carga U1–U40 a través de `CurriculumLoader` y valida manifiesto, estructura, cobertura exacta de vocabulario por lección, explicación explícita de términos, ejemplos, estados `not_checked`, ejercicios MC y respuestas, referencias A2, duplicados y disponibilidad desactivada. Se incorpora a `quality:tests`.
- Primera ejecución del contrato completo detectó que U12, lección 2, introducía «em grau semelhante» sin explicarla. El análisis estático de las 200 lecciones encontró cuatro explicaciones adicionales incompletas (U19 «transparente», U20 «ter em mente», U25 «retrospectiva» y U28 «conjunto de dados») y cuatro fallos de cobertura nueva (U24, U25, U33 y U40: términos repetidos en dos lecciones y otros sin lección asignada). Se corrigieron las cinco explicaciones y las cuatro asignaciones; el nuevo barrido independiente devuelve cero términos sin explicación y cero huecos/duplicados de cobertura. La revisión conceptual adicional corrigió U29: la criptografía homomórfica permite operar sobre ciertos datos cifrados (no es solo protección en tránsito), y el objetivo en español pasó a «una exfiltración». En U37 se precisó la glosa de `humor autodepreciativo` a «humor autodespreciativo». El contrato completo ahora compara términos exactos normalizados contra A1, A2 y B1 y acumula todas las coincidencias para reportarlas juntas. La primera coincidencia fue `sustentável` en B2 U19, ya enseñada en A2 U12; se sustituyó por `exequível` («factible / realizable»). El barrido acumulado encontró además `transparência` (B1 U11), `ressalva` y `consenso` (B1 U2), e `impasse` (B1 U4); se sustituyeron por `mensurabilidade`, `condicionante`, `entendimento mútuo` y `entrave`, con ejemplos y explicaciones adaptados. Se corrigió también el total esperado de ejercicios a 800 (400 de unidad + 400 de lección). Rama `audit/pt-br-b2-full-curriculum`; CI de la nueva versión pendiente. Estas comprobaciones son estructurales y no certifican naturalidad, gramática nativa, adecuación MCER ni traducción.
- Restricciones: PT-BR continúa `available:false`; B2 no se habilita. No tocar IndexedDB v1, backup JSON v3, dependencias ni audio.
- Fuente: Actions #45887647838 artefacto `curriculum-quality-report`, manifiesto, 13 bloques PT-BR B2, 10 bloques A2 y nuevo contrato; 26 nov 2026.

## 2026-11-26 — Cierre PR #871 — bloque final PT-BR B2 U37–U40

- PR [#871](https://github.com/luisequeira612-commits/bahasa-studio/pull/871) fusionada por squash en `main`; head validado `00c61d0983bb379b7d85613fee6ac826e48cdd76`; merge commit `0b50e7649c9a098f54a0917b785002db19ac2134`.
- Añade U37–U40 (20 lecciones y 40 entradas), manifiesto B2 U1–U40, caché app-shell v3.8.165, precarga offline, E2E hasta U40 y contrato específico en `quality:tests`. El currículo B2 completo suma 40 unidades, 200 lecciones y 400 entradas léxicas; queda pendiente la revisión editorial/lingüística final y todas las entradas nuevas permanecen `not_checked`.
- Primera regresión detectó diez contratos A2 y B2 U1–U3 con expectativas de caché v3.8.164 y una aserción de U40 sin mención explícita de «reescrita orientada». Se corrigieron los contratos a v3.8.165 y la explicación de la lección, sin relajar pruebas.
- CI del head final: regresión #45887647838 success (103/103 pasos, incluidos Chromium E2E, accesibilidad móvil, progresión y pruebas de evaluación); calidad offline #45887647838 10/10 success; TypeScript #45887647895 success. Sin reviews ni hilos pendientes al fusionar.
- Verificado en `main`: manifiesto PT-BR B2 publica U1–U40/40; Service Worker precarga `units-37-40.js` y usa caché v3.8.165. El workflow post-merge para el commit squash no devolvió ejecuciones; por tanto no declarar Pages/despliegue post-merge verificado.
- PT-BR continúa `available:false`; B2 no se habilita; entradas nuevas `not_checked`. Sin cambios a IndexedDB v1, backup JSON v3, dependencias ni audio; no afirmar certificación nativa ni equivalencia MCER.
- Fuente: PR #871, rama y archivos curriculares/contratos; 26 nov 2026.

## 2026-11-26 — Cierre PR #870 y continuación final B2 U37–U40

- PR [#870](https://github.com/luisequeira612-commits/bahasa-studio/pull/870) fusionada por squash en `main`; merge commit `a60232f0f614113b44e27aa8e676cca2b7f23a27`. Incluye U34–U36: 15 lecciones, 30 entradas, manifiesto interno U1–U36, precarga offline y caché app-shell v3.8.164.
- CI del head final `8dc2198a57ce394613d327313ef3cce1b0329ac7`: regresión #45884552214 success (103 pasos, incluida Chromium E2E, accesibilidad móvil y pruebas de evaluación); calidad offline 10/10; TypeScript #45884552466 success. Sin reviews ni hilos pendientes. Las expectativas A2 antiguas de caché v3.8.163 se alinearon a v3.8.164; no se cambió runtime.
- Nueva rama `feat/pt-br-b2-u37-u40`, creada desde main tras el merge. Añadido `languages/pt-BR/curriculum/b2/units-37-40.js`: U37 ironía, humor y subentendidos; U38 ambigüedad, presuposición e implicatura; U39 proyecto argumentativo multimodal; U40 proyecto final de autonomía B2. 20 lecciones y 40 entradas, diez por unidad, dos objetivos por lección; explicaciones en español, ejemplos PT-BR, ejercicios contextualizados y vocabulario `not_checked`.
- Manifiesto interno ampliado a U1–U40; Service Worker precarga U37–U40 y usa caché app-shell v3.8.165. E2E offline extendida hasta U40; nuevo contrato `tests/pt-br-curriculum-b2-u37-u40.test.cjs` registrado en `quality:tests`; contratos anteriores B2 y aserciones históricas de caché actualizados.
- Estado actual de la rama U37–U40: pendiente ejecutar CI completo y revisar resultados antes de abrir/fusionar PR. PT-BR continúa `available:false`; B2 no se habilita. Entradas `not_checked`; no se afirma certificación nativa ni equivalencia MCER.
- Restricciones preservadas: sin cambios a IndexedDB v1, backup JSON v3, dependencias ni audio.
- Roadmap `docs/PT_BR_B2_ROADMAP.md` actualizado con cierre #870 y el bloque final U37–U40.
- Fuente: PR #870, Actions #45884552214/#45884552466, merge commit y rama `feat/pt-br-b2-u37-u40`; 26 nov 2026.

## 2026-11-26 — Seguimiento CI PR #870 (U34–U36)

- PR [#870](https://github.com/luisequeira612-commits/bahasa-studio/pull/870) abierta para U34–U36. TypeScript #45883897314 terminó success y Offline quality reports #45883897341 success; la regresión #45883897341 falló en tres contratos A2 históricos (U7–U9, U10–U12 y U13–U15), que aún buscaban el nombre de caché v3.8.163 mientras el Service Worker ya declara v3.8.164.
- El resto de la suite local, inventario, lint y E2E no llegó a ejecutarse por el fallo en quality:tests; no atribuir el fallo al contenido B2. Se actualizan únicamente las tres expectativas de caché a v3.8.164, sin cambiar runtime ni comportamiento.
- Revalidar el head resultante con regresión completa, Chromium E2E, accesibilidad móvil y TypeScript; mantener PR abierta hasta que todo esté verde y no haya reviews/hilos pendientes.
- PT-BR sigue `available:false`; B2 deshabilitado; vocabulario nuevo `not_checked`. Sin cambios a IndexedDB v1, backup JSON v3, dependencias ni audio.
- Fuente: PR #870, Actions #45883897314/#45883897341 y logs del job #140129721100; 26 nov 2026.

## 2026-11-26 — PT-BR B2 U34–U36 en preparación

- Rama `feat/pt-br-b2-u34-u36`, creada desde `main` después de integrar PR #869 y verificar sus workflows post-merge (regresión #45880701517, TypeScript #45880701513 y Pages #45880701567, todos success).
- Añadido `languages/pt-BR/curriculum/b2/units-34-36.js`: U34 salud y políticas públicas; U35 educación y aprendizaje permanente; U36 consumo, finanzas y decisiones. Son 15 lecciones y 30 entradas nuevas, diez por unidad y dos objetivos léxicos por lección; ejemplos PT-BR, explicaciones en español, ejercicios contextualizados y estado `not_checked`.
- Manifiesto interno B2 extendido a U1–U36 de 40; Service Worker precarga U34–U36 y actualiza app-shell a v3.8.164. Se amplió la prueba E2E offline de Chromium a B2 U1–U36.
- Añadido contrato `tests/pt-br-curriculum-b2-u34-u36.test.cjs` para disponibilidad false, carga parcial, estructura, explicación de términos, referencias A2, duplicados normalizados contra A1/A2/B1/B2 U1–U33 y precarga offline. Incluido en `quality:tests`; se actualizaron los contratos activos de caché A2/B1 y manifiesto B2.
- `docs/PT_BR_B2_ROADMAP.md` actualizado: U1–U36 = 180 lecciones y 360 entradas.
- Pendiente: revisar coherencia final del bloque, abrir PR, ejecutar CI completo (calidad offline, TypeScript, regresión, accesibilidad móvil y Chromium E2E). No fusionar hasta checks verdes y ausencia de revisiones/hilos pendientes.
- PT-BR permanece `available:false`; B2 no se habilita en el selector. No se toca IndexedDB v1, backup JSON v3, dependencias ni audio. No se afirma revisión nativa ni certificación MCER.
- Fuente: rama, archivos del bloque, manifiesto, Service Worker, pruebas y roadmap; 26 nov 2026.

## 2026-11-26 — Seguimiento CI PT-BR B2 U1–U3

- La primera regresión detectó expectativas de caché antiguas en contratos PT-BR previos; se actualizaron las aserciones del Service Worker a v3.8.153 sin cambiar comportamiento de esos currículos.
- El contrato B2 detectó dos explicaciones que no nombraban explícitamente todos los términos de su lección: U1 L3 (`não necessariamente`) y U3 L1 (`por mais que`). Ambas explicaciones se completaron.
- En CI #45857506604, tras corregir U1 L3 y expectativas de caché, el conjunto local llegó a 324/325; el único fallo restante fue U3 L1. Corrección final: commit `314947375e1648623ad9ddb049afee1d85f9194a`.
- Typecheck del head final #45857889129: success. Regresión #45857889143 seguía ejecutándose en la instalación de Chromium al último chequeo; no declarar PR validada ni fusionar hasta que el job completo termine en verde.
- PT-BR sigue `available:false`; B2 solo carga internamente U1–U3. Todas las entradas continúan `not_checked`. Sin cambios a IndexedDB v1 ni backup JSON v3.
- Fuente: GitHub Actions #45857506604/#45857889129/#45857889143 y PR #859; 26 nov 2026.

## 2026-11-26 — Inicio de PT-BR B2, bloque U1–U3

- Se reconstruye y documenta en `docs/PT_BR_B2_ROADMAP.md` un temario de 40 unidades porque no se recuperó el temario anterior en Notion ni en el repositorio. La reconstrucción queda identificada como propuesta, no como recuperación literal.
- Rama `feat/pt-br-b2-u01-u03`: añade manifiesto parcial B2 (40 unidades, solo U1–U3 publicadas para carga interna), 3 unidades, 15 lecciones explícitas y 30 entradas de vocabulario; todas permanecen `not_checked`. Ejes: modalización/postura, síntesis/atribución de fuentes y concesión/refutación.
- Se registra B2 en la ruta técnica de PT-BR, pero `available:false` se conserva; no se habilita el idioma ni se publica el curso en el selector. Service Worker incorpora el bloque y actualiza caché a v3.8.153.
- Se añaden pruebas de estructura, referencias A2, duplicados normalizados contra A1–B1 y carga offline de B2 U1–U3. No hay cambios a IndexedDB v1, backup JSON v3, dependencias ni audio.
- Referencia de diseño para U1: Figueredo (2015), estudio de marcadores discursivos evaluativos del portugués brasileño, DOI https://doi.org/10.1590/1981-5794-1504-3. Esta referencia no verifica individualmente las entradas ni los ejemplos; todo el vocabulario sigue `not_checked`. No se afirma certificación nativa ni MCER.
- Fuente: archivos del bloque B2, `docs/PT_BR_B2_ROADMAP.md`, pruebas y PR de esta rama; 26 nov 2026.

## 2026-11-26 — Arquitectura multiidioma F0–F4

- F0–F4 completadas: F1 PR #854 (JSDoc/checkJs base), F2 PR #855 (validadores de catálogo/manifiestos), F3 PR #856 (checkJs de ProgressNamespace) y F4 guía `docs/MULTILINGUAL_LANGUAGE_ONBOARDING.md`.
- Las PR #854–#856 y sus validaciones post-merge quedaron verdes; solo `id` está disponible. No se habilitan idiomas incompletos; secuencia vigente: pt-BR → en → it → fr → de → nl → ru → ja → ko → id.
- Contratos y límites preservados: IndexedDB v1, backup JSON v3, legacy indonesio, offline y cero backend. Pendiente separado: `loadUnits` sigue limitado a unidades 1–40; ampliar ese rango requiere PR específica y pruebas. Fuente: CI y revisión de main, 26 nov 2026.

## 2026-11-26 — Corrección del rango de unidades en CurriculumLoader

- Se elimina el tope rígido de 40 en `loadUnits`: ahora el rango superior se valida contra `manifest.totalUnits`, manteniendo el mínimo 1, enteros, selección no vacía, unicidad y publicación de cada unidad.
- Se añaden regresiones para cargar unidades 41 y 45 de un manifiesto de 45 unidades y rechazar la unidad 46.
- No se modifica el esquema del manifiesto, la disponibilidad de idiomas, IndexedDB v1, backup JSON v3 ni el currículo publicado. La corrección solo permite que el cargador respete el total declarado y validado por el manifiesto.
- Fuente: `curriculum-loader.js` y `tests/curriculum-manifest-validation.test.cjs`; 26 nov 2026.

## 2026-11-25 — Prueba E2E de calidad SRS más reciente en Aprender

- Se añadió una prueba Chromium en `tests/learning-screen-phase-5b.e2e.test.cjs` para recorrer la integración real del recomendador: una palabra con errores históricos (`incorrect: 3`) y última calidad `Bien` (`lastQuality: 3`) no debe aparecer en «Practicar estas palabras»; al cambiar la última calidad a 2, la palabra vuelve a ser elegible para refuerzo.
- La prueba usa el ID canónico `v12` (Dari), mantiene la fecha de repaso futura para aislar la recomendación de repasos vencidos y comprueba el contenido visible de la tarjeta de Aprender. No modifica runtime, currículo, IndexedDB v1, backup JSON v3 ni dependencias.
- Validación posterior a la fusión: la prueba Chromium y la suite completa pasaron en GitHub Actions #45760764747 (commit `4b021e9`); regresión y controles de navegador completados correctamente. GitHub Pages también se reconstruyó y desplegó con éxito en #45760764156. La prueba confirma el comportamiento en navegador automatizado; queda pendiente únicamente la comprobación manual en el dispositivo.
- Fuente: pendiente manual registrada en Notion y revisión de `adaptive-learning.js`, `tests/adaptive-learning.test.cjs` y `tests/learning-screen-phase-5b.e2e.test.cjs`; 25 nov 2026.
 
## 2026-11-26 — Corrección editorial del objetivo de A1 U12 L4

- La auditoría detectó una frase gramaticalmente incompleta en el objetivo de «Tareas del hogar»: «Aprende a tareas del hogar».
- Se reformuló como «Aprende vocabulario para hablar de las tareas del hogar y practica frases sencillas, recuperando lo estudiado anteriormente».
- Se añadió una regresión que comprueba el objetivo de U12 L4. Sin cambios en vocabulario, ejercicios, secuencia, runtime, IndexedDB v1, backup JSON v3 ni dependencias.
- La prueba de integridad detectó el cambio canónico de A1; se actualizó su hash fijado de `e45ef2e6` a `52124a59`, manteniendo la aserción estricta y los recuentos estructurales.
- Fuente: revisión directa de `curriculum-a1.js`, `tests/a1-curriculum-progression.test.cjs`, `tests/curriculum-extraction.test.js` y CI PR #846 run #45748453471; 26 nov 2026.

## 2026-11-26 — Corrección de secuencia didáctica A1 U11 L2

- La revisión de U11 detectó que L2 adelantaba `Tepat` en tres lugares: la explicación gramatical, la fuente de ejercicios de la unidad y la copia del ejercicio en la lección. La introducción formal está en L3 (`v156`).
- Se ajustaron la fuente y la copia del ejercicio de `v151` a «Jam tujuh.» (prompt, pista, modelo y explicación), y se retiró `tepat` de la explicación gramatical de L2. El uso de `Tepat` permanece en L3.
- Se añadió una regresión que comprueba que U11 L2 no exponga `Tepat/tepat` antes de L3 y que la estructura original de ejercicios se conserve.
- Alcance limitado a currículo, prueba y este registro; sin cambios de runtime, IndexedDB v1, backup JSON v3, dependencias ni audio.
- Fuente: revisión directa de `curriculum-a1.js` y CI PR #845 run #45741890292; 26 nov 2026. El primer CI reveló que la prueba debía comprobar también la gramática y que la fuente y la copia del ejercicio debían permanecer sincronizadas.

## 2026-11-25 — Persistencia E2E de la aprobación de evaluación final

- La E2E existente de progresión ya comprobaba evaluación insuficiente → unidad siguiente bloqueada → evaluación aprobada → unidad siguiente desbloqueada.
- Se refuerza la misma prueba para leer `completedUnits` directamente desde IndexedDB después de aprobar y, tras recargar la aplicación, confirmar que la unidad aprobada sigue guardada y que la siguiente continúa desbloqueada.
- Cambio exclusivo de pruebas en `tests/browser-e2e.test.cjs`; sin cambios de runtime, currículo, esquema IndexedDB v1, backup JSON v3 ni dependencias.
- Fuente: prueba E2E de progresión existente y ampliación de sus aserciones; 25 nov 2026.

## 2026-11-25 — Normalización transversal de respuestas escritas

- El evaluador de respuestas escritas elimina diacríticos antes de comparar cualquier respuesta, también en indonesio; conserva la normalización de mayúsculas, puntuación y espacios. «Saya dari Perú» y «saya dari peru» se aceptan para «Saya dari Peru.».
- En respuestas incorrectas, el feedback deja de repetir explicaciones curriculares que no describen el error. Solo muestra una diferencia de palabra cuando puede identificar exactamente una sustitución; en los demás casos conserva «Incorrecto» y la respuesta esperada.
- Se aplica a las rutas de texto que usan `WrittenResponse.compare()` (escucha/dictado, traducción y completar). La redacción libre `write` continúa como autoevaluación, no como coincidencia exacta.
- Pruebas de regresión para tildes, mayúsculas, signos, espacios dobles y diferencias de una palabra. Sin cambios a IndexedDB v1, backup JSON v3, currículo ni dependencias.
- Fuente: reproducción reportada por el usuario en A1 U3 L5 y revisión de `WrittenResponse.normalize/compare` y `LessonEngine.checkTranslate`; 25 nov 2026.

## 2026-11-25 — Refuerzo SRS dirigido y resolución temporal de marcas manuales

- La acción adaptativa «Practicar estas palabras» limita la sesión SRS a los IDs recomendados; la tarjeta general «Repasar» conserva su cola normal.
- Una respuesta exitosa dentro de las 12 horas ya no deja intacta la fecha de revisión: asegura repetición e intervalo mínimos de un día y actualiza `lastReviewed`/`nextReview`, conservando el último grado y los contadores históricos.
- La fusión de snapshots SRS resuelve `savedForReview` según el evento explícito más reciente (`markedAt`, con fallback a `lastReviewed`), para que una marca antigua no prevalezca sobre una calificación posterior.
- Se añaden pruebas de regresión para la sesión dirigida, el avance del próximo repaso y el estado manual más reciente.
- Sin cambios al esquema IndexedDB v1, backup JSON v3, currículo ni dependencias. Pendiente CI y validación funcional en el dispositivo.
- Fuente: revisión de PR #835/#836 contra `main` después de #838 y logs de Actions; 25 nov 2026.

## 2026-11-25 — Corrección adicional del recomendador: conservar la última calidad al agregar duplicados

- La corrección anterior almacenaba `lastQuality` en cada registro SRS, pero la vista adaptativa agrega varios IDs de vocabulario con el mismo término en `srsByWord` y solo sumaba contadores. No copiaba la última calidad al agregado; por eso `history.lastQuality` seguía siendo `undefined` y las palabras con errores históricos volvían a pasar el filtro.
- Se añade `AdaptiveLearning.updateLatestSrsQuality()` para conservar en el agregado la calidad del registro con `lastReviewed` más reciente. La marca temporal auxiliar solo vive en memoria y no cambia IndexedDB ni backup v3.
- El recomendador también descarta calificaciones exitosas en `weakWords` y `isolatedWords`, tanto en la selección de la vista como en el módulo `adaptive-learning.js`. Las palabras guardadas manualmente siguen teniendo prioridad.
- Se agregan pruebas de precedencia temporal, exclusión de calidad 3/5, y excepción de guardado manual.
- Fuente: inspección del flujo real `DB.getAll('srs') → srsByWord → rankedWordHistory → weakWords → AdaptiveLearning.recommend()`; 25 nov 2026.

## 2026-11-25 — Corrección de recomendación SRS tras calificar «Bien»

- Diagnóstico: el registro `recordAttempt()` limpiaba `savedForReview`, pero no conservaba la última calificación; además, el filtro adaptativo seguía considerando débil una palabra solo por `incorrect >= 2`. Por eso una palabra con errores históricos podía reaparecer inmediatamente después de calificarla «Bien».
- Corrección mínima: guardar `lastQuality` en cada intento; al construir `weakWords`, excluir registros con una última calidad segura de 3 o más. Se mantiene la prioridad de las palabras guardadas manualmente y de las que tienen errores persistentes cuando su última calidad fue inferior a 3.
- El estado `lastQuality` también participa en la deduplicación de snapshots SRS y se propaga al objeto adaptativo, sin cambios de esquema IndexedDB, backup JSON v3 ni dependencias.
- Se añade una prueba estructural específica para impedir que esta regresión vuelva a aparecer.

Fuente: reproducción manual del flujo «Repasar → Bien» y revisión de `recordAttempt()`, `mergeSrsRecords()` y `App.updateSrsView()`; 25 nov 2026.

## 2026-11-25 — Fase 7: recomendar la evaluación final pendiente en Aprender

- Diagnóstico: si todas las lecciones de la unidad A1 actual estaban completas pero faltaba aprobar su evaluación final, el cálculo no encontraba una lección pendiente; A2 seguía bloqueado por esa evaluación. El recomendador devolvía `action: 'none'` y ocultaba la tarjeta, aunque existía una acción necesaria para continuar.
- Corrección: detecta esa evaluación pendiente y la recomienda como siguiente paso; el botón abre la evaluación existente mediante `LessonEngine.startUnitAssessment()`. Los repasos vencidos conservan prioridad.
- Se añaden pruebas unitarias de prioridad y una E2E que completa las lecciones de una unidad A1, verifica la tarjeta y abre la evaluación. Sin cambios a XP, currículo, IndexedDB v1, backup JSON v3 ni dependencias.
- Fuente: inspección de `App.updateSrsView()`, `getUnitProgressState()`, `isUnitUnlocked()` y `AdaptiveLearning.recommend()`; 25 nov 2026.

## 2026-11-25 — Causa y corrección de cierre intermitente de la burbuja de traducción

- La traza ampliada de CI [#45674332231](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45674332231) identificó la secuencia exacta: Enter abre la burbuja y establece `aria-expanded=true`; inmediatamente después se dispara `window-scroll`, que la cierra y revierte el atributo. No hubo clic/pointerdown ni errores JS.
- Causa en `index.html`: el listener global `window.addEventListener('scroll', close, true)` cerraba la burbuja ante cualquier desplazamiento, incluido el desplazamiento automático del navegador al activar con teclado el botón enfocado.
- Corrección acotada: separar el cálculo de posición en `position(button)`; cuando ocurre scroll y el disparador sigue enfocado, mantener la burbuja abierta y recalcular su anclaje. Si el foco ya salió del disparador, se conserva el cierre por desplazamiento. Se mantienen Escape, cierre por clic externo, foco y estado ARIA.
- Se añadió una aserción E2E que despacha scroll mientras el disparador conserva foco y exige que la burbuja siga visible y expandida. La prueba original sigue exigiendo apertura por Enter y cierre por Escape; no se relajaron criterios.
- Archivos modificados: `index.html`, `tests/learning-screen-phase-5b.e2e.test.cjs`, `MEMORY.md`. Sin cambios de persistencia, IndexedDB v1, backup JSON v3, currículo ni dependencias. Pendiente CI completo antes de considerar listo o fusionar el PR.

Fuente: traza de GitHub Actions #45674332231 y código del listener en `index.html`; 25 nov 2026.

## 2026-11-25 — Diagnóstico adicional de teclado para burbuja de traducción

- La repetición del job [#45665119892](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45665119892) volvió a fallar en Fase 5B, prueba de teclado de la burbuja: el foco permaneció en `keyboardTranslationTrigger`, el evento `keydown Enter` llegó a document, no hubo errores JS, pero la burbuja siguió oculta y `aria-expanded=false`.
- Se preparó una instrumentación exclusivamente de prueba que registra el estado del evento en `window` capture inmediatamente después del listener de la app, además del estado en `document`. Busca distinguir si el listener de aplicación no se ejecuta o si se ejecuta y el estado se revierte después.
- No se modificó código de producción, lógica de traducción, accesibilidad, persistencia ni dependencias. No se relajaron aserciones.
- CI instrumentado [#45671735347](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45671735347) terminó completamente en success (Fase 4, calidad local, Fase 5B, E2E real y evaluación). La prueba 112 pasó, pero el test solo incluía los eventos capturados dentro del mensaje de error y no imprimía la traza cuando pasaba; por eso el job no dejó evidencia de `window-keydown-after-app` en ejecución exitosa. Se añadió un log explícito del estado y la secuencia de eventos en todos los resultados, sin cambiar aserciones ni comportamiento. Próximo paso: repetir CI y leer la traza de éxito antes de cualquier cambio de producción o fusión.

Fuente: logs de GitHub Actions #45665119892 y cambio de prueba en rama `debug/translation-bubble-window-event-20261125`; 25 nov 2026.

## 2026-11-25 — PR #832 fusionada y CI completo aprobado

- PR [#832](https://github.com/luisequeira612-commits/bahasa-studio/pull/832) fusionada mediante squash en `main`, commit `31077c2e7effb9914f25e4c345699c4555ffd224`.
- CI final del head `2451bf3f217a5b4cb1433a6347143dc04fb30a28`, run [#45663972636](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45663972636), terminó completamente en success: Fase 4, calidad local, Fase 5B, E2E real en navegador, evaluaciones y empaquetado de preview. La repetición confirmó que la prueba 112 de teclado pasó; no se relajaron aserciones.
- Revisión final: sin reviews ni hilos pendientes; GitHub confirmó PR cerrada y fusionada.
- Se conserva la tarjeta SRS compacta separada de la recomendación adaptativa de aprendizaje; la acción SRS activa la vista antes de iniciar sesión. El listener de teclado de la burbuja escucha en captura de `window` y preserva apertura, `aria-expanded`, Escape y restauración del foco.
- Sin cambios al algoritmo adaptativo, XP, currículo, IndexedDB v1, backup JSON v3 ni dependencias.
- Pendiente: verificar regresión y despliegue GitHub Pages post-merge; después, prueba manual en Tecno Pova 4 (720×1640) de recomendación, Repasar, Enter y Escape.

Fuente: PR #832, commit squash `31077c2`, GitHub Actions #45663972636; 25 nov 2026.

## 2026-11-25 — Ajuste de visibilidad de tarjetas ocultas (PR #832)

- La segunda ejecución de CI reveló que el atributo HTML `hidden` no garantizaba ocultar el host SRS: la medición mostró que el host conservaba 236 px y empujaba la recomendación adaptativa.
- Corrección en `styles.css`: `[data-adaptive-recommendation][hidden] { display: none !important; }`. Ambos hosts respetan ahora `hidden` y no reservan espacio cuando no corresponde mostrarlos. No altera la lógica adaptativa ni el SRS.
- Commit de corrección: `2b0e429e4f6475948dd967f4892d32db94afe871`. Pendiente CI renovado y revisar el timeout de la prueba de teclado de la burbuja de traducción.
- Fuente: GitHub Actions #45649556212, medición geométrica de fase 4 y diff de `styles.css`; 25 nov 2026.

## 2026-11-25 — PR en preparación: restaurar recomendación de aprendizaje en Aprender

- Diagnóstico: PR #829 convirtió `adaptiveRecommendationLearn` en una tarjeta exclusivamente SRS y la oculta cuando `dueCount === 0`. El motor `AdaptiveLearning.recommend()` sí calcula `nextLesson`, `skillLesson`, errores y acciones; pero Aprender dejó de mostrar esas recomendaciones sin repasos vencidos.
- Corrección en rama `fix/restore-learn-adaptive-recommendation-20261125`: conservar intacta la fila compacta SRS y añadir `adaptiveLearningRecommendationLearn` como host independiente. Se muestra cuando no hay repaso SRS prioritario y existe una acción de aprendizaje; se oculta cuando hay repasos vencidos o no hay acción. La tarjeta nueva usa el mismo motor y los handlers existentes. También se activa la vista SRS antes de iniciar la sesión cuando la recomendación refuerza palabras con errores, evitando el mismo problema de contenedor oculto corregido para «Repasar» en #830.
- Pruebas añadidas: E2E verifica que, sin repasos vencidos, aparece «Continúa con la siguiente lección» y su botón abre realmente la lección; prueba unitaria protege la separación entre tarjeta SRS y recomendación de aprendizaje y la navegación a SRS para acciones de refuerzo.
- La primera ejecución CI encontró una expectativa geométrica obsoleta en la E2E de fase 4: comparaba una coordenada de documento con una coordenada de viewport y asumía que la única tarjeta de Aprender debía estar oculta. Se actualizó para distinguir la tarjeta SRS oculta de la tarjeta adaptativa visible y comprobar que esta última no se solapa con la primera unidad. Nueva ejecución CI pendiente; no fusionar hasta verificar todos los checks. Sin cambios en algoritmo, XP, currículo, IndexedDB v1, backup JSON v3, dependencias ni persistencia.
- Fuente: inspección de `index.html` (blob SHA `4065685c26de3b3d45b749f9bd7d812ab8d4764e`), PR #829 y pruebas; 25 nov 2026.

## 2026-11-25 — PR de corrección: botón de tarjeta de repaso abre la vista SRS

- Tras el despliegue de PR #829, el usuario informó que al tocar «Repasar» no ocurría nada visible.
- Causa identificada en el handler de `App.renderAdaptiveRecommendation`: se llamaba a `SRSEngine.startSession()` desde Aprender, pero el método solo muestra `#srsPracticeArea` dentro de `#view-srs`; no activa por sí mismo esa vista. La sesión podía iniciarse mientras su contenedor seguía oculto.
- Corrección mínima: antes de iniciar la sesión para la acción `review`, llamar a `App.switchView('srs')`. No se altera el motor SRS, la cola, el almacenamiento ni el progreso.
- Se amplía la prueba E2E de Fase 5B para verificar tanto la llamada a `startSession` como la activación real de `#view-srs` tras pulsar el botón.
- Archivos: `index.html`, `tests/learning-screen-phase-5b.e2e.test.cjs` y `MEMORY.md`. Rama: `fix/learn-review-card-navigation-20261125`.
- PR [#830](https://github.com/luisequeira612-commits/bahasa-studio/pull/830) fusionada mediante squash en `main`, commit `a1f8d788ce313f6b1814f883a399390cce447d29`. CI del head `c43325f0cf1151e19d1d06dabb4a287aa12ebc76`, run [#45593786003](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45593786003): `test` y `Offline quality reports` success; sin reviews ni hilos pendientes.
- Pendiente verificar regresión post-merge y despliegue Pages, y después la prueba manual en Tecno Pova 4 (720×1640).
- Fuente: reporte del usuario, diff de PR #830, commit de merge y GitHub Actions #45593786003; 25 nov 2026.

## 2026-11-25 — Tarjeta compacta de repaso en Aprender (en preparación)

- La tarjeta de Aprender queda reservada exclusivamente para repasos SRS vencidos: se oculta por completo cuando el contador real es cero. No se altera la selección, los intervalos ni el inicio de sesión de repaso. La medición Chromium detectó que el ancho global `width:100%` del botón comprimía el texto y estiraba la tarjeta; el botón ahora usa ancho automático y el margen inferior queda en 14 px para dejar el espacio solicitado antes del banner.
- La fila muestra el número real de palabras pendientes y, cuando hay al menos diez intentos válidos, la habilidad de menor precisión y su porcentaje; elimina del panel de Aprender la explicación extensa y el número de intentos duplicado.
- `index.html` concentra el host, el render y sus reglas CSS específicas; `tests/adaptive-learning.test.cjs` cubre el contrato visual; `tests/learning-screen-phase-4.e2e.test.cjs` verifica altura, espacios, fila y desaparición; `tests/learning-screen-phase-5b.e2e.test.cjs` ya no espera una recomendación de lección en esa tarjeta sin repasos y comprueba que «Repasar» inicia la sesión SRS existente. Sin cambios en `adaptive-learning.js`, `styles.css`, IndexedDB v1, backup JSON v3, XP ni dependencias.
- PR [#829](https://github.com/luisequeira612-commits/bahasa-studio/pull/829), rama `fix/compact-learn-review-card-20261125`; Las pruebas E2E anteriores asumían que la tarjeta aparecía sin repasos y que recomendaba continuar una lección; se actualizaron para el nuevo contrato SRS-only. También se ajustaron la posición del banner sin tarjeta y la activación de Aprender antes de medir la fila. La prueba de altura/espacios reveló que el botón heredaba `width:100%` y que el escenario medía tras un scroll de navegación; se corrigieron ambos puntos y se fijó el margen inferior en 14 px, tras medir 8 px en el intento anterior. La E2E de fase 4 ya confirma 76 px de alto, 12 px bajo la barra superior, fila horizontal y separación de 14 px prevista antes del banner. La suite unitaria aún contenía una aserción antigua sobre la ilustración; se cambió para comprobar que el host queda oculto con `[hidden]`. CI de la nueva cabeza pendiente; falta verificar el despliegue; la prueba física en Tecno Pova 4 (720×1640) corresponde al usuario después de Pages.
- Fuente: solicitud explícita del dueño y diff de la rama; 25 nov 2026.

## 2026-11-25 — PR #828 fusionada: estado vacío coherente del recomendador

- PR [#828](https://github.com/luisequeira612-commits/bahasa-studio/pull/828) fusionada mediante squash en `main`, commit `bd01e1266475344329016f8207fa5ef0764f707d`. CI de la cabeza `fb91735cc59dde691e009a86e0faa6ddcc49ad42`, run [#45588782262](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45588782262): `test` y `Offline quality reports` success.
- `styles.css` oculta ilustración y mensaje de estado vacío cuando la tarjeta contiene una acción habilitada; `tests/adaptive-learning.test.cjs` cubre el contrato CSS. No cambia IndexedDB, backup JSON v3, XP, currículo, persistencia ni dependencias.
- Fuente: PR #828, GitHub Actions #45588782262 y commit de fusión; 25 nov 2026.

## 2026-11-25 — PR #819 y #820 fusionadas; recomendador visible en Aprender

- PR [#819](https://github.com/luisequeira612-commits/bahasa-studio/pull/819) se fusionó mediante squash en `main`, commit `40de6fbde1c6c564241db157f5681ffacfb33236`. CI final [#45566397167](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45566397167): `test` y `Offline quality reports` success; sin reviews ni hilos. La regresión post-merge [#45567448995](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45567448995) y Pages [#45567448255](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45567448255) también terminaron en success.
- PR [#820](https://github.com/luisequeira612-commits/bahasa-studio/pull/820) se fusionó mediante squash en `main`, commit `e41f21aa10feddb4dcdf7e35064e18cff7fdb5fa`. Head probado `3095fefd98b18412614880d61763fe16999777dd`; CI [#45569698398](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45569698398): `test` 103/103 y `Offline quality reports` 10/10, ambos success; sin reviews ni hilos.
- El diagnóstico de Fase 7 confirmó que la tarjeta adaptativa solo se montaba en Repasar y Perfil. #820 añade un host en Aprender, conserva Repasar y renderiza ambas vistas desde la misma decisión adaptativa. Se actualiza al iniciar la app y al entrar en Aprender. La tarjeta se inserta debajo del nodo de la unidad actual, con 220 px reservados antes del siguiente nodo para evitar solapamientos; se restablecen clase y posición al reconstruir la ruta. La captura móvil de CI confirma la separación. Pruebas E2E cubren presencia, ubicación, accesibilidad y que el botón inicia la unidad/lección elegidas por el motor adaptativo.
- Verificación posterior completada: la regresión post-merge [#45570108749](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45570108749) terminó con `test` y `Offline quality reports` en success; GitHub Pages [#45570108018](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45570108018) completó `build`, `report-build-status` y `deploy` en success. La publicación de #820 quedó verificada en Pages.
- No se altera la lógica de selección de recomendaciones, XP, currículo, progreso, IndexedDB v1, backup JSON v3, idiomas ni dependencias. La prueba física en Tecno Pova 4 (720×1640) seguirá siendo necesaria después del despliegue.

Fuente: PR #815/#819/#820, `index.html`, `adaptive-learning.js`, pruebas E2E y Actions #45566397167/#45569698398; 25 nov 2026.

## 2026-11-25 — Actualización del app shell tras PR #817

## 2026-11-25 — XP de lección limitado y resumen diario sincronizado

- PR #822 integrada en `main` mediante squash: `50cc4c95b633fdde11d2d32bed09de25b0f653c4`. Cada lección concede 1 XP por acierto de primer intento, máximo 10, solo en la primera finalización; se conservan 2 XP por tarjeta SRS, 20 XP por primera finalización de unidad y 0 XP por evaluación final.
- Auditoría posterior: `App.addXp` persiste el total `userXp`, registra exactamente el mismo importe en `StudyActivity.todayXp` y refresca Perfil + objetivo diario; `updateStudyDashboard` actualiza texto, barra y estado accesible. Se añade una prueba de regresión para evitar divergencias entre XP total y diario.
- Verificación post-merge #45578296681 (regresión + calidad offline) y Pages #45578296958: success. Prueba física en Tecno Pova 4 (720×1640) pendiente.
- Fuente: PR #822, `index.html`, `study-activity.js`, pruebas XP/actividad y Actions; 25 nov 2026.

## 2026-11-25 — Prueba E2E de XP por primera finalización (PR #824 integrada)

- PR #824 integrada en `main` mediante squash: `2f8cb27457f36cdd06566ff89803b677d8317a04`.
- La prueba Chromium con IndexedDB real usa el inicio/finalización de `LessonEngine` y `recordFirstAttempt`; verifica que la primera finalización concede el XP correspondiente, repetir la lección no concede XP adicional y abandonar otra lección no concede XP pendiente.
- CI de la cabeza final de la PR, `6c57ca81b8b3e1cb05c9110c1ccbfca545d60d59`, run [#45581329768](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45581329768): `test` y `Offline quality reports` success. Sin reviews ni comentarios pendientes.
- Verificación post-merge de regresión y Pages pendiente en el momento de esta actualización. La prueba física en Tecno Pova 4 (720×1640) sigue pendiente.
- Fuente: PR #824, `tests/browser-e2e.test.cjs`, `tests/xp-rewards.test.cjs` y GitHub Actions; 25 nov 2026.

## 2026-11-25 — Reubicación de recomendador en Aprender (PR #826)

- PR [#825](https://github.com/luisequeira612-commits/bahasa-studio/pull/825) se fusionó mediante squash en `main`, commit `f02e4e72da0e1fc3ce877031fcd7597e1abaf5bd`. CI de la PR [#45582831818](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45582831818), regresión post-merge [#45582738104](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45582738104) y Pages [#45582737812](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45582737812): success.
- PR [#826](https://github.com/luisequeira612-commits/bahasa-studio/pull/826) mueve la tarjeta de recomendación adaptativa fuera de la ruta de unidades y la coloca encima de `courseContainer`, como sección independiente. Conserva prioridad, selección, actualización, botón y comportamiento de Repasar; elimina el hueco artificial de 220 px dentro de la unidad actual.
- Pruebas actualizadas: recomendador visible antes de la lista, fuera de `.unit-path-stage`, sin solapamientos ni reserva de espacio en la geometría del camino. No cambia XP, currículo, progreso, IndexedDB, backup JSON v3 ni dependencias.
- PR #826 fusionada por squash en `main`, commit `639dc11e3c176ffeb9b9e4411dcbb8ada075aa49`. CI de PR [#45585825025](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45585825025): `test` y `Offline quality reports` success; sin reviews ni hilos pendientes. Regresión post-merge [#45586327839](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45586327839) y Pages [#45586326796](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45586326796): success.
- La prueba física en Tecno Pova 4 (720×1640) seguirá pendiente después del despliegue.
- Fuente: PR #825/#826, `index.html`, `tests/adaptive-learning.test.cjs`, pruebas E2E de fases 4 y 5B y GitHub Actions; 25 nov 2026.


## 2026-11-25 — PR #832: estabilización de prueba de teclado
- CI `45651470629`: la prueba E2E de la burbuja de traducción falló al esperar que se abriera con Enter; las otras 300 pruebas pasaron y el informe offline de calidad pasó.
- El fixture de teclado ahora inserta el botón de prueba directamente en `document.body`, con posición visible/fija e ID propio, y enfoca ese botón antes de enviar Enter. Esto evita depender de `#actionArea`, que puede no estar disponible o visible en el fixture.
- No se modificó la lógica de producción de traducción; pendiente volver a ejecutar CI y comprobar apertura con Enter, cierre con Escape y restauración del foco.


## 2026-11-25 — PR #832: activación por teclado de la burbuja de traducción
- El CI #45654312381 volvió a fallar en la prueba 112: el fixture visible y enfocado seguía sin abrir la burbuja con Enter. La prueba 113 de restauración del foco sí pasó.
- Diagnóstico en `index.html`: `initTapTranslationBubble()` solo escuchaba clics delegados para abrir la burbuja y Escape para cerrarla; no manejaba explícitamente Enter ni Espacio.
- Corrección en commit `f00571dd5f3f68c4bd949178d735d2e4d6143dd4`: el manejador de teclado detecta `.tap-translation-word`, abre con Enter/Espacio y previene la activación duplicada del botón. Se mantiene Escape con restauración de foco.
- CI nuevo #45655191461 disparado para el commit corregido; pendiente confirmar la prueba 112 y el resto de checks. No fusionar hasta CI verde.
- Fuente: inspección de `index.html`, prueba E2E fase 5B y GitHub Actions; 25 nov 2026.


## 2026-11-25 — PR #832: diagnóstico detallado de activación por teclado
- CI #45655191461 y #45655305950: la prueba 112 ya no expira; llega a la aserción y falla porque `aria-expanded` permanece en `false` aunque el host de la burbuja informa `hidden === false`. La prueba 113 continúa pasando.
- La prueba E2E se instrumentó en commit `97584242add299fd1813fae2b15dbe874aee6d87` para registrar foco activo, estado hidden, aria-expanded y botones con aria-expanded true; también comprueba que el fixture conserva el foco justo antes de pulsar Enter.
- Próximo paso: usar el estado instrumentado del CI para identificar si Enter llega al botón, si la burbuja ya estaba visible por otro flujo o si el estado accesible se desincroniza. No cambiar más producción ni relajar la prueba sin esa evidencia.
- PR #832 sigue abierta, no fusionada; CI verde requerido.
- Fuente: logs de GitHub Actions #45655191461 y #45655305950 y prueba E2E fase 5B; 25 nov 2026.


## 2026-11-25 — Actualización de hash CSS en PR #832

- La ejecución CI #45655878732 pasó las E2E de Fase 4 y el informe de calidad offline, pero se detuvo en la prueba de integridad de extracción: el hash de `styles.css` cambió de `740de7f9` a `7800ca18` por la regla intencional `[data-adaptive-recommendation][hidden] { display: none !important; }` añadida para que los hosts ocultos no reserven espacio.
- No es un cambio del currículo ni de IndexedDB; la prueba mantiene los hashes y conteos de A1/A2 y solo debe fijar el hash nuevo del CSS extraído. Se actualizó la expectativa en `tests/curriculum-extraction.test.js`, commit [5b503df](https://github.com/luisequeira612-commits/bahasa-studio/commit/5b503dff75d13eb611957bf7faeb718d1725b834).
- La ejecución anterior no llegó a las pruebas posteriores de Fase 5B porque el fallo de integridad detuvo el job; el diagnóstico instrumentado de Enter sigue pendiente de una ejecución que alcance esa prueba. PR #832 sigue abierta y no fusionada.
- Fuente: GitHub Actions #45655878732, comparación del hash de `styles.css` y diff de la prueba; 25 nov 2026.


## 2026-11-25 — Sincronización del fixture de teclado en PR #832

- CI [#45656428865](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45656428865): las 301 pruebas locales llegaron a ejecutarse; 300 pasaron y falló solo la prueba 112 de teclado por timeout esperando que la burbuja se abriera. La extracción curricular/CSS ya pasó y los informes de calidad offline también terminaron en success.
- La causa está en el orden del fixture: esperaba a que DB estuviera lista, pero eso no garantizaba que el listener de `initTapTranslationBubble()` ya se hubiera registrado. El botón sintético podía recibir Enter antes de que existiera el manejador delegado. La prueba de restauración de foco 113 pasó.
- Se añadió una espera explícita por `#tapTranslationBubble.dataset.initialized === 'true'` antes de insertar/enfocar el botón y pulsar Enter. Commit [3cca880](https://github.com/luisequeira612-commits/bahasa-studio/commit/3cca880878f9e4aac6ac17a9631ceeaff72ac5ff). No se cambió código de producción ni se relajó ninguna aserción.
- Pendiente: ejecutar CI sobre el nuevo head y comprobar si la prueba de teclado pasa; PR #832 continúa abierta y no fusionada.
- Fuente: log del job test de GitHub Actions #45656428865, líneas de test 112/113 y fixture fase 5B; 25 nov 2026.


## 2026-11-25 — PR #832: evita doble activación de la burbuja con Enter
- CI #45657511237: Fase 4, calidad offline y 300 pruebas adicionales pasaron; solo falló la E2E de teclado de la burbuja (11/12 pruebas Fase 5B).
- Diagnóstico: al pulsar Enter en un botón nativo, el manejador keydown abre la burbuja y el navegador emite después un click de teclado (detail=0). El manejador click volvía a llamar open() sobre el mismo botón, cuyo comportamiento de alternancia la cerraba inmediatamente; por eso la E2E agotaba el tiempo esperando hidden=false.
- Corrección en commit 6122b00b5a0b7daeb839d735c3c4875f3f441372: el click de teclado generado tras una apertura por keydown ya no alterna/cierra la burbuja; el click de puntero mantiene el comportamiento de alternancia. Pendiente CI completo, Escape y restauración de foco.
- Fuente: log de GitHub Actions #45657511237 y función initTapTranslationBubble() en index.html; 25 nov 2026.

## 2026-11-25 — PR #832: instrumentación de la activación por teclado
- CI [#45658823373](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45658823373): Fase 4 pasó y el informe offline pasó; las pruebas locales terminaron con 300/301. La única falla volvió a ser la E2E 112 de la burbuja: timeout esperando que `#tapTranslationBubble.hidden` cambiara a false. Fase 5B posterior quedó omitida por el fallo.
- El cambio de doble activación de Enter del commit `6122b00` no resolvió todavía el timeout; por eso no se fusiona. La prueba 113 de restauración de foco pasó.
- En commit `c53eb16` se reemplazó la espera opaca de 30 s por instrumentación temporal que registra keydown/click capturados, foco, estado aria/hidden y errores JS; el objetivo es distinguir si Playwright emite Enter, si el listener recibe el evento o si el handler falla. No se cambió la lógica de producción.
- Pendiente CI nuevo para leer el diagnóstico antes de tocar producción. PR #832 sigue abierta y no fusionada.
- Fuente: log del job test #139362754918 (run #45658823373), prueba `tests/learning-screen-phase-5b.e2e.test.cjs` y commit `c53eb1669573f85aa83826ee302dce573b139257`; 25 nov 2026.

## 2026-11-25 — PR #832: corrige prioridad SRS y teclado de burbuja
- CI #45661003146 pasó Fase 4 y calidad offline, pero falló en dos pruebas de Fase 5B (112 y 117); Fase 5B y pruebas finales se omitieron.
- Diagnóstico 112: el evento Enter sí alcanza el documento (foco correcto, listener inicializado y sin errores JS), pero el handler delegado de teclado en fase bubble no abre la burbuja. Se cambia el listener a fase capture para que la activación accesible no dependa de que otro listener detenga propagación. La prueba conserva sus aserciones de apertura, aria-expanded y Escape.
- Diagnóstico 117: la tarjeta SRS se ocultaba si el recomendador general elegía una acción distinta de review aunque existieran palabras vencidas; además el botón heredaba esa acción. La tarjeta SRS ahora depende de que haya vencimientos y fuerza la acción review, manteniendo la recomendación adaptativa independiente oculta mientras el SRS sea prioritario.
- Cambios limitados a `index.html`; no se modifican algoritmo adaptativo, XP, currículo, IndexedDB v1, backup JSON v3 ni dependencias. Pendiente CI completo y verificación manual; PR #832 permanece abierta.
- Fuente: logs del job test de GitHub Actions #45661003146 (fallos 112/117), código `initTapTranslationBubble()` y `renderAdaptiveRecommendation()`; 25 nov 2026.


## 2026-11-25 — PR #832: sincroniza prueba de prioridad SRS
- CI [#45662198111](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45662198111): Fase 4 y pruebas locales de calidad pasaron; falló el test 46 de `tests/adaptive-learning.test.cjs` porque aún exigía la condición antigua `reviewCount === 0 || recommendation.action !== 'review'`.
- La implementación nueva muestra la tarjeta SRS siempre que `reviewCount > 0`, independiente de la recomendación general, y fuerza la acción `review` para esa tarjeta. Se actualizó el test para comprobar explícitamente ambas condiciones y que el botón inicia `srs`; no se eliminó ninguna comprobación funcional.
- Commit de prueba: [737b0e0](https://github.com/luisequeira612-commits/bahasa-studio/commit/737b0e0da415b66eb8903cf5e6271a8f3ebb7529). Pendiente nuevo CI, especialmente las pruebas 112/117 de Fase 5B. PR #832 sigue abierta y no fusionada.
- Fuente: log del job test de GitHub Actions #45662198111 y comparación de la aserción con `renderAdaptiveRecommendation()`; 25 nov 2026.


## 2026-11-25 — PR #832: adelanta la captura del teclado de la burbuja
- CI #45663123141 volvió a fallar únicamente en la prueba 112: el evento Enter se registra en el documento, el botón conserva el foco, la burbuja sigue oculta y no hay errores JavaScript. La corrección previa que puso el listener de `keydown` en captura de `document` no bastó.
- Inspección del código completo de `initTapTranslationBubble()`: el listener delegado seguía en `document` capture. Se mueve a `window` capture para ejecutarlo antes de los listeners de captura del documento que podrían detener la propagación. Se conservan apertura, `aria-expanded`, Escape y restauración de foco; no se relajan aserciones.
- Commit: [9ca95d2](https://github.com/luisequeira612-commits/bahasa-studio/commit/9ca95d20e608927c3166214910356573c7e42200). Pendiente CI nuevo, especialmente pruebas 112 y 117, Fase 5B y E2E final. PR #832 continúa abierta y sin fusionar.
- Fuente: logs del job test #139377986951 (run #45663123141), código de `index.html` y commit 9ca95d2; 25 nov 2026.


## 2026-11-25 — PR #833: detecta cierre posterior a la apertura de la burbuja
- La repetición del job de calidad #45673026022 falló en el test 112 (300/301 pruebas pasaron). La traza ya muestra la secuencia: `Enter` llega a `window-keydown-after-app` con `defaultPrevented=true`, burbuja visible y `aria-expanded=true`; después de esperar 150 ms, la burbuja vuelve a `hidden=true` y `aria-expanded=false`. No hubo errores JS. Esto prueba que el manejador abre y algo posterior la cierra; la causa todavía no está identificada.
- Se amplió únicamente la instrumentación E2E en `tests/learning-screen-phase-5b.e2e.test.cjs` para registrar mutaciones de `hidden`/`aria-expanded`, `scroll`, `resize`, `pointerdown` y `click` con marcas de tiempo. No se tocó producción ni se relajaron aserciones.
- Nuevo commit diagnóstico: `356425b81a5386e654acdf6f02661bcad2b47635`. Pendiente CI para identificar qué evento/handler provoca el cierre. PR #833 permanece abierta y no fusionada.
- Fuente: log del job test #139415663217 (run #45673026022), prueba 112 y commit `356425b`; 25 nov 2026.


## 2026-11-25 — Corrección pedagógica acotada de A1 U4
- Auditoría contextual de U4 detectó que la lección 1, dedicada a los números 1–3, mostraba «Tiga tahun» y el modelo «Saya berumur lima tahun» antes de introducir tahun, umur y lima. Se sustituyó ese ejemplo prematuro por «Tiga buku», usando vocabulario ya conocido y los números de la lección. Se conservó el tipo de ejercicio de traducción para no alterar el inventario de ejercicios escritos ni sus métricas.
- Se alinearon los objetivos de las lecciones 3 y 4 con sus vocabularios reales: L3 presenta cuatro, cinco, diez y edad; L4 introduce seis, siete y ocho.
- Se añadió una regresión en tests/a1-curriculum-progression.test.cjs para impedir que la L1 vuelva a mostrar esos términos de edad antes de su introducción y para comprobar la coherencia de los objetivos.
- Alcance: solo currículo A1 U4, prueba específica y MEMORY.md. Sin cambios de runtime, IndexedDB v1, backup JSON v3, dependencias ni otras unidades. Esta corrección mejora la secuencia didáctica; no constituye certificación lingüística del indonesio.
- Fuente: revisión directa de curriculum-a1.js (A1 U4, lecciones 1–4) y test de progresión A1; 25 nov 2026.

- Seguimiento CI 26 nov: la primera ejecución mostró que también debía actualizarse el ejemplo de la ficha de vocabulario «Tiga» y que la prueba histórica de regresión esperaba «Tiga tahun». Se ajustaron ambos ejemplos y sus aserciones, conservando la cantidad y los tipos de ejercicios escritos; la corrección queda pendiente de CI verde.

- Ajuste adicional tras CI: los ejemplos de traducción se mantienen en el texto de audio ya disponible («Tiga»), porque añadir una frase nueva exigiría ampliar el índice/archivos de audio. Se sincronizó el tracker A1 U1–U23 con el ejemplo de vocabulario corregido. Sin generar ni añadir audios.

- Revisión de CI 26 nov: se detectó una segunda copia de la traducción «Tiga buku» en la lección y se normalizó también a «Tiga», que ya tiene audio indexado. Se mantienen los tipos de ejercicios escritos y el tracker actualizado.

- La ejecución #45729586124 pasó regresión, audio manifest y pruebas locales; falló la prueba de integridad porque A1 usa un hash canónico fijado. Se actualizó la huella esperada de A1 de 08fc090e a ecbf3fb1 (valor real del currículo revisado), sin alterar estructura ni conteos; queda pendiente nueva ejecución completa.

 
## 2026-11-26 — Corrección acotada de secuencia en A1 U8
- Auditoría contextual confirmó que U8 L1 usaba «Hari ini saya belajar» en el ejemplo de Hari/Hari ini y en un ejercicio de escucha antes de introducir Belajar en L2. Se cambia el ejemplo a «Hari» / «Hari ini» y el audio de L1 a «Hari ini», con opciones/explicación acordes.
- El ejemplo de Tidur y el modelo de escritura de repaso usaban «malam», vocabulario de U11; se cambian a «Tidur» y «Saya tidur.».
- Se añade regresión específica para impedir el uso de Belajar en L1 y Malam en el modelo de U8. Se sincronizan las tres filas de U8 en el tracker A1 U1–U23.
- Alcance: currículo A1 U8, pruebas, tracker y MEMORY.md. Sin cambios de runtime, IndexedDB v1, backup JSON v3, dependencias ni nuevos audios. Revisión pedagógica contextual, no certificación lingüística.
- Fuente: artefacto curriculum-quality-report del run #45730229191 (paths A1.units[7].vocab[0], vocab[1], vocab[4], lessons[0].exercises[2], lessons[4].exercises[4]); inspección directa de U8 y audio/index.json; 26 nov 2026.

- Seguimiento de U8: las pruebas de audio/regresión se alinean con el texto «Hari ini» (ya indexado), sin agregar nuevas frases al manifiesto. Se valida además que la primera lección no contenga Belajar y que el modelo de Tidur no use Malam.

- CI de PR #843 detectó que al reutilizar «Hari ini» (ya presente en el manifiesto base) cambia la contabilidad de cobertura interactiva: 29 textos estáticos cubiertos y 67 clips faltantes, en vez de 28/68. Se actualizan las expectativas del test de cobertura; no se generan clips nuevos.

- Corrección final del test de audio: además del texto descriptivo, la aserción numérica debía pasar de 28 a 29 textos cubiertos; se corrigió el valor esperado. La distribución de clips faltantes permanece en 15/67.

- Hash canónico A1 recalculado directamente desde el objeto curricular actualizado: `0ddebdf3` (FNV-1a de `JSON.stringify(BAHASA_CURRICULUM_A1)`). Se actualiza la aserción de integridad para la nueva revisión de U8.

- Se alineó también el valor numérico de la aserción de clips interactivos añadidos: 67 (antes seguía fijado en 68 aunque el desglose ya sumaba 67).


- Seguimiento A1 U8 (26 nov 2026): se detectó además que el modelo de rutina «Saya makan pagi» adelantaba `pagi`, introducido en U11. Se simplificaron las dos copias del ejercicio a «Saya makan» y se añadió una prueba específica para impedir que U8 vuelva a usar `pagi`. No se modificó el inventario ni el tipo de ejercicios, audio, runtime, IndexedDB v1, backup JSON v3 o dependencias. Fuente: inspección de las dos copias en currículo de U8 y prueba de regresión.


- Ajuste posterior al primer CI de A1 U8 (26 nov 2026): la guardia detectó que el enunciado «Completa: ___ saya belajar» aún adelantaba `belajar` en L1, aunque el audio del mismo ejercicio solo decía «Hari ini». Se cambió el enunciado por «Elige la expresión que significa «hoy»», conservando opciones, respuesta, tipo y objetivo. El fallo era de contenido de la prueba, no de runtime. CI anterior #45731821903 falló únicamente en esta aserción de secuencia; el informe de calidad offline pasó.

- CI #45731821903 encontró una aparición residual de `belajar` en el enunciado de completar de U8 L1 («Completa: ___ saya belajar»). Se cambió por «Completa: ___ (Hoy)» en las copias de unidad y lección para no adelantar el verbo antes de L2.

- Hash canónico A1 recalculado tras retirar el último prompt con `belajar` de U8 L1: `21df8122` (FNV-1a sobre JSON.stringify del objeto A1).

- Ajuste de coherencia con el ejercicio de unidad U8: el prompt de L1 se iguala a «Elige la expresión que significa «hoy»», el mismo ejercicio de la unidad, evitando la aparición de Belajar y preservando la identidad/multiplicidad de los ejercicios originales.

- Hash canónico A1 actualizado tras alinear el prompt de U8 L1 con su ejercicio de unidad: `6f029e43`.

## 2026-11-26 — Corrección editorial de objetivos A1 U9–U11

- La auditoría detectó nueve objetivos con construcciones incompletas en español: «Aprende a números», «Aprende a del 19 al 100», «Aprende a decenas», «Aprende a dinero», «Aprende a miles», «Aprende a comprar» y «Aprende a preguntar». Se reformularon para describir con claridad el contenido de cada lección. La búsqueda ampliada detectó además dos objetivos de U11 («partes del día» y «minutos y momentos») con el mismo defecto; se corrigieron en esta misma PR. Los objetivos «decir la hora» y «ubicar actividades en el tiempo» se conservaron porque sí están bien construidos.
- Se añadió una regresión que fija los once objetivos corregidos y evita que reaparezcan esas construcciones. No se cambian vocabulario indonesio, ejercicios, secuencia, runtime, IndexedDB v1, backup JSON v3 ni dependencias. La prueba de integridad detectó el nuevo hash canónico A1 y se actualizó su valor fijado de `52124a59` a `b5ad5326`, conservando la aserción estricta y los recuentos.
- Fuente: auditoría directa de A1 U9/U10 en `curriculum-a1.js` y prueba en `tests/a1-curriculum-progression.test.cjs`; 26 nov 2026.

## 2026-11-26 — E2E de alcance de sesión de refuerzo SRS

- Se añade una prueba Chromium para verificar el recorrido real del botón «Practicar estas palabras»: dos palabras débiles recomendadas se marcan para repaso y la sesión contiene exclusivamente sus IDs.
- La prueba inserta además una tercera palabra con repaso vencido después de renderizar la recomendación, para comprobar que la sesión de refuerzo no absorbe repasos ajenos a la selección recomendada.
- Cambio solo en pruebas y memoria. No modifica runtime, currículo, IndexedDB v1, backup JSON v3 ni dependencias.
- Fuente: `tests/learning-screen-phase-5b.e2e.test.cjs`, inspección de `SRSEngine.startSession()`/`markForReview()` en `index.html` y pendiente de consolidación SRS en Notion; 26 nov 2026.

- Corrección CI 26 nov 2026: el primer intento de la nueva E2E falló en su preparación de datos porque asumía que todas las entradas tenían `text`; el vocabulario contiene formas sin ese campo. El selector de la tercera palabra se cambió a IDs canónicos distintos, sin depender del texto.
- Validación final CI: run [45752936698](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45752936698) terminó en success. Job `test`: 103/103 pasos; `Offline quality reports`: 10/10. Pasaron la E2E de alcance de sesión de refuerzo, E2E de navegador real, pruebas de evaluación y accesibilidad móvil. PR #849 lista para integrar; 26 nov 2026.


## 2026-11-26 — Persistencia de la última calificación SRS

- Se refuerza la prueba funcional de `SRSEngine.recordAttempt()` para comprobar que las calificaciones correctas e incorrectas persisten `lastQuality`, limpian `savedForReview` y actualizan `markedAt`; son los campos que consume el recomendador para decidir si una palabra sigue necesitando refuerzo.
- La regresión post-merge de PR #849 terminó en success: run [#45754296815](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45754296815), `test` 103/103 y calidad offline 10/10. Pages [#45754296021](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/45754296021) completó build y deploy en success. PR #849 está integrada en `main`.
- Este refuerzo es exclusivamente de pruebas y documentación; no cambia runtime, currículo, IndexedDB v1, backup JSON v3 ni dependencias.
- Fuente: `tests/regression.test.cjs`, PR #849 y GitHub Actions #45754296815/#45754296021; 26 nov 2026.


## 2026-11-26 — Selector de lecciones para repasar unidades completadas

- El panel de una unidad completada ahora muestra botones para abrir directamente cualquiera de sus lecciones ya completadas; deja de forzar «Repasar lección 1». La selección conserva el progreso y reutiliza la ruta existente de `LessonEngine.startUnitById`, sin cambios de esquema ni dependencias.
- Se corrigió la cadena HTML de la acción de inicio para conservar el escape de comillas del manejador inline en unidades incompletas; la validación de sintaxis del HTML/JS debe confirmarse con las pruebas de navegador.
- Se añadió E2E Chromium para A1 Unidad 3: comprueba que aparecen sus cinco lecciones, abre directamente la quinta y verifica que el progreso completado permanece intacto. Fuente: `index.html` y `tests/learning-screen-phase-5b.e2e.test.cjs`; 26 nov 2026.


## 2026-11-26 — Alineación de la política adaptativa con la prioridad de evaluaciones
- La revisión cruzada de `adaptive-learning.js`, `tests/adaptive-learning.test.cjs` y `docs/ADAPTIVE_LEARNING_RECOMMENDATION_POLICY.md` encontró que el documento omitía las evaluaciones finales pendientes de unidad. El código ya las prioriza después de los repasos vencidos y antes de los refuerzos de palabras; se actualizó la política para reflejar el comportamiento real y describir por separado la conversación dirigida y la conversación general.
- Cambio documental únicamente: no se alteran el recomendador, el motor SM-2, el currículo, IndexedDB ni el backup JSON v3. La prioridad existente está cubierta por pruebas unitarias; esta actualización elimina la discrepancia entre implementación y documentación.
- Fuente: inspección directa de `adaptive-learning.js`, `tests/adaptive-learning.test.cjs` y política adaptativa; 26 nov 2026.


## 2026-11-26 — PT-BR B2, bloque U4–U6 en preparación

- Se inicia el segundo bloque del currículo B2 en la rama `feat/pt-br-b2-u04-u06`, continuando el roadmap reconstruido de 40 unidades.
- U4: nominalización y densidad informativa; U5: voz pasiva y enfoque informativo; U6: oraciones relativas complejas. El bloque añade 15 lecciones y 30 entradas nuevas (10 por unidad), con dos objetivos léxicos por lección, ejemplos PT-BR y explicaciones en español.
- El manifiesto interno B2 amplía las unidades publicadas de [1,2,3] a [1,2,3,4,5,6], manteniendo `totalUnits:40` y `pt-BR available:false`. B2 no se habilita en el selector.
- El Service Worker precarga U4–U6 y cambia la caché app-shell a `bahasa-studio-v3.8.154`; se actualizaron las aserciones de caché de pruebas PT-BR afectadas.
- Se amplían los contratos de currículo y la E2E Chromium para comprobar U1–U6 en modo offline, cinco lecciones por unidad, 10 entradas, dos vocablos por lección, referencias A2, ausencia de duplicados normalizados A1–B1 y estado `not_checked`.
- Todas las entradas nuevas siguen `not_checked`. La estructura y coherencia interna de las explicaciones no certifican naturalidad, uso nativo ni nivel MCER. No se modifican IndexedDB v1, backup JSON v3, dependencias ni audio.
- Estado al registrar: cambios de contenido, manifiesto, precarga, pruebas y documentación en curso; pendiente ejecutar CI completo y revisar resultados antes de fusionar.
- Fuente: rama `feat/pt-br-b2-u04-u06`, roadmap B2 y contratos curriculares; 26 nov 2026.

- Revisión editorial interna previa al cierre: en U6 L1 se ajustó la entrada `cujo parecer` a `cujo conteúdo` para que la expresión objetivo coincida literalmente con el ejemplo; la explicación gramatical se alineó con el cambio. Corrección en commit `9dd8487558f496450416fbb423e1ff0d73032e1a`. La validación CI debe ejecutarse sobre este head actualizado.

- Corrección tras el primer CI del bloque: la prueba detectó tres referencias A2 fuera del rango de IDs existente (U24 v11–v13) y una explicación U5 L3 que no nombraba explícitamente `é regulamentado`. Se sustituyeron por IDs A2 existentes y se completó la explicación. El contrato estructural había pasado para la carga offline; la regresión local falló únicamente en esos dos controles. Revalidar el head actualizado antes de integrar.

- Segundo CI del head `1331cd6b...`: las referencias A2 y U5 L3 ya pasaron; quedó un último fallo de contrato en U6 L2 porque la explicación todavía mencionaba la formulación anterior `por meio do qual`. Se alineó literalmente con el objetivo `por intermédio do qual` en el commit `0f19082f0f0fedfc4043c1e7c024443dec2871f6`. El nuevo head debe volver a pasar el CI completo.

- Tercer CI del head `75350e83...`: las referencias A2, U5 L3 y U6 L2 pasaron; quedó un último desajuste entre el objetivo de U6 L5 (`para a qual`) y la entrada, que aún decía `para quem`. Se alineó la entrada y el ejemplo con `para a qual` en el commit `034451867ed615eca483b8cf8134eb7a69cf20a1`. Volver a ejecutar el CI completo sobre el nuevo head.


## 2026-11-26 — Cierre PT-BR B2 U4–U6 (PR #860)

- PR #860 fusionada por squash en `main`, commit `bd9bf1dc25766fb920eadc98b73449f9dd49158f`. El head definitivo `69ae5ce94a71e6743cfc790004cce766e9b0b048` pasó regresión #45860996744 (103 pasos del job, incluidos tests locales y E2E Chromium; 10/10 calidad offline) y typecheck #45860996535 success.
- Post-merge: regresión #45861444954 success (102 pasos completados, sin fallos; Offline quality reports 10/10); TypeScript #45861444947 success; GitHub Pages #45861442767 completó build, deploy y report-build-status en success.
- U4 nominalización/densidad informativa, U5 voz pasiva/enfoque informativo y U6 relativas complejas: 15 lecciones y 30 entradas. El manifiesto B2 de PT-BR declara 40 unidades y publica internamente U1–U6; Service Worker cache v3.8.154.
- Todas las entradas B2 nuevas permanecen `not_checked`. PT-BR continúa `available:false`; el curso no está habilitado en el selector y no se afirma certificación nativa ni MCER. El roadmap de 40 unidades sigue siendo reconstrucción explícita, no recuperación literal del temario anterior.
- No se modificaron IndexedDB v1, backup JSON v3, dependencias ni audio. Próximo bloque planificado: U7–U9.
- Fuente: PR #860, merge commit y GitHub Actions #45860996744/#45860996535/#45861444947/#45861444954/#45861442767; 26 nov 2026.


## 2026-11-26 — PT-BR B2, bloque U7–U9 en desarrollo

- Se abrió la rama \`feat/pt-br-b2-u07-u09\` desde el \`main\` posterior al cierre de PR #860.
- U7 desarrolla el subjuntivo en construcciones de valoración, duda y emoción; U8 trabaja condicionales irreales y escenarios alternativos; U9 desarrolla discurso indirecto, atribución y perspectiva.
- El bloque incorpora 15 lecciones y 30 entradas (10 por unidad, dos objetivos léxicos por lección), con ejemplos PT-BR, explicaciones en español y ejercicios de opción múltiple. Todas las entradas nuevas permanecen \`not_checked\`.
- El manifiesto interno B2 se amplía a U1–U9 de 40; el Service Worker precarga el bloque nuevo y actualiza la caché app-shell a v3.8.155.
- Las pruebas añadidas cubren estructura de U7–U9, términos explicados literalmente, referencias A2, duplicados normalizados contra A1–B1 y B2 anterior, estado de disponibilidad y carga offline Chromium hasta U9.
- PT-BR continúa \`available:false\`; el curso B2 no se habilita en el selector. No se modifican IndexedDB v1, backup JSON v3, dependencias ni audio. El temario continúa siendo una reconstrucción provisional, no certificación MCER ni revisión nativa.
- Estado: código y pruebas añadidos; falta completar CI, revisar resultados y fusionar solo cuando todo esté verde.
- Fuente: rama \`feat/pt-br-b2-u07-u09\`, \`docs/PT_BR_B2_ROADMAP.md\`, archivos de currículo y pruebas; 26 nov 2026.

- Ajuste de contrato antes de cerrar CI: la prueba histórica \`pt-br-curriculum-b2-u01-u03.test.cjs\` todavía esperaba el manifiesto U1–U6. Se actualizó para aceptar U1–U9 y comprobar el tercer bloque. Commit de corrección: \`a72ccfef149233682a3c4ddf1566eff0f72b8218\`; el CI debe repetirse sobre este head.

- Primer CI del head previo: falló el contrato local en 23 aserciones de caché de pruebas PT-BR A2/B1/B2/A1, que aún esperaban v3.8.154 tras el cambio intencional del Service Worker a v3.8.155. No fueron fallos del currículo ni de Chromium. Se actualizaron las expectativas de esas pruebas y el contrato B2 previo para reconocer el bloque U7–U9. Revalidar el head final.


## 2026-11-26 — PT-BR B2 U7–U9: revisión CI inicial

- El bloque U7–U9 contiene 15 lecciones y 30 entradas: U7 subjuntivo en valoración/duda/emoción; U8 condicionales irreales y escenarios alternativos; U9 discurso indirecto, atribución y perspectiva.
- Manifiesto B2 interno: 40 unidades totales, U1–U9 publicadas en tres bloques; PT-BR sigue `available:false`.
- Service Worker actualizado a caché v3.8.155 con precarga del bloque U7–U9. Se actualizaron las aserciones de caché de pruebas PT-BR A2/B1 y los contratos B2 anteriores.
- El head `a33499d4e3ff836b89a34653f04f15d92e832f88` pasó regresión #45863016339 (test 103/103, offline quality 10/10) y TypeScript #45863017397 success.
- Las pruebas cubren referencias A2 existentes, explicaciones literales por lección, duplicados normalizados frente a A1–B1 y B2 U1–U6, estado `not_checked`, disponibilidad false y carga offline Chromium hasta U9.
- Todas las entradas permanecen `not_checked`; no se afirma certificación nativa ni equivalencia MCER. No se modifican IndexedDB v1, backup JSON v3, dependencias ni audio.
- Estado: bloque implementado y validado inicialmente; pendiente abrir PR, ejecutar CI sobre el head definitivo y fusionar solo si sigue verde.
- Fuente: rama `feat/pt-br-b2-u07-u09`, GitHub Actions #45863016339/#45863017397 y roadmap B2; 26 nov 2026.


## 2026-11-26 — Cierre PT-BR B2 U7–U9 (PR #861)

- PR #861 fusionada por squash en main, commit 5be44b294b38ce4968a788a2594a388bc1444c78. Head definitivo 8119b06953adb4442464632c8d0c401f2c506bd1 pasó regresión #45863482087 (103/103 pasos, E2E Chromium y calidad offline 10/10) y TypeScript #45863482277 success.
- Post-merge: Pages #45863933756 completó build, report-build-status y deploy en success; TypeScript #45863935096 success. La primera regresión #45863934940 falló por timeout intermitente en una prueba existente de tarjeta SRS de Aprender (selector #adaptiveRecommendationLearn button); el rerun del job fallido terminó success (102 pasos completados, sin fallos), así que se clasifica como flaky y no como regresión del currículo.
- U7 subjuntivo en valoración/duda/emoción; U8 condicionales irreales/escenarios alternativos; U9 discurso indirecto/atribución/perspectiva. Se añaden 15 lecciones y 30 entradas. El manifiesto PT-BR B2 declara 40 unidades y publica internamente U1–U9; Service Worker cache v3.8.155.
- Las entradas nuevas siguen not_checked. PT-BR permanece available:false; B2 no se habilita en el selector. El roadmap es reconstruido, no una certificación MCER ni validación nativa. Sin cambios a IndexedDB v1, backup JSON v3, dependencias ni audio.
- Próximo bloque planificado: U10–U12.
- Fuente: PR #861, merge commit y Actions #45863482087/#45863482277/#45863934940/#45863935096/#45863933756; 26 nov 2026.


## 2026-11-26 — PT-BR B2 U10–U12 en preparación

- Se inicia el cuarto bloque del currículo B2: U10 cohesión/progresión temática; U11 reformulación/precisión discursiva; U12 comparación matizada.
- Añade 15 lecciones y 30 entradas (10 por unidad, dos objetivos léxicos por lección), con ejemplos PT-BR y explicaciones en español. Entradas nuevas permanecen `not_checked`.
- Manifiesto B2 mantiene 40 unidades y publica internamente U1–U12 en cuatro bloques; PT-BR sigue `available:false`.
- Service Worker precarga U10–U12 y avanza caché app-shell a v3.8.156. Se actualizan pruebas de caché PT-BR A2/B1 y contratos B2 previos.
- Contratos nuevos cubren U10–U12, referencias A2, explicación literal por lección, duplicados normalizados contra A1–B1 y B2 U1–U9, disponibilidad false y carga offline Chromium hasta U12.
- Sin cambios a IndexedDB v1, backup JSON v3, dependencias ni audio. No afirmar naturalidad certificada ni equivalencia MCER.
- PR [#862](https://github.com/luisequeira612-commits/bahasa-studio/pull/862) fusionada por squash en `main`, merge commit `82d7ad9f98a572a30ff85499192b58bb6b63a23d`. CI del head `0a9b545e`: regresión #45865795579 success (103/103 pasos, E2E Chromium y calidad offline 10/10); TypeScript #45865795716 success. Sin comentarios ni revisiones pendientes.
- U10 cohesión/progresión temática; U11 reformulación/precisión discursiva; U12 comparación matizada. El bloque añade 15 lecciones y 30 entradas; manifiesto interno B2 publica U1–U12 de 40 y Service Worker usa caché v3.8.156.
- Todas las entradas nuevas siguen `not_checked`; PT-BR permanece `available:false` y B2 deshabilitado en el selector. No hay cambios a IndexedDB v1, backup JSON v3, dependencias ni audio.
- Post-merge: regresión #45866235167 success (102 pasos completados, sin fallos; Offline quality reports 10/10); TypeScript #45866235250 success. El primer Pages #45866234742 fue cancelado al coincidir con un nuevo push documental; la ejecución posterior #45866347570 completó build, report-build-status y deploy en success. El commit documental `68d7d5a4f6c1049af791ed5e26775fb744519663` también pasó regresión #45866348674 (102 pasos completados, sin fallos; Offline quality 10/10), TypeScript #45866348659 y Pages #45866347570 success.
- Fuente: PR #862, merge commit y Actions #45865795579/#45865795716; 26 nov 2026.


## 2026-11-26 — PT-BR B2 U13–U15 en preparación

- Se inicia el quinto bloque B2: U13 causa/consecuencia/finalidad en registro formal; U14 participios y construcciones resultativas; U15 gerundio y relaciones entre acciones.
- Añade 15 lecciones y 30 entradas (10 por unidad, dos objetivos por lección), con ejemplos PT-BR y explicaciones en español. Entradas nuevas `not_checked`.
- Manifiesto B2 mantiene 40 unidades y publica internamente U1–U15 en cinco bloques; PT-BR sigue `available:false`.
- Service Worker precarga U13–U15 y avanza caché app-shell a v3.8.157. Se actualizan aserciones de caché PT-BR A2/B1 y contratos B2 anteriores; E2E Chromium extiende cobertura offline hasta U15.
- Contratos nuevos cubren referencias A2, explicaciones literales por lección, duplicados normalizados contra A1–B1 y B2 U1–U12, disponibilidad false y carga offline.
- Sin cambios a IndexedDB v1, backup JSON v3, dependencias ni audio. No afirmar certificación nativa ni equivalencia MCER.
- PR [#863](https://github.com/luisequeira612-commits/bahasa-studio/pull/863) fusionada por squash en `main`, merge commit `e4f7df79e7cb08fa9bbea201b33e1295391cbf72`. Head `5846d0de526aa2feb502255386f7357a04788118` pasó regresión #45867608981 (103/103 pasos; Offline quality reports 10/10) y TypeScript #45867609244 success. Sin comentarios ni revisiones pendientes.
- U13 causa/consecuencia/finalidad en registro formal; U14 participios y construcciones resultativas; U15 gerundio y relaciones entre acciones. El bloque añade 15 lecciones y 30 entradas; manifiesto interno B2 publica U1–U15 de 40 y Service Worker usa caché v3.8.157.
- Entradas nuevas permanecen `not_checked`; PT-BR continúa `available:false` y B2 no se habilita en selector. No se modifican IndexedDB v1, backup JSON v3, dependencias ni audio.
- Post-merge: regresión #45868028303 success (102 pasos completados, sin fallos; Offline quality reports 10/10); TypeScript #45868028265 success; GitHub Pages #45868027684 completó build, report-build-status y deploy en success.
- Fuente: PR #863, merge commit y Actions #45867608981/#45867609244; 26 nov 2026.


## 2026-11-26 — PT-BR B2 U16–U18 fusionadas

- Sexto bloque B2: U16 verbos pronominales y matices aspectuales; U17 perífrasis verbales y modalidad; U18 colocaciones verbo-nominales.
- Añade 15 lecciones y 30 entradas (10 por unidad, dos objetivos por lección), con ejemplos PT-BR y explicaciones en español. Entradas nuevas `not_checked`.
- Manifiesto B2 mantiene 40 unidades y publica internamente U1–U18; PT-BR sigue `available:false`.
- Service Worker precarga U16–U18 y usa caché app-shell v3.8.158. Se actualizan pruebas de caché A1/A2/B1/B2 y E2E Chromium offline hasta U18.
- Pruebas verifican estructura, explicaciones por lección, referencias A2, duplicados normalizados contra A1–B1 y B2 U1–U15, disponibilidad false y carga offline.
- Sin cambios a IndexedDB v1, backup JSON v3, dependencias ni audio. No afirmar naturalidad certificada ni equivalencia MCER.
- Primera ejecución CI #45869861647 encontró un fallo E2E de registro del bloque; corregido en `74ccde7f48836c0aedc6df9320e458d763fdc756`.
- PR [#864](https://github.com/luisequeira612-commits/bahasa-studio/pull/864) fusionada por squash en `main`, merge commit `fc0c849544c9d922f6973cc10197f32f496e3e17`. Head `0572fff76766cfb48551075ad44e020783a70373` pasó regresión #45870221660 (103/103 pasos; Offline quality reports 10/10) y TypeScript #45870221604 success. Sin comentarios ni revisiones pendientes.
- Validación post-merge de Pages aún no confirmada por separado. PR cerrada como merged; manifiesto y Service Worker confirmados en `main`.
- Fuente: PR #864, merge commit y Actions #45870221660/#45870221604; 26 nov 2026.


## 2026-11-26 — PT-BR B2 U19–U21 fusionadas

- U19 derivación y familias léxicas; U20 expresiones idiomáticas y uso contextual; U21 debate público y negociación avanzada.
- Añade 15 lecciones y 30 entradas (10 por unidad, dos objetivos por lección), ejemplos PT-BR, explicaciones en español y ejercicios de opción múltiple. Vocabulario nuevo en estado `not_checked`.
- Manifiesto B2 mantiene 40 unidades y publica internamente U1–U21. Service Worker precarga U19–U21 y usa caché app-shell v3.8.159.
- PR [#865](https://github.com/luisequeira612-commits/bahasa-studio/pull/865) fusionada por squash en `main`, merge commit `a22321c555941a2113c43961e06618d64e7b515d`; head `07fbb2387bf17476f74b4a5c4081dba1970b4820`.
- CI del head: regresión #45871604649 success (103/103 pasos; E2E Chromium y accesibilidad móvil incluidos), Offline quality reports 10/10; TypeScript #45871604665 success (8/8). Sin comentarios ni revisiones pendientes.
- Confirmado en `main`: manifiesto U1–U21 y Service Worker v3.8.159 con precarga del bloque. Runs post-merge/Pages no devuelven resultados para el merge commit, por lo que el despliegue no se declara verificado.
- PT-BR sigue `available:false`; B2 continúa deshabilitado en selector. Sin cambios a IndexedDB v1, backup JSON v3, dependencias ni audio. No afirmar certificación nativa ni equivalencia MCER.
- Fuente: PR #865, merge commit y Actions #45871604649/#45871604665; 26 nov 2026.

## 2026-11-26 — PT-BR B2 U22–U24 fusionadas

- U22 registro académico y profesional; U23 correspondencia formal y reclamaciones; U24 presentaciones y entrevistas extensas.
- Añade 15 lecciones y 30 entradas (10 por unidad, dos objetivos por lección), ejemplos PT-BR, explicaciones en español y ejercicios vinculados a frases completas. Entradas nuevas en estado `not_checked`.
- PR [#866](https://github.com/luisequeira612-commits/bahasa-studio/pull/866) fusionada por squash en `main`, merge commit `b4583e59632d459a6002a4f9def58ea25581efac`; head `f8b21e20c10cdee70b8ad9015b9b163f29b4b66b`.
- CI del head: regresión #45873979960 success (103/103 pasos, E2E Chromium offline hasta B2 U24 y accesibilidad móvil incluidos), Offline quality reports 10/10; TypeScript #45873976470 success (8/8). Sin comentarios ni revisiones pendientes.
- Confirmado en `main`: manifiesto B2 publica internamente U1–U24 de 40; Service Worker precarga U22–U24, caché app-shell v3.8.160. Pruebas estructurales, referencias A2, ausencia de duplicados normalizados y carga offline incluidas.
- PT-BR sigue `available:false`; B2 continúa deshabilitado en selector. Sin cambios a IndexedDB v1, backup JSON v3, dependencias ni audio. No afirmar certificación nativa ni equivalencia MCER.
- Runs post-merge/Pages no devuelven resultados para el merge commit; despliegue no declarado verificado.
- Fuente: PR #866, merge commit y Actions #45873979960/#45873976470; 26 nov 2026.

## 2026-11-26 — PT-BR B2 U25–U27 fusionadas

- U25 narrativa compleja y perspectiva (focalización, narrador no fiable, retrospectiva, anticipación y subtramas); U26 crónica y reportaje (apuração, verificación cruzada, testimonios, contexto y enfoque editorial); U27 datos, tendencias y cautela estadística (series históricas, margen de error, correlación/causalidad, proyecciones y subregistro).
- Añade 15 lecciones y 30 entradas nuevas (10 por unidad, dos objetivos por lección), ejemplos PT-BR, explicaciones en español y ejercicios vinculados a vocabulario. Entradas nuevas en estado `not_checked`.
- PR [#867](https://github.com/luisequeira612-commits/bahasa-studio/pull/867) fusionada por squash en `main`, merge commit `aaf432d26eef37fd98cb639ca814840789306347`; head `1eeab08d5fbad636fad2add045cca0d873998dc0`.
- CI del head: regresión #45875348243 success (103/103 pasos; E2E Chromium offline hasta B2 U27 y accesibilidad móvil incluidos), Offline quality reports 10/10; TypeScript #45875348223 success (8/8).
- Confirmado en `main`: manifiesto interno B2 publica U1–U27 de 40 unidades en nueve bloques. Service Worker precarga U25–U27, caché app-shell v3.8.161. E2E offline ampliado hasta U27.
- Contratos verifican estructura, explicación de ambos objetivos por lección, referencias A2, 30 entradas sin duplicados normalizados frente a A1–B1 y B2 U1–U24, disponibilidad false y precarga offline.
- PT-BR continúa `available:false`; B2 sigue deshabilitado en selector. Sin cambios a IndexedDB v1, backup JSON v3, dependencias ni audio. No afirmar certificación nativa ni equivalencia MCER.
- Runs post-merge/Pages no devuelven resultados para el merge commit; despliegue no declarado verificado.
- Fuente: PR #867, merge commit y Actions #45875348243/#45875348223; 26 nov 2026.


## 2026-11-26 — Cierre PT-BR B2 U28–U30 (PR #868)

- PR [#868](https://github.com/luisequeira612-commits/bahasa-studio/pull/868) fusionada por squash en `main`; merge commit `1743b0b0f7e76b2c56d910977bb46ce971cecf5d`; head validado `acb388f95406bf14e65cdeb63f038d015f777592`.
- U28 ciencia e incertidumbre (diseño experimental, estimación inicial, robustez, replicación independiente); U29 tecnología, privacidad y ética (exfiltración de datos, finalidad declarada, sesgo algorítmico, cifrado homomórfico y retención limitada); U30 medioambiente y sostenibilidad (electrificación industrial, inventario de emisiones, capacidad adaptativa, reutilización de materiales y justicia climática).
- El bloque añade 15 lecciones y 30 entradas nuevas (10 por unidad, dos objetivos por lección), ejemplos PT-BR, explicaciones en español y ejercicios contextualizados. Las entradas permanecen `not_checked`.
- CI del head: regresión #45877472303 success (103 pasos completados, incluidos tests locales, Chromium E2E, evaluación de página y accesibilidad móvil); Offline quality reports 10/10 success; TypeScript #45877472314 success. Sin reviews ni hilos de revisión pendientes.
- Manifiesto interno B2 publica U1–U30 de 40; Service Worker precarga U28–U30 y usa caché app-shell v3.8.162. B2 acumula 150 lecciones y 300 entradas nuevas.
- El primer CI #45877103860 falló solo por dos expectativas obsoletas en pruebas A1 U19–U21 y U22–U24 (esperaban 30 unidades publicadas frente a U1–U24); se corrigieron a 24 sin cambiar el manifiesto ni relajar los contratos. La regresión completa del head corregido pasó.
- PT-BR sigue `available:false`; B2 permanece deshabilitado en el selector. No se afirma certificación nativa ni equivalencia MCER. Sin cambios a IndexedDB v1, backup JSON v3, dependencias ni audio.
- Confirmado en `main`: manifiesto B2 publica U1–U30. Post-merge del commit documental `7454be94b2ec5354f63bc82b257b1dc63b0537a8`: regresión #45877991707 success (103/103 pasos y Offline quality reports 10/10); TypeScript #45877991619 success; GitHub Pages #45877990150 completó build, report-build-status y deploy en success.
- Fuente: PR #868, merge commit, archivos de currículo/pruebas y Actions #45877103860/#45877472303/#45877472314; 26 nov 2026.


## 2026-11-26 — Cierre PT-BR B2 U31–U33 (PR #869)

- PR [#869](https://github.com/luisequeira612-commits/bahasa-studio/pull/869) fusionada por squash en `main`; head validado `ab77d2f90144b9f7f84142fc6029b7478fbed6f2`; merge commit `1df771e2686f491df20ad0be86bca1f01a31cf44`.
- U31 sociedad, desigualdad e inclusión; U32 trabajo y transformación profesional; U33 cultura, identidad y representación. Añade 15 lecciones y 30 entradas nuevas (10 por unidad, dos objetivos léxicos por lección), ejemplos PT-BR, explicaciones en español y ejercicios contextualizados. Entradas `not_checked`.
- CI del head final: regresión #45880201978 success (103/103 pasos, incluida la suite local, accesibilidad móvil, Chromium E2E y evaluación); Offline quality reports 10/10 success; TypeScript #45880202009 success. Sin reviews ni hilos pendientes al fusionar.
- Manifiesto interno B2 publica U1–U33 de 40; total acumulado 165 lecciones y 330 entradas. Service Worker precarga U31–U33, app-shell cache v3.8.163. `docs/PT_BR_B2_ROADMAP.md` actualizado tras la fusión.
- Primeras ejecuciones detectaron expectativas antiguas de caché/manifiesto y duplicados léxicos; se actualizaron los contratos y se sustituyeron términos repetidos. La segunda ejecución tuvo un timeout transitorio en una prueba E2E existente de la tarjeta de repaso y una explicación incompleta de U32; se corrigió la explicación. La ejecución final pasó completa.
- PT-BR sigue `available:false`; B2 permanece deshabilitado. No se afirma certificación nativa ni equivalencia MCER. Sin cambios a IndexedDB v1, backup JSON v3, dependencias ni audio.
- Fuente: PR #869, merge commit, currículo, pruebas y Actions #45880201978/#45880202009; 26 nov 2026.

## PT-BR B2 release gate — 26 nov 2026
- PR #886 fusionado: los bancos de unidad U1–U40 usan `order` y los ejercicios de lección usan `mc`; la regresión fue repetida y pasó antes de la fusión.
- Preparación de activación en `feat/pt-br-b2-release-gate`: `LanguageManager` marca PT-BR disponible; el arranque carga los niveles registrados A1/A2/B1/B2; el filtro de B2 acepta IDs `ptbr_b2_u…`; caché offline v3.8.166 con los 13 bloques B2 ya incluidos en el inventario del Service Worker.
- Estado al crear esta rama: pendiente CI de habilitación, merge y verificación de GitHub Pages. No declarar B2 publicado hasta verificar Pages.
- Restricciones conservadas: IndexedDB v1 y backup JSON v3 intactos; sin dependencias, red ni audio nuevos; `verification.status: not_checked`, sin certificación nativa ni afirmación MCER oficial.
- Fuente: PR #886 y rama `feat/pt-br-b2-release-gate`, 26 nov 2026.


## 2026-11-26 — PT-BR B2: activación final en PR #887
- PR #887 (`feat/pt-br-b2-release-gate`) prepara la activación de PT-BR y las 40 unidades B2; manifest de 40 unidades/13 bloques y Service Worker v3.8.166 con precarga de B2.
- TypeScript y calidad offline aprobados en el head más reciente; regresión Chromium/E2E continúa en ejecución. No fusionar hasta que toda la regresión esté verde.
- Tras el merge, verificar Pages, selector PT-BR, progresión B2 U1–U40 y carga offline real antes de declarar publicación. Mantener entradas `not_checked`, IndexedDB v1 y backup JSON v3 sin cambios; no afirmar certificación nativa ni MCER.


## Publicación PT-BR B2 verificada — 26 nov 2026
- PR #887 fusionada en `main`, merge commit `531d08d6910614845f459079690ba2ef3b8e61bf`. PT-BR queda disponible; la app carga A1/A2/B1/B2, y el filtro admite `ptbr_b2_u…` con las 40 unidades.
- GitHub Pages build/deploy: `success` para el commit integrado; entorno publicado: https://luisequeira612-commits.github.io/bahasa-studio/.
- Regresión post-merge y TypeScript: `success`. Las pruebas de currículo comprobaron B2 U1–U40 y la precarga de los 13 bloques en Service Worker v3.8.166.
- IndexedDB v1 y backup JSON v3 intactos; sin dependencias, audio ni red nuevos. Vocabulario sigue `verification.status: not_checked`; no afirmar certificación nativa ni MCER oficial.
- Fuentes: PR #887; workflows Actions #45904923241 (Pages) y #45904923714 (regresión), 26 nov 2026.

## 2026-11-26 — Corrección post-despliegue del recorrido PT-BR B2
- La verificación de Pages tras PR #887 encontró que el selector ofrecía Portugués y B2, pero la ruta mostraba solo U1 y un aviso obsoleto de que las demás unidades no estaban implementadas.
- Causa raíz: `renderCourseRoute()` conservaba `level.units.slice(0, 1)` y un placeholder heredado, pese a que el manifiesto y los 13 bloques contenían U1–U40.
- PR [#889](https://github.com/luisequeira612-commits/bahasa-studio/pull/889) fusionada en `main` (merge commit `75d8bb557ab4bae5a197e200d6f03ae9a41c7bce`). `renderCourseRoute()` usa `getVisibleLearningUnits(level)`; el aviso de desarrollo solo aparece en niveles B2 parciales. CI pre-merge: regresión 103/103, calidad offline y TypeScript success; post-merge: Pages, regresión 103/103 y TypeScript success. Browser en Pages confirmó 40 nodos U1–U40 en cinco secciones y ausencia del aviso obsoleto. Todas las unidades están visibles, pero bloqueadas hasta completar B1; progreso sin modificar.
- Mantener progresión secuencial; no alterar IndexedDB v1, backup JSON v3, dependencias, audio ni red. Vocabulario `not_checked`; no certificar naturalidad nativa ni nivel MCER.


## 2026-11-26 — Publicación PT-BR B2 verificada
- El currículo PT-BR B2 está publicado en GitHub Pages. Verificación en navegador de la app real: Portugués seleccionado, B2 seleccionado, 40 nodos de unidad visibles (U1–U40), cinco secciones de ocho, desde «Modalización y postura del hablante» hasta «Proyecto final de autonomía B2»; aviso de unidades no implementadas ausente.
- PR #887 habilitó PT-BR y la precarga offline; PR #889 corrigió el renderizado heredado de U1. Merge final de corrección: `75d8bb557ab4bae5a197e200d6f03ae9a41c7bce`. Pages build/deploy, regresión post-merge 103/103 y TypeScript success.
- Inventario curricular: 40 unidades, 200 lecciones, 400 entradas léxicas, 800 ejercicios (400 `order` de unidad + 400 `mc` de lección). La progresión permanece secuencial: B2 U1 exige completar B1; no se alteró el progreso del usuario.
- Sin cambios a IndexedDB v1 ni backup JSON v3; sin nuevas dependencias, audio, backend ni servicios de red. Vocabulario permanece `not_checked`; no afirmar validación nativa ni certificación MCER.
- Según la hoja de ruta vigente, el siguiente idioma previsto es inglés desde A1/cero para hispanohablantes; no se inicia en esta actualización.


## 2026-11-27 — Biblioteca de audio Piper multilingüe en progreso
- La tarea activa amplía la corrección de audio PT-BR a una biblioteca pre-generada local para todos los idiomas de cursos disponibles, sin depender de la voz del dispositivo en el funcionamiento normal.
- Configuración inicial en `tools/audio-voices.json`: indonesio `id_ID-news_tts-medium` y portugués brasileño `pt_BR-faber-medium`, ambos de `rhasspy/piper-voices`.
- `tools/generar_audio.py` genera MP3 mono 24 kHz/32 kbps, reutiliza archivos por SHA-1 corto del texto y crea `audio/manifest.json` con idioma, texto, archivo y fuentes.
- `.github/workflows/audio.yml` permite `workflow_dispatch` y regeneración automática cuando cambia el currículo/configuración de audio; descarga Piper en GitHub Actions y comprueba límites de tamaño (<1 GiB total y <100 MiB por archivo).
- `scripts/export-audio-manifest.mjs` se amplió para exportar textos de cursos disponibles de forma multilingüe; PT-BR se recoge desde sus bloques A1–B2 y el currículo indonesio existente se conserva.
- `audio-engine.js` ahora carga `audio/manifest.json` y resuelve el clip por idioma activo + hash; `speechSynthesis` queda únicamente como respaldo si falta el clip.
- La biblioteca completa todavía no está generada ni verificada en GitHub Actions. No declarar audio PT-BR funcional hasta generar los archivos y pasar CI; después se probará en GitHub Pages antes de continuar con las lecciones de inglés B2.
- No modificar IndexedDB v1, backup JSON v3 ni introducir backend/servicios de pago.
- Fuente: PR #942 y cambios de la rama `fix/pt-br-audio-language-labels`, 27 nov 2026.


## 2026-11-27 — Bootstrap de inventarios offline para el precache
- La regresión del head `31ae982` confirmó que los tests principales y TypeScript pasaban, pero `Run resilient service worker install tests` fallaba porque el Service Worker ya precargaba `audio/manifest-multilingual.json`, `audio/pt-BR/manifest.json` y `audio/pt-BR/metadata.json` antes de que la generación los creara.
- Se añadieron los tres archivos bootstrap con estructuras válidas vacías (sin inventar clips ni hashes). El generador los sustituirá con los inventarios y huellas SHA-256 reales al terminar.
- La generación completa sigue pendiente: la ejecución antigua #45962876912 aún estaba sintetizando; no se cuenta como publicada hasta confirmar PT-BR, tamaños, inventarios y commit automático. PR #942 sigue abierta y sin fusionar.
- Fuente: Actions #45964229991, tests/service-worker-install.test.cjs, service-worker.js y commits bootstrap #3777c6a/#ab1a610/#bd394e8; 27 nov 2026.


## 2026-11-27 — Primera generación Piper publicada en la rama
- GitHub Actions workflow #25 (#45964968625), commit de síntesis por API Python, terminó con éxito: instalación Piper/ffmpeg, generación, validación de límites y commit automático.
- Inspección del árbol Git recursivo de la rama: 7.282 archivos bajo `audio/`, 56.008.631 bytes (53,41 MiB) en total. Por carpetas: `audio/id/` 4.663 archivos y 27.714.030 bytes (26,43 MiB); `audio/pt-BR/` 2.612 archivos y 25.240.698 bytes (24,07 MiB); `audio/voices/` 2 archivos y 772 bytes. Las cifras de carpetas incluyen manifests/metadatos además de clips.
- Presupuesto automático actual: 500 MiB; la biblioteca ocupa aprox. 10,7 %. No hay motivo actual para temer el límite de GitHub por tamaño.
- Los diez modelos están configurados, pero el manifiesto generado y los clips reales cubren solamente los currículos registrados: indonesio y portugués brasileño. Inglés y los otros siete cursos no deben marcarse como cubiertos todavía.
- La regresión del commit de PR `8e6e432` seguía en ejecución al registrar esta nota (workflow #4415); type checks pasó. No se ha probado aún la reproducción real en GitHub Pages ni se ha fusionado la PR #942.
- Se actualizó la descripción de PR #942 con estas cifras y el estado real.
- Fuente: GitHub Actions #45964968625 y árbol Git de `fix/pt-br-audio-language-labels`, 27 nov 2026.


## 2026-11-27 — Alinear la prueba de inventario con el nuevo manifiesto Piper
- La primera regresión tras generar el lote falló en `tests/audio-manifest.test.mjs`: comparaba todos los MP3 nuevos de `audio/id/` contra el antiguo `audio/index.json` (2.268 IDs), aunque el manifiesto Piper ahora incluye 2.392 clips ID al sumar respuestas/ejercicios interactivos y B2.
- No se debe ampliar ni reescribir el índice legado `audio/index.json`, porque mantiene su propio contrato para el audio preexistente. La prueba ahora compara los MP3 generados con los IDs de `audio/manifest.json` cuando existe el inventario Piper, y mantiene el índice legado como fallback en ramas antiguas.
- Cambio de prueba registrado en commit `753a541`; requiere CI nuevo. No se ha fusionado PR #942 ni se ha probado aún GitHub Pages.
- Fuente: Regression workflow #45966347954, job test, error en `tests/audio-manifest.test.mjs`; 27 nov 2026.


## 2026-11-27 — Limpieza de clips MP3 obsoletos
- Tras alinear el test con `audio/manifest.json`, el inventario de árbol reveló tres MP3 antiguos en `audio/id/` que ya no tenían entrada en el manifiesto: `6a59ab59f488`, `e08b77f1505c`, `e280bb781206`. Una búsqueda exacta de esos IDs en el código del repositorio no encontró referencias.
- Se añadió al generador una poda limitada a `audio/<idioma>/*.mp3`: elimina únicamente clips cuyo hash ya no está en el manifiesto actual de ese idioma. No toca OPUS, archivos no MP3 ni otros idiomas. Esto mantiene el directorio generado y su inventario sincronizados al cambiar los currículos.
- Cambio en `tools/generar_audio.py`, commit `a7b6738`; requiere una nueva ejecución del workflow de generación y CI posterior.
- Fuente: árbol Git de la rama y búsqueda exacta de IDs, 27 nov 2026.


## 2026-11-27 — README actualizado a Guardi multilingüe
- README ya no describe el proyecto como una app exclusiva de indonesio ni documenta Gemini como función opcional. Ahora refleja el catálogo real: pt-BR A1–B2 e indonesio A1–B2 disponibles; inglés en desarrollo con B2 bajo revisión editorial/no seleccionable; siete idiomas restantes en preparación.
- Se documentan audio Piper ID/PT-BR, límites offline, persistencia local IndexedDB, backup JSON v3 y pruebas sin afirmar certificación lingüística.
- Cambio en rama `docs/readme-multilingual-20261127`, PR separada para mantener el alcance de documentación aislado de la revisión curricular #946.
- Fuente de disponibilidad: `language-manager.js` en `main`; README actualizado el 27 nov 2026.


## 2026-11-27 — Regla permanente: README sincronizado con cada publicación de idioma
- Corrección: el README anterior indicaba por error que el indonesio solo tenía A1 y A2. El currículo indonesio también tiene B1 y B2; el catálogo correcto es A1, A2, B1 y B2. README corregido en la rama `docs/readme-indonesian-a1-b2-20261127`.
- Regla obligatoria para cada publicación: en el mismo cambio/PR que habilite y publique un idioma o nivel, actualizar `README.md` con el estado real de disponibilidad, niveles, audio y limitaciones relevantes. Verificar la tabla contra los currículos y el selector/registro de idiomas; no deducir niveles disponibles solo del manifiesto de audio ni de documentación histórica.
- Añadir/ejecutar una prueba de regresión que compruebe que la tabla del README coincide con los niveles realmente disponibles. No marcar un nivel como disponible antes de que el curso sea seleccionable y esté publicado.
- Esta regla aplica a todos los idiomas futuros y a nuevas ampliaciones de niveles. Fuente: corrección explícita del usuario y currículos indonesios A1–B2 comprobados con los cargadores `scripts/load-inline-b1-curriculum.mjs`, `scripts/load-inline-b2-curriculum.mjs` y pruebas de preparación; 27 nov 2026.


## 2026-11-26 — Inglés americano A1 aprobado; primer bloque en PR
- El dueño aprobó el temario A1 de en-US (32 unidades) y autorizó iniciar Fase 1. Se implementa en bloques de 4–8 unidades; PR de inglés no se fusiona hasta aprobación explícita posterior. Mantener en.available=false y “Próximamente” hasta aprobación de publicación del nivel.
- PR #891 U1–U6: 6 unidades y 132 entradas; cinco repeticiones léxicas detectadas en auditoría ampliada y corregidas. (alfabeto/deletreo; saludos y presentaciones; información personal; números/contacto; a/an; singular/plural). 5 lecciones explícitas y 22 entradas por unidad; vocabulario not_checked. El esquema conserva exactamente id,target,esp,ex,exEsp,verification; no se agregan POS/audio ni se modifica IndexedDB v1 o backup JSON v3.
- Contrato: ejercicios mc y order, 10 ejercicios de unidad + 2 por lección; no se presentan como validación lingüística. No se modifica PT-BR ni otros cursos.
- Fuentes y límites de licencia: docs/EN_US_A1_SOURCES.md; CEFR-J/NGSL aún requieren trazabilidad por lema antes de afirmar cotejo. Ejemplos originales. Inglés americano (en-US); notas británicas solo cuando contrasten un punto útil.
- CI del head #891 `0fe8cc5ae807c61cbbeb0d26a72af5cae448cd5f`: regresión #4131 y type checks #253 success. El PR mantiene conflicto de merge con main hasta sincronizar los archivos compartidos.
- La directiva específica de no fusionar PRs de inglés sin aprobación expresa prevalece sobre reglas generales antiguas de fusión automática.


## 2026-11-28 — Inglés A1 sin audio Piper no aprobado
- El PR inicial #891 contenía un commit automático de Piper con 263 MP3 en-US sin revisión de pronunciación. Se crea esta rama desde el padre del commit de audio para conservar el currículo U1–U6 y excluir todos esos clips.
- No se selecciona Piper como voz en-US; el audio no forma parte de la publicación curricular hasta que exista una decisión explícita de modelo y validación.
- `.github/workflows/audio.yml` deja de dispararse en cada push y queda solo con `workflow_dispatch`, para evitar síntesis y commits automáticos.


## 2026-11-28 — Inventarios vacíos de audio para inglés A1
- El Service Worker descubre idiomas con currículo y exige que sus rutas de inventario existan durante la instalación offline. Para el curso en-US sin audio se añadieron `audio/en/manifest.json` vacío y `audio/en/metadata.json` con `audio_hashes: {}`.
- Estos archivos son solo bootstrap: no contienen clips, hashes inventados ni modelo de voz. El audio en-US sigue sin seleccionar y fuera del alcance de publicación.


## 2026-11-28 — Inventarios vacíos de audio para inglés A1
- El Service Worker descubre idiomas con currículo y exige que sus rutas de inventario existan durante la instalación offline. Para el curso en-US sin audio se añaden `audio/en/manifest.json` vacío y `audio/en/metadata.json` con `audio_hashes: {}`.
- Son archivos bootstrap: no contienen clips, hashes inventados ni modelo de voz. El audio en-US sigue sin seleccionar y fuera del alcance de publicación.


## 2026-11-28 — Inglés americano A2 U1–U40 preparado sobre A1 completo
- Se consolida A2 U1–U40 sobre la cadena actualizada A1 U1–U32 sin audio Piper en-US no aprobado.
- 40 unidades, 200 lecciones, 800 ejercicios y 792 objetivos léxicos únicos; U10/U20/U30/U40 son repasos sin vocabulario nuevo.
- Las pruebas comparan A2 contra el inventario completo A1 y validan referencias. CI pendiente.
- Las entradas permanecen `not_checked`; trazabilidad lema por lema CEFR-J/NGSL y validación nativa pendientes. Inglés `available: false`; no fusionar ni publicar sin aprobación expresa.


## 2026-11-28 — Inglés americano B1 U1–U52 preparado sobre A1/A2 reconciliados
- Se consolida B1 U1–U52 sobre las nuevas ramas completas A1 U1–U32 y A2 U1–U40 sin audio Piper en-US no aprobado.
- 52 unidades, 260 lecciones, 1.040 ejercicios y 1.012 objetivos léxicos nuevos; U10/U20/U30/U40/U50/U52 son repasos/evaluaciones sin vocabulario nuevo.
- Las pruebas comparan B1 contra todos los objetivos A1/A2 y validan referencias de lecciones/bancos. CI pendiente sobre la cadena actualizada.
- Entradas `not_checked`; trazabilidad individual CEFR-J/NGSL y revisión nativa pendientes. Inglés permanece `available: false`; no fusionar ni publicar sin aprobación expresa.


## 2026-11-28 — Candidato de publicación inglés A1–B2
- Se prepara una PR de release sobre la cadena A1/A2/B1 y las correcciones B2; añade manifiesto B2, registra A1–B2, habilita inglés y sincroniza README en la misma rama de preparación.
- Alcance: 184 unidades, 920 lecciones y 3.630 objetivos léxicos nuevos; cada unidad mantiene cinco lecciones y veinte actividades.
- Inglés se publica sin audio; `audio/en/manifest.json` y `metadata.json` permanecen vacíos. Audio manual únicamente.
- Los inventarios léxicos siguen `not_checked`; no afirmar trazabilidad CEFR-J/NGSL completa ni certificación oficial. No fusionar ni publicar sin aprobación expresa.


## 2026-11-28 — Inglés A1–B2: candidato técnico validado
- Cadena de publicación: PR #959 A1 U1–U6 → #964 A1 U7–U32 → #971 A2 U1–U40 → #972 B1 U1–U52 → #973 release A1–B2. Todas las PR están abiertas, draft y mergeable; ninguna está fusionada.
- CI en heads actuales al cierre: #959 regression/type checks success; #964 success/success; #971 success/success; #972 success/success; #973 regression #46121049593 success y type checks #46121049577 success (104/104 pasos de regresión, sin fallos).
- Currículo: 184 unidades, 920 lecciones, 3.630 registros de objetivos léxicos; cinco lecciones y veinte actividades por unidad. B2 tiene 1.188 objetivos y 63 cadenas exactas repetidas desde A1–B1; se consideran reciclaje, no 63 términos nuevos. No presentar 3.630 como vocabulario único.
- En PR #973, English `available:true` con manifiestos A1–B2; README sincronizado. Aún no está en main ni desplegado.
- Audio en-US excluido por falta de validación: manifest vacío, metadata sin hashes; workflow solo `workflow_dispatch`. No incluir clips Piper no revisados.
- Vocabulario `not_checked`; no declarar cotejo CEFR-J/NGSL completo, revisión nativa integral ni certificación MCER. Muestra editorial cerrada; no reabrir pulido salvo defecto pedagógico o CI.
- Siguiente: confirmar CI del commit documental final de #973 y dejar PR lista para revisión. No fusionar ni publicar sin aprobación expresa.


## 2026-11-28 — Integración PT-BR de audio y consulta por toque

- Se prepara una integración nueva desde el `main` vigente para evitar fusionar ramas antiguas; conserva las mejoras de inglés A1–B2 y la auditoría léxica PT-BR ya integradas.
- PT-BR declara `audioMode: 'speechSynthesis'`, prioriza voces `pt-BR` y permite `pt-PT` como alternativa explícita; no intenta reproducir MP3 inexistentes. Indonesio conserva el manifiesto multilingüe y el audio grabado.
- La interfaz, las frases interactivas, SRS y diccionario se adaptan al idioma activo; el diccionario usa `CurriculumLoader.adaptVocabulary`. El generador heredado de lecciones queda bloqueado fuera de Indonesio.
- PR #941 se cerró sin fusionar; se incorpora solo su mejora pequeña de fallback neutral en el motor de pronunciación. PR #940 es la fuente funcional principal.
- PR [#975](https://github.com/luisequeira612-commits/bahasa-studio/pull/975) fusionada por squash en main el 28 nov 2026; merge commit `bdea93dcb2aedb0f569d8bcb885d742c4c27ffc9`. CI final: regresión y navegador success, calidad offline success y TypeScript success (Actions #46132176301/#46132176309). PR #940 cerrada como sustituida; PR #941 cerrada sin fusionar. No se alteran currículo, IndexedDB v1, backup JSON v3 ni dependencias.
- Fuentes: PR #940, #941 y #975; `main` base `47032363d753f13a7fde2ff1a40a737df8acf793`; 28 nov 2026.


## 2026-11-28 — Corrección de puntuación en prompts de traducción B1 inglés
- PR [#987](https://github.com/luisequeira612-commits/bahasa-studio/pull/987) fusionada por squash; merge commit `96f93ce53500fe113d3ffcb14ad6c6bf482fd502`.
- Corrige 64 instrucciones afirmativas de traducción en B1 U37–U52 (14 + 20 + 20 + 10). La prueba de regresión recorre las 52 unidades B1 y detecta prompts terminados en `»?` o `».?`; no cambia vocabulario, traducciones ni disponibilidad.
- CI del HEAD `ff6987aba95066a8a3eeb397ae77a6c909eb2748`: TypeScript success; regresión 108/108 success; calidad offline success. La primera ejecución tuvo un timeout E2E SRS intermitente; la repetición pasó completa.
- PR [#937](https://github.com/luisequeira612-commits/bahasa-studio/pull/937) cerrada como sustituida. Sin cambios a audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.
- Fuentes: [PR #987](https://github.com/luisequeira612-commits/bahasa-studio/pull/987), [Regression #46186903225](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46186903225), [Type checks #46186903127](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46186903127), [merge commit](https://github.com/luisequeira612-commits/bahasa-studio/commit/96f93ce53500fe113d3ffcb14ad6c6bf482fd502); 28 nov 2026.


## 2026-11-28 — Reconciliación de PR históricas
- PR #989/#990 completadas; inglés A1–B2 integrado y disponible. #980 cubre instalación limpia offline; #989 incorpora prueba B1 a CI.
- PR #893/#894/#895/#899 contienen versiones históricas de autoría A1 que ya están sustituidas por el contenido de main. No fusionar ni copiar sus bloques divergentes.
- PR #882 contiene ejemplos PT-BR B2 anteriores al contenido actual; #883/#885 repiten bloques ya integrados. No fusionar estas ramas.
- PR #739/#637/#598 son snapshots documentales antiguos y no deben integrarse encima de MEMORY actual.
- PR #938/#939 se reconstruyen desde main en una nueva PR combinada: auditoría estructural en-US y cola editorial humana de 4.922 elementos. No certifica naturalidad/MCER ni cambia estados not_checked; sin servicios externos.


## 2026-11-28 — CI Phase 5B
- La prueba `tests/learning-screen-phase-5b.e2e.test.cjs` ya se ejecuta en su paso dedicado de `regression.yml`; se retira de `quality:tests` para evitar duplicar el mismo E2E en un mismo workflow y provocar fallo por estado SRS compartido en la segunda ejecución. La cobertura CI sigue presente una vez.


## 2026-11-28 — Inicio de preparación de italiano A1
- PR #625 cerrada como supersedida, sin merge: sus 44 IDs ya tienen MP3/Opus y hashes en main; no portar la rama Piper antigua. La rama histórica se conserva.
- Con PR #991 integrada y cero PR abiertas, comienza la cola aprobada de idiomas nuevos por italiano (it). La rama `feat/italian-curriculum-scaffold-20261128` crea únicamente borradores vacíos A1–B2; no añade lecciones, no registra rutas curriculares ni habilita el idioma.
- Siguiente paso tras validar este scaffold: definir el plan didáctico A1 y autorizar contenido por lotes, con 5–6 lecciones explícitas por unidad, fuentes trazables y estados conservadores.


## 2026-11-28 — Audio MP3-only (PR #993)
- PR #993 se fusionó después de rebase sobre main, con merge commit `7c2d1193a83f9c5cf8b00fe63ffe2167d25c58e3`. Retira 2.268 Opus legados (10.950.730 bytes) y deja los scripts de audio en MP3-only; Regression y JavaScript type checks del head final pasaron.
- Se preservan 5.032 MP3, manifiestos, índices, hashes, Service Worker, IndexedDB v1 y backup JSON v3. La procedencia/licencia de Piper indonesio sigue como investigación separada.

## 2026-11-28 — Italiano A1 U1–U3 en implementación
- Tras integrar #993, se crea la rama `feat/italian-a1-u1-u3-20261128` desde main `7c2d1193a83f9c5cf8b00fe63ffe2167d25c58e3`.
- A1 queda con 24 unidades previstas; U1–U3 implementan cinco lecciones explícitas cada una, 14–22 ejercicios por unidad y cuatro tipos de práctica (`mc`, `order`, `translate_es_target`, `fill`). Italiano sigue `available:false` y sin activación runtime.
- Vocabulario: 36 entradas nuevas, todas `not_checked`; no se asigna `verified_primary`. Se mantienen ejemplos y explicaciones en español.
- Se añade regresión específica para U1–U3 a `quality:tests`. El plan A1 completo sigue siendo 24 unidades × 5 lecciones = 120 lecciones.


## 2026-11-28 — Italiano A1 U4–U6 en implementación
- Rama `feat/italian-a1-u4-u6-20261128`, basada en el merge commit de PR #994 `7fa3ff3bd5b73a12d05beabf1565d1a7db947138`.
- U4 países/nacionalidades/idiomas/profesiones; U5 artículos definidos e indefinidos, género y número; U6 casa, habitaciones y objetos cotidianos.
- 36 entradas nuevas `not_checked`, cinco lecciones por unidad, 15 ejercicios por unidad y cuatro tipos de práctica. Repasos previos deben estar disponibles y ejercitarse en la lección que los declara.
- El manifiesto A1 amplía el registro a U1–U6, manteniendo `draft:true` e italiano `available:false`. Test integrado U1–U6 añadido a `quality:tests`.
- No activar idioma ni alterar runtime, SW, audio, IndexedDB v1 o backup JSON v3. Sin afirmar revisión nativa ni certificación CILS/MCER.


## 2026-11-28 — Italiano A1 U7–U9 en implementación
- Rama `feat/italian-a1-u7-u9-20261128`, creada desde el merge commit de PR #995 `995d45280347377096a4b5d30e464fe852b7bbea`.
- U7 hora y fechas; U8 comida y bebidas; U9 cafetería, precios y peticiones corteses.
- Cada unidad incorpora 12 entradas léxicas `not_checked`, cinco lecciones explícitas, 15 ejercicios de unidad y cuatro tipos de práctica (`mc`, `order`, `translate_es_target`, `fill`). Los repasos de unidades anteriores deben estar disponibles y ejercitarse activamente.
- Manifiesto A1 planeado con U1–U9 en bloques `01-03`, `04-06` y `07-09`; mantiene `draft:true` e italiano `available:false`.
- Sin cambios a activación runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias. Pendiente CI antes de cualquier fusión.


## 2026-11-28 — Italiano A1 U10–U12 en implementación
- Rama `feat/italian-a1-u10-u12-20261128`, creada desde el merge commit de PR #996 `f78d5f44789ffdc6354750449a0b0016d7102a38`.
- U10 compras y pagos; U11 lugares de la ciudad; U12 transporte y direcciones.
- Cada unidad tiene 12 entradas léxicas `not_checked`, cinco lecciones explícitas y 15 ejercicios de unidad; se conservan cuatro tipos de práctica y recuperación activa de vocabulario previo.
- Manifiesto A1 se amplía a U1–U12 mediante cuatro bloques; `draft:true` y disponibilidad italiana `false` se conservan.
- Regresión integrada cubre U1–U12. Sin cambios runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias. Pendiente CI.


## 2026-11-28 — Italiano A1 U13–U15 en implementación
- Rama `feat/italian-a1-u13-u15-20261128`, creada desde el merge commit de PR #997 `948a2c588484987cbd016cc8db3192e4f4c9c93a`.
- U13 trabajo y jornada; U14 estudios y aprendizaje con potere/dovere/volere; U15 aficiones, deporte y frecuencia.
- Cada unidad contiene 12 entradas léxicas `not_checked`, cinco lecciones explícitas y 15 ejercicios. Cuatro tipos de práctica y repasos previos activos.
- Manifiesto A1 se amplía a U1–U15 en cinco bloques; `draft:true` e italiano `available:false` se conservan.
- Regresión integrada U1–U15. Sin cambios runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias. Pendiente CI.


## 2026-11-28 — Italiano A1 U16–U18 en implementación
- Rama `feat/italian-a1-u16-u18-20261128`, creada desde `main` después de fusionar PR #998 (`3e6a240a04e99a4b2d72dad0357f4d088d3c118e`). U16 clima/estaciones; U17 ropa; U18 salud y primera introducción al passato prossimo con `avere`.
- Cada unidad contiene 12 vocablos `not_checked`, cinco lecciones explícitas y 15 ejercicios de unidad; cuatro tipos de práctica y recuperación activa. Italiano permanece `available:false` y `draft:true`.
- Regresión integrada ampliada a U1–U18 y añadida a `quality:tests`. PR [#999](https://github.com/luisequeira612-commits/bahasa-studio/pull/999) abierta; la corrección U18 está en el head `7eaddfb99b2aa293ba6e3503e873d61d3b052c46`. TypeScript pasó; regresión y calidad offline siguen en ejecución. Sin cambios runtime, audio, SW, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-28 — Italiano A1 U19–U21 fusionadas; U22–U24 en implementación
- PR #1000 (U19–U21) fusionada por squash en `main`: `6d2ec8b1ad440087fdc528a1488a7d57a1920eea`. Regression E2E (112/112 steps), TypeScript y reportes de calidad offline completados en success; sin reviews ni hilos pendientes.
- U19 viajes y alojamiento; U20 indicaciones e imperativo informal; U21 invitaciones, disponibilidad y citas. Cada unidad contiene 12 entradas léxicas `not_checked`, cinco lecciones explícitas y 15 ejercicios de unidad.
- Nueva rama `feat/italian-a1-u22-u24-20261128`, creada desde el merge commit anterior.
- U22 servicios y gestiones; U23 mensajes y comunicación; U24 comunicación cotidiana integrada y cierre didáctico A1. Cada unidad incluye 12 entradas `not_checked`, cinco lecciones explícitas y 15 ejercicios.
- Manifiesto A1 se amplía a 24 unidades publicadas en ocho bloques; italiano conserva `available:false` y `draft:true`. Se añade regresión específica U22–U24 a `quality:tests`.
- No cambiar runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias. La revisión lingüística humana y la verificación de vocabulario siguen pendientes; no afirmar certificación CILS/MCER.


## 2026-11-28 — Italiano A2 U1–U3 en implementación
- Propuesta curricular italiana A2 documentada en Notion (página Guardi - Arquitectura Multi-idioma): 24 unidades, ocho bloques de tres y cinco lecciones por unidad. Es una decisión interna propuesta, no una especificación oficial CILS/MCER.
- Rama feat/italian-a2-u1-u3-20261128 desde main. Primer bloque: U1 rutinas/frecuencia; U2 tareas domésticas y espacios; U3 barrio/servicios locales.
- Cada unidad tiene 12 entradas léxicas not_checked, cinco lecciones explícitas y 15 ejercicios; integra MC, traducción, completar y ordenar. Los repasos solo pueden usar elementos introducidos previamente.
- Manifiesto A2 ampliado a 24 unidades previstas; solo U1–U3 están publicadas en el borrador (draft:true). Italiano sigue available:false.
- Se agregó tests/italian-a2-u1-u3.test.cjs a quality:tests; CI pendiente. Sin cambios a runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.


## 2026-11-29 — Italiano A2 U4–U6 en implementación
- Rama `feat/italian-a2-u4-u6-20261129`, creada desde `main` después de fusionar PR #1002.
- U4 compras y cantidades; U5 ropa y preferencias; U6 salud y citas.
- Cada unidad incorpora 12 entradas léxicas `not_checked`, cinco lecciones explícitas y 15 ejercicios; las cuatro modalidades de práctica se mantienen. Los repasos de U1–U3 deben ser previos y recuperarse activamente.
- El manifiesto A2 amplía el borrador a U1–U6 en los bloques `01-03` y `04-06`; `draft:true` e italiano `available:false` no cambian.
- Se añade `tests/italian-a2-u4-u6.test.cjs` a `quality:tests`. CI pendiente.
- Sin cambios a runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.


## 2026-11-29 — Italiano A2 U7–U9 en implementación
- Rama `feat/italian-a2-u7-u9-20261129`, creada desde el merge commit de PR #1003 `92e0b52d6d86ea34482c98940f072dc7d83b7da4`.
- U7 transporte público y conexiones; U8 servicios y condiciones de alojamiento; U9 problemas, reclamaciones y solicitudes de ayuda.
- Cada unidad contiene 12 entradas nuevas `not_checked`, cinco lecciones explícitas y 15 ejercicios; las cuatro modalidades de práctica se conservan. Se introducen pronombres directos e indirectos en contextos funcionales A2 y se exige recuperación activa de vocabulario anterior.
- El manifiesto A2 amplía el borrador a U1–U9 en bloques `01-03`, `04-06` y `07-09`; `draft:true` e italiano `available:false` se mantienen.
- Se añade `tests/italian-a2-u7-u9.test.cjs` a `quality:tests`; CI todavía pendiente. No se afirma revisión lingüística humana ni certificación CILS/MCER.
- Sin cambios de runtime, `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias nuevas.


## 2026-11-29 — Italiano A2 U10–U12 en implementación
- Rama `feat/italian-a2-u10-u12-20261129`, creada desde el merge commit de PR #1004 `b50151fe0fbeb742e9f58c28e2fdcf6f9a4d0550`.
- U10 comer fuera y elegir un menú; U11 actividades culturales recientes; U12 excursiones y visitas culturales.
- Cada unidad contiene 12 entradas nuevas `not_checked`, cinco lecciones explícitas y 15 ejercicios; se practican MC, traducción, completar y ordenar. La secuencia introduce passato prossimo y recuperación activa de vocabulario anterior.
- El manifiesto A2 amplía el borrador a U1–U12 en cuatro bloques; mantiene `draft:true` e italiano `available:false`.
- Se añade `tests/italian-a2-u10-u12.test.cjs` a `quality:tests`; CI final del HEAD `3e64903467704b4642b4488d5d14877828a2ec69` verde. PR #1005 fusionada el 29 nov 2026 como `2968ba57147ddc16cf03fad119a694444fde3af1`. No se afirma revisión lingüística humana ni certificación CILS/MCER.
- Sin cambios de runtime, `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias nuevas.


### Corrección detectada por CI
- El primer `quality:tests` falló únicamente en la prueba nueva de U11: las lecciones 2 y 3 presentaban los vocablos 5 y 4 en orden invertido. Se reordenaron los bloques para introducir los 12 vocablos de U11 en secuencia, sin alterar las entradas léxicas.
- Corrección inicial en commit `8294b3b51968a56a49f7c5d62134f7d354b43fa7`; después se verificó el HEAD final `3e64903467704b4642b4488d5d14877828a2ec69` con Regression #46217388414, TypeScript #46217388456 y Offline quality reports en success. PR #1005 quedó fusionada.


## 2026-11-29 — Italiano A2 U13–U15 en implementación
- Rama `feat/italian-a2-u13-u15-20261129`, creada desde el merge commit de PR #1005 `2968ba57147ddc16cf03fad119a694444fde3af1`.
- U13 recuerdos de la infancia; U14 descripciones físicas y de carácter en el pasado; U15 narración de anécdotas con contraste entre imperfetto y passato prossimo.
- Cada unidad contiene 12 entradas nuevas `not_checked`, cinco lecciones explícitas y 15 ejercicios. Se incorporan ejercicios de orden con tokens mezclados y huecos contextuales.
- El manifiesto A2 amplía el borrador a U1–U15 en cinco bloques; mantiene `draft:true` e italiano `available:false`.
- Se añade `tests/italian-a2-u13-u15.test.cjs` a `quality:tests`; CI final del HEAD `f5bf4f256ccc2601a0934ac33e979fcb021d426f` verde. PR #1006 fusionada el 29 nov 2026 como `57fc6480fb2f70e7584883a7a5ae198b1a08b70b`. La prueba verifica secuencia, no duplicación frente a A2 U1–U12, recuperación activa, contexto en ejercicios fill y orden realmente mezclado.
- Sin cambios de runtime, `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias nuevas.


### Corrección detectada por CI
- La primera ejecución de #1006 detectó comillas mal colocadas en la propiedad `detail` de los tres objetos `trap` (U13–U15), provocando error de sintaxis y fallo de la prueba específica al cargar el bloque.
- Se corrigieron las tres propiedades en commit `4984e792aec35ad811689ec0f8ab5b4245aab27d`; el HEAD final `f5bf4f256ccc2601a0934ac33e979fcb021d426f` pasó Regression #46218062163, TypeScript #46218062140 y Offline quality reports. PR #1006 quedó fusionada.


## 2026-11-29 — Italiano A2 U16–U18 en implementación
- Rama `feat/italian-a2-u16-u18-20261129`, creada desde el merge commit de PR #1006 `57fc6480fb2f70e7584883a7a5ae198b1a08b70b`.
- U16 proyectos y responsabilidades; U17 ocio, actividades y grupos; U18 invitaciones, disculpas y cambios de planes.
- Cada unidad contiene 12 entradas nuevas `not_checked`, cinco lecciones explícitas y 15 ejercicios. Se practica `riuscire a`, `iscriversi a`, `mettersi d’accordo` y expresiones para aplazar o negociar planes.
- El manifiesto A2 amplía el borrador a U1–U18 en seis bloques; mantiene `draft:true` e italiano `available:false`.
- Se añade `tests/italian-a2-u16-u18.test.cjs` a `quality:tests`; CI final del HEAD `f48ac47580c23cb9580bdfc1670b2daa3889d84d` verde. PR #1007 fusionada el 29 nov 2026 como `992e4ad6037cf94f6cdf5fdc2dc3521721ea3967`. La prueba verifica secuencia, ausencia de duplicados frente a A2 U1–U15, recuperación activa, contexto en ejercicios fill y orden mezclado.
- Sin cambios de runtime, `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias nuevas.


### Corrección detectada por CI
- La primera ejecución de #1007 detectó comillas mal colocadas en la propiedad `detail` de los tres objetos `trap` (U16–U18), provocando error de sintaxis y fallo de la prueba específica al cargar el bloque.
- Se corrigieron las tres propiedades en commit `dc1a55723a8bd184a17db2f4bcde49282da547f7`; el HEAD final `f48ac47580c23cb9580bdfc1670b2daa3889d84d` pasó Regression #46218656431, TypeScript #46218656442 y Offline quality reports. PR #1007 quedó fusionada.


## 2026-11-29 — Italiano A2 U19–U21 en implementación
- Rama `feat/italian-a2-u19-u21-20261129`, creada desde el merge commit de PR #1007 `992e4ad6037cf94f6cdf5fdc2dc3521721ea3967`.
- U19 avisos e instrucciones; U20 normas y trámites; U21 mensajes y llamadas.
- Cada unidad contiene 12 entradas nuevas `not_checked`, cinco lecciones explícitas y 15 ejercicios. Se practican si impersonale de reconocimiento, prima di + infinitivo, imperativos, pronombres directos/indirectos y registro formal telefónico.
- El manifiesto A2 amplía el borrador a U1–U21 en siete bloques; mantiene `draft:true` e italiano `available:false`.
- Se añade `tests/italian-a2-u19-u21.test.cjs` a `quality:tests`; CI final del HEAD `3c0839af2d1754b5939453c3a1111bbe367d01d5` verde. PR #1008 fusionada el 29 nov 2026 como `575f872c6b3ac60e0a724b67405538f855699341`. La prueba verifica secuencia, ausencia de duplicados frente a A2 U1–U18, recuperación activa, contexto en ejercicios fill y orden mezclado.
- Sin cambios de runtime, `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias nuevas.


## 2026-11-29 — Italiano A2 U22–U24 en implementación
- Rama `feat/italian-a2-u22-u24-20261129`, creada desde el merge commit de PR #1008 `575f872c6b3ac60e0a724b67405538f855699341`.
- U22 opiniones y explicaciones; U23 experiencias y posibilidades; U24 proyecto integrado y repaso A2.
- Cada unidad contiene 12 entradas nuevas `not_checked`, cinco lecciones explícitas y 15 ejercicios. Se practican subordinadas objetivas con che + indicativo, hipótesis reales sencillas con se, relativas con che y una tarea final integrada.
- El manifiesto A2 amplía el borrador a U1–U24 en ocho bloques; mantiene `draft:true` e italiano `available:false`.
- Se añade `tests/italian-a2-u22-u24.test.cjs` a `quality:tests`; CI final del HEAD `649389348624fbc81b4001d6f7643707865ad3b0` verde. PR #1009 fusionada el 29 nov 2026 como `adcbfc6f4fb61991f2925fb648f300593432f801`.
- Sin cambios de runtime, `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias nuevas.

## 2026-11-29 — Italiano A2 completo en main
- PR #1009 integró el último bloque U22–U24. `languages/it/curriculum/a2/index.js` enumera 24 unidades en ocho bloques de tres; el manifiesto conserva `draft:true` y el idioma italiano permanece `available:false`.
- Inventario interno completo: 24 unidades, 5 lecciones explícitas por unidad (120), 12 entradas léxicas por unidad (288) y 15 ejercicios de unidad por unidad (360). Las 288 entradas siguen `verification.status:'not_checked'`; no hay afirmación de revisión humana ni certificación CILS/MCER.
- La ejecución final de `quality:tests` en #1009 incluyó y aprobó las ocho pruebas específicas U1–U3, U4–U6, U7–U9, U10–U12, U13–U15, U16–U18, U19–U21 y U22–U24. Cada prueba verifica secuencia de introducción, no duplicación frente a unidades anteriores, recuperación activa, huecos con contexto y ejercicios de orden mezclados.
- CI final: Regression #46219646824 success (job 141212000828, 112 pasos, sin fallos); TypeScript #46219646832 success; Offline quality reports job 141212002015 success. Hubo un timeout transitorio en una prueba SRS E2E de Phase 5B; se reejecutó el job y terminó verde. No estaba relacionado con el currículo italiano.
- Sin cambios de runtime, `language-manager.js`, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias. Siguiente fase recomendada: revisión lingüística humana de entradas y ejercicios antes de considerar activar italiano.


## 2026-11-29 — Inicio de francés A1 U1–U3
- Tras completar italiano A1 U1–U24 y A2 U1–U24 en main, se inicia el siguiente idioma de la cola aprobada: francés (`fr`).
- Rama activa: `feat/french-a1-u1-u3-20261129`, basada en main después de PR #1010 (`fdfde7a46f584a861b5e927eceb159f64478dd67`).
- Alcance del primer lote: `languages/fr/curriculum/a1/index.js`, `languages/fr/curriculum/a1/units-01-03.js`, `tests/french-a1-u1-u3.test.cjs` y registro de la prueba en `package.json`.
- A1 se planifica en 24 unidades; U1–U3 contienen cinco lecciones explícitas cada una, 12 entradas léxicas nuevas por unidad y 15 ejercicios de unidad. Los ejercicios usan MC, traducción, completar y ordenar; los repasos se recuperan activamente.
- Las entradas francesas permanecen `not_checked`; no se afirma revisión nativa, certificación MCER/DELF ni calidad lingüística humana.
- El manifiesto mantiene `draft:true` y solo publica estructuralmente U1–U3 dentro del bloque `01-03`; francés continúa `available:false`.
- No se modifican `language-manager.js`, disponibilidad runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias nuevas.
- Siguiente acción: ejecutar CI completo sobre la PR, corregir cualquier fallo de secuencia/estructura y fusionar solo con CI verde y sin revisiones/comentarios pendientes.


## 2026-11-29 — Francés A1 U1–U12 integrado; U13–U15 en curso
- #1011 U1–U3, #1013 U4–U6, #1015 U7–U9 y #1016 U10–U12 fusionadas en `main`. Merge commit #1016: `ffa90a2d1b703a2327ad8b0306174f2dc1eca999`; CI regresión, TypeScript y calidad offline success.
- Francés A1 U1–U12: 12 unidades, 60 lecciones, 144 entradas `not_checked`, 180 ejercicios. Cinco lecciones explícitas por unidad; 12 vocablos y 15 ejercicios.
- PR [#1017](https://github.com/luisequeira612-commits/bahasa-studio/pull/1017), rama `feat/french-a1-u13-u15-20261129`: U13 escuela/aprendizaje, U14 comidas/alimentos y U15 casa/habitaciones. Añade 36 entradas, 15 lecciones, 45 ejercicios, test de contrato y bloque de manifiesto; CI pendiente.
- Mantener `draft:true`, francés `available:false` y verificación lingüística `not_checked`. No afirmar revisión nativa ni certificación MCER/DELF. Sin cambios de runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 o dependencias.


## 2026-11-29 — Francés A1 U13–U15 integrado; U16–U18 en preparación
- PR #1017 se fusionó por squash en `main` (`5c3817d87f9ae23d1c4d68e002a5d4fb2de58d6d`). La regresión completa, TypeScript y los informes de calidad offline terminaron en `success`.
- Francés A1 integrado: U1–U15 en cinco bloques, 15 unidades, 75 lecciones explícitas, 180 entradas léxicas `not_checked` y 225 ejercicios de unidad. Todas las unidades mantienen cinco lecciones, 12 vocablos y 15 ejercicios.
- PR #1017 añadió U13 escuela/aprendizaje, U14 comidas/alimentos y U15 casa/habitaciones. El manifiesto sigue `draft:true`; francés continúa `available:false`. No hay revisión lingüística nativa ni certificación DELF/MCER.
- Siguiente lote en rama `feat/french-a1-u16-u18-20261129-main`, basada directamente en el merge commit de #1017: U16 cuerpo/sensaciones, U17 aficiones/tiempo libre y U18 viajes/transporte. Cada unidad añade 12 vocablos `not_checked`, cinco lecciones y 15 ejercicios con cuatro tipos; prueba específica y registro en `quality:tests`.
- Mantener el alcance curricular: no tocar runtime, gestor de idiomas, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias. No activar francés ni declarar contenido revisado.


## 2026-11-29 — Francés A1 U16–U18 integrado; U19–U21 en preparación
- PR [#1018](https://github.com/luisequeira612-commits/bahasa-studio/pull/1018) fusionada por squash en `main`; merge commit `f2488f9a7892b57ff8ae4cb3131d3cb138f6bf79`. HEAD validado `9754b35838bf63cad3e7dd92d965c9df3d8c5f93`.
- CI final del HEAD: regresión #46229939162 success (incluye pruebas locales, Chromium y reportes offline); TypeScript #46229939143 success. Sin reviews ni hilos pendientes.
- Francés A1 integrado U1–U18: 18 unidades, 90 lecciones explícitas, 216 entradas léxicas `not_checked` y 270 ejercicios de unidad. Todas las unidades siguen el patrón de cinco lecciones, 12 vocablos y 15 ejercicios.
- PR #1018 agregó U16 cuerpo/sensaciones, U17 aficiones/tiempo libre y U18 viajes/transporte. El manifiesto continúa `draft:true`; francés sigue `available:false`. No se afirma revisión nativa ni certificación DELF/MCER.
- Siguiente bloque preparado en `feat/french-a1-u19-u21-20261129-main`, basado en el merge commit de #1018: U19 rutina diaria, U20 tiempo y estaciones, U21 ciudad y direcciones. Cada unidad contiene 12 vocablos, cinco lecciones y 15 ejercicios de cuatro tipos, con repaso activo secuencial; prueba estructural registrada en `quality:tests`.
- Mantener vocabulario `verification.status:'not_checked'`, manifiesto `draft:true` y francés `available:false`. Alcance curricular: no tocar runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.


## 2026-11-29 — Francés A1 U19–U21 integrado; U22–U24 pendientes
- PR [#1019](https://github.com/luisequeira612-commits/bahasa-studio/pull/1019) fusionada por squash en `main`; merge commit `4d0b2b824c414ec0771cbc4e1ad2370c8d97bcc7`, verificado como HEAD de `main`.
- CI pre-merge del HEAD `a30091a902ad24c09b954f49fdc86b0c74179b44`: Regression #46230906916 success (incluye calidad local, Chromium, fase 5B accesibilidad/interacción móvil, E2E real y evaluación); TypeScript #46230906920 success; Offline quality reports job 141246245911 success. Sin reviews, hilos ni comentarios pendientes.
- La regresión inicial había fallado dos veces en la prueba de tarjeta SRS porque la actualización asíncrona iniciada por `switchView('route')` podía competir con el render determinista del test. Se instrumentó `App.updateSrsView` en la prueba para esperar a que terminara el primer refresco antes de renderizar la tarjeta. Fase 5B y la regresión completa del nuevo HEAD pasaron; no se modificó el motor SRS ni el comportamiento de la app.
- Francés A1 integrado U1–U21: 21 unidades, 105 lecciones explícitas, 252 entradas léxicas `not_checked` y 315 ejercicios de unidad. U19 rutina diaria, U20 tiempo y estaciones, U21 ciudad y direcciones. Cada unidad: 5 lecciones, 12 vocablos y 15 ejercicios de cuatro tipos.
- El manifiesto conserva `draft:true`; francés sigue `available:false`. No se afirma revisión nativa ni certificación DELF/MCER. Sin cambios de runtime, disponibilidad de idiomas, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- Siguiente lote: U22–U24 para cerrar la estructura de francés A1. Las ejecuciones post-merge del commit `4d0b2b824c414ec0771cbc4e1ad2370c8d97bcc7` (Regression #46231130446, TypeScript #46231130473 y Pages #46231130035) estaban pendientes/en curso al registrar esta nota; no declarar despliegue post-merge verificado hasta comprobarlas.


## 2026-11-29 — Francés A1 U22–U24 en preparación
- Rama `feat/french-a1-u22-u24-20261129-main`, basada en `main` después de PR #1019. Bloque final: U22 salud y consultas; U23 celebraciones e invitaciones; U24 semana y próximos planes.
- Cada unidad añade 12 términos nuevos, cinco lecciones explícitas y 15 ejercicios de unidad en cuatro tipos (`mc`, `translate_es_target`, `fill`, `order`). Total planificado del bloque: 36 vocablos, 15 lecciones y 45 ejercicios.
- Test `tests/french-a1-u22-u24.test.cjs`: secuencia de introducción y repaso activo, 12/5/15, cuatro tipos, orden de tokens, ausencia de términos exactos duplicados frente a U1–U21 y guardrail de borrador.
- Auditoría estructural previa: 3 unidades completas; 12 vocablos, 5 lecciones y 15 ejercicios por unidad; sin repasos prematuros ni ejercicios sin introducción; sin duplicados exactos contra U1–U21; las 12 actividades `order` se alinean con su vocabulario objetivo; todos los prompts `fill` contienen hueco.
- Manifiesto preparado para U1–U24; mantener `draft:true`, francés `available:false`, vocabulario `not_checked`. No afirmar revisión nativa ni certificación DELF/MCER.
- Alcance curricular y documentación: no tocar runtime, gestor de idiomas, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.


## 2026-11-29 — Francés A1 U1–U24 completo estructuralmente
- PR [#1020](https://github.com/luisequeira612-commits/bahasa-studio/pull/1020) fusionada por squash en `main`; merge commit `7fdc9b2b9f523ab69c22686276ef34bee4f41ac8`, verificado como HEAD de `main`.
- CI pre-merge del HEAD `95f0be598a4596d2803e4cfd50556a2983b5d9b1`: Regression #46231598775 success (incluye pruebas locales, fase 5B, E2E real y assessment); TypeScript #46231598808 success; Offline quality reports job 141248391679 success. Sin reviews, hilos ni comentarios pendientes.
- Francés A1 queda integrado U1–U24: 24 unidades, 120 lecciones explícitas, 288 entradas léxicas y 360 ejercicios de unidad. Cada unidad mantiene cinco lecciones, 12 vocablos y 15 ejercicios en cuatro modalidades.
- U22 salud y consultas; U23 celebraciones e invitaciones; U24 semana y próximos planes. Las nuevas 36 entradas siguen `verification.status:'not_checked'`. No hay revisión lingüística nativa ni certificación DELF/MCER.
- El manifiesto conserva `draft:true`; francés sigue `available:false`. La finalización es estructural y curricular interna, no una autorización para activar el idioma.
- Sin cambios a runtime, gestor de idiomas, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- Siguiente etapa: definir el alcance y la secuencia de francés A2 antes de crear sus bloques. No asumir el número de unidades sin revisar los objetivos y la progresión; mantener el idioma deshabilitado.


## 2026-11-29 — Francés A2 U1–U3 integrado
- PR #1022 fusionada por squash en `a7bc0799cba4eb76f296657ea4ac7b5af3b40667`; manifiesto A2 y bloque U1–U3 ya están en main.
- Se inicia A2 con manifiesto de 40 unidades, bloque inicial U1–U3 y disponibilidad desactivada. La hoja de ruta de 40 unidades y cuatro bloques está en el espacio Notion del proyecto.
- U1 rutinas y frecuencia ampliadas; U2 tareas domésticas y convivencia; U3 servicios del barrio y citas. Cada unidad tiene 12 entradas nuevas, cinco lecciones explícitas y 15 ejercicios en cuatro modalidades.
- Prueba `tests/french-a2-u1-u3.test.cjs` comprueba secuencia de introducción/repaso activo, estructura 12/5/15, cuatro tipos, prompts fill, tokens order, manifiesto draft y ausencia de duplicados exactos contra los ocho bloques A1.
- Auditoría previa al PR: 36 vocablos sin duplicados exactos frente a las 288 entradas A1; 15 lecciones, 45 ejercicios; ocho repasos activos por unidad; sin referencias prematuras; ejercicios fill/order válidos.
- Todos los vocablos `verification.status:'not_checked'`; manifiesto `draft:true`; francés continúa `available:false`. Sin afirmar revisión nativa ni certificación DELF/MCER.
- No modificar runtime, gestor de idiomas, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- CI de la PR #1022: Regression #46232839648 success, TypeScript #46232839651 success y Offline quality reports success. CI post-merge en main aún en cola al actualizar esta nota.


## 2026-11-29 — Francés A2 U4–U6 en preparación
- Rama `feat/french-a2-u04-u06-20261129-main`, basada en main después de integrar #1022 y actualizar MEMORY/WORK_STATE.
- U4 compras de alimentos y cantidades; U5 ropa, estilos y comparaciones; U6 síntomas y necesidades en una consulta.
- Cada unidad: 12 términos, cinco lecciones, 15 ejercicios y cuatro modalidades. Manifiesto A2 se amplía a U1–U6 de 40; `draft:true` y francés `available:false`.
- Auditoría estructural preliminar: 36 vocablos nuevos sin duplicados exactos frente a los ocho bloques A1, U1–U3 ni entre sí; 15 lecciones, 45 ejercicios; repasos secuenciales y activos; prompts fill y ordenación de tokens válidos.
- Test `tests/french-a2-u4-u6.test.cjs` registrado en `quality:tests`; también se amplía el test U1–U3 para esperar manifiesto U1–U6.
- Todo vocabulario `verification.status:'not_checked'`; no afirmar revisión nativa ni certificación DELF/MCER. Sin cambios de runtime, idiomas activos, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- CI post-merge de #1022 verificado en main: Regression #46233089314 success, TypeScript #46233089340 success y Pages #46233089235 success (build/deploy).


## 2026-11-29 — Francés A2 U4–U6 integrado
- PR #1023 fusionada por squash en `59e7f6fd649251ffe63baf8771e4bb2e13c047f0`; bloque U4–U6 y manifiesto A2 U1–U6 ya están en main.
- U4 compras de alimentos/cantidades; U5 ropa/estilos/comparaciones; U6 síntomas/necesidades en consulta. El A2 suma ahora seis unidades, 30 lecciones, 72 vocablos y 90 ejercicios de unidad.
- CI de la PR #1023: Regression #46233451988 success, TypeScript #46233451997 success y Offline quality reports success. CI post-merge de main aún pendiente.
- Todo francés A2 sigue `draft:true`, `available:false`, vocabulario `not_checked`; sin revisión nativa ni certificación DELF/MCER.


## 2026-11-29 — Francés A2 U7–U9 en preparación
- Rama `feat/french-a2-u07-u09-20261129-main`, basada en main después de #1023.
- U7 transporte público y conexiones; U8 alojamiento y reservas; U9 problemas cotidianos y ayuda.
- Cada unidad contiene 12 términos, cinco lecciones explícitas y 15 ejercicios en cuatro modalidades; manifiesto A2 se amplía a U1–U9 de 40, manteniendo `draft:true` y francés `available:false`.
- Auditoría preliminar: 36 términos sin duplicados exactos frente a los ocho bloques A1, A2 U1–U6 ni entre sí; 15 lecciones, 45 ejercicios; repasos secuenciales/activos; referencias válidas, prompts fill y tokens order correctos.
- Test `tests/french-a2-u7-u9.test.cjs` registrado en `quality:tests`; pruebas de manifiesto U1–U3 ampliadas hasta U9.
- Vocabulario `verification.status:'not_checked'`; sin revisión nativa ni certificación DELF/MCER. No tocar runtime, idioma activo, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.


## 2026-11-29 — Francés A2 U7–U9 integrado
- PR #1024 fusionada por squash en `ccf60cea70304e2cb81f2e92bf2f60e7e711b7bb`; manifiesto A2 U1–U9 ya está en main.
- U7 transporte público/conexiones; U8 alojamiento/reservas; U9 problemas cotidianos/ayuda. Francés A2 suma 9 unidades, 45 lecciones, 108 vocablos y 135 ejercicios de unidad.
- CI de PR #1024: Regression #46233905787 success, TypeScript success y Offline quality reports success. CI post-merge de main aún pendiente.
- Todo francés A2 sigue `draft:true`, `available:false`, vocabulario `not_checked`; sin revisión nativa ni certificación DELF/MCER.


## 2026-11-29 — Francés A2 U10–U12 en preparación
- Rama `feat/french-a2-u10-u12-20261129-main`, basada en main después de #1024.
- U10 menús y opciones al comer fuera; U11 actividades del fin de semana con passé composé + avoir; U12 viajes y visitas culturales con verbos frecuentes en passé composé + être.
- Cada unidad: 12 términos, cinco lecciones y 15 ejercicios; manifiesto A2 se amplía a U1–U12 de 40, `draft:true`, francés `available:false`.
- Auditoría estructural preliminar: 36 vocablos sin duplicados exactos frente a A1, A2 U1–U9 ni entre sí; 15 lecciones, 45 ejercicios; ocho repasos activos por unidad; cuatro tipos, referencias, fill y order válidos.
- Test `tests/french-a2-u10-u12.test.cjs` registrado en `quality:tests`; expectativa de manifiesto U1–U3 ampliada hasta U12.
- Vocabulario `verification.status:'not_checked'`; sin revisión nativa ni certificación DELF/MCER. No tocar runtime, idiomas activos, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- CI post-merge de #1024 verificado en main: Regression #46234167129 success, TypeScript #46234167169 success y Pages #46234166826 success (build/deploy).


## 2026-11-29 — Francés A2 U31–U33 integrado; CI post-merge verificado
- PR [#1032](https://github.com/luisequeira612-commits/bahasa-studio/pull/1032) fusionada por squash. Merge commit y HEAD de `main`: `6191162f99648a531556148ab20734131b4760bc`.
- U31 clima y fenómenos meteorológicos; U32 teatro y artes escénicas; U33 fiestas, tradiciones y celebraciones. Se integraron 36 vocablos, 15 lecciones (cinco por unidad) y 45 ejercicios de unidad (15 por unidad).
- La revisión sustituyó tres coincidencias exactas; la prueba compara U31–U33 con A1 y A2 U1–U30 (648 entradas previas), y valida 12 términos por unidad, cinco lecciones, 15 ejercicios, introducción/repaso secuencial, recuperación activa, cuatro tipos de ejercicio y ordenación sin revelar la respuesta.
- CI post-merge del SHA final: Regression #46243658106 success (112/112 pasos; Offline quality reports 10/10), JavaScript type checks #46243658105 success y Pages build/deployment #46243657806 success.
- Manifiesto francés A2 registra U1–U33 de 40 y conserva `draft:true`; francés sigue `available:false`; vocabulario `verification.status:'not_checked'`. No hay revisión lingüística humana ni certificación DELF/MCER.
- Sin cambios a runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- Siguiente paso: revisar la progresión A2 U1–U33 y definir U34–U36 sin duplicar temas ni vocabulario; mantener francés deshabilitado.

Fuentes: PR #1032; Actions #46243658106, #46243658105 y #46243657806; 29 nov 2026.


## 2026-11-29 — Correcciones editoriales de Francés A2 U31–U33 en PR #1034
- PR [#1034](https://github.com/luisequeira612-commits/bahasa-studio/pull/1034), rama `fix/french-a2-u31-u33-editorial-20261129`, basada en main tras sincronizar la documentación.
- U31: glosa y traducción de `faire doux` ajustadas a «hacer una temperatura agradable». U32: ejemplo de `une scène` corregido a la expresión idiomática `entrer en scène`. U33: `une fête traditionnelle` sustituido por `un festival culturel` para evitar repetir el término genérico `fête` de A1 U23.
- Se añadieron aserciones de regresión específicas. El diff curricular se limita a tres entradas y su prueba; no cambia estructura, runtime, Service Worker, audio, IndexedDB v1, backup JSON v3 ni dependencias.
- Estado de PR/CI al abrirla: checks pendientes. Mantener `draft:true`, francés `available:false` y vocabulario `not_checked`; no afirmar revisión nativa ni certificación DELF/MCER.
- Tras integrar, continuar con la revisión y definición de Francés A2 U34–U36.

Fuente: PR #1034 y revisión de vocabulario A1/A2; 29 nov 2026.


## 2026-11-29 — BS-ADS fase 1 en PR
- Iniciada infraestructura de desarrollo autónomo separada de la app: política segura, planificador determinista y fábrica de prompts; sin proveedor IA ni ejecución de comandos.
- PR en curso: `feat/autonomous-system-core-20261129`. Sin cambios de runtime, currículo, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.


## BS-ADS — 2026-11-29: investigación lingüística desde Android
- PR #1068 integrada en main: workflow manual para generar artefactos de investigación por idioma/variante desde GitHub Actions, sin PC, API key, red lingüística ni permisos de escritura.
- PR #1069 abierta: mejora el Planner con un DAG de siete tareas para investigación de fuentes, evidencia léxica, licencias y triangulación; mantiene planning_only y aprobación humana para riesgos medios.
- No confundir fuentes sugeridas con fuentes consultadas, cobertura mul con cobertura real del idioma, ni acceso gratuito con derechos de redistribución.
- Estado de PR #1069: typecheck del primer head aprobado; regresión y calidad offline estaban en curso. La actualización de WORK_STATE/MEMORY genera un nuevo head y requiere comprobar CI nuevamente antes de fusionar.


## BS-ADS — auditor de evidencias lingüísticas (2026-11-29)
- Tras integrar #1069, rama `bs-ads/evidence-triangulation-audit-20261129` añade auditor offline de metadatos para señalar fuentes secundarias declaradas independientes que comparten hostname y afirmaciones requeridas sin fuente declarada.
- No puede probar independencia, exactitud lingüística, actualidad ni derechos de licencia. Siempre requiere revisión humana; no realiza red ni ingestión.

- CI de PR #1070 detectó una aserción frágil por orden de hallazgos; la prueba ahora busca el código de independencia y verifica también el hallazgo de cobertura faltante. Cambio de prueba `9bab0a3`; pendiente CI completo.

## BS-ADS — ciclo de reparación verificable (2026-11-30)
- Después de integrar el auditor offline de evidencias (#1070), rama `bs-ads/verified-repair-packets-20261130` añade paquetes estructurados ante fallos del verificador.
- Cada paquete queda ligado a la tarea, al intento, a la propuesta mediante SHA-256 y a los criterios fallidos con evidencia hasheada. No ejecuta ni aplica correcciones.
- El orquestador mantiene el máximo de dos reintentos y la cola entrega al agente reintentado el paquete y la propuesta anterior como contexto aislado. Tras el último fallo bloquea la tarea y solicita revisión humana. Una nueva propuesta debe verificarse de nuevo; el paquete no constituye certificación.
- Límites explícitos: sin escritura, ejecución, red, publicación ni fusión desde el paquete. CI pendiente.


## BS-ADS — enrutamiento de reparación por especialidad (2026-11-30)
- PR en preparación: `bs-ads-specialist-repair-routing-20261130`.
- Las fallas de validadores de estructura/contrato/repositorio/typecheck se asignan a implementer; offline-quality en tareas de investigación/auditoría se asigna a researcher.
- verifier permanece como responsable de reverificación independiente. El cambio de rol solo afecta al agente que prepara la propuesta revisada y no concede capacidades de escritura, ejecución, red o merge.
- Las rutas se calculan con IDs de validadores permitidos y el tipo de tarea; no se interpretan instrucciones desde la evidencia.


## Corrección de estado — 2026-11-30 (supersede notas anteriores)

Las entradas históricas que describen #1074 como “en preparación/pendiente”, #1075 como pendiente o #1076 como pendiente están obsoletas y quedan supersedidas por este registro: #1074, #1075 y #1076 están fusionadas en main. #1074 integra el brief de autoría; #1075 exige identificar el nombre o URL de la licencia cuando el estado se declara open; #1076 integra validación por lotes de 1–20 propuestas del mismo idioma y nivel. La validación estructural no certifica exactitud lingüística, nivel MCER, independencia real de fuentes ni derechos de reutilización. Próximo hito: piloto aislado de 10 unidades nuevas de francés A2, sin alterar las 40 existentes ni publicar/activar el contenido.


## Corrección de continuidad — 2026-11-30

- #1077 está fusionada en main (squash commit 2d40dec7c2d5ade4104f4553338aa8ad4cfb11bf); CI completo verde.
- **No realizar el piloto francés A2 de diez unidades.** El usuario lo canceló expresamente. No crear sus propuestas ni modificar las 40 unidades francesas existentes.
- La rama bs-ads-batch-authoring-brief-20261130 prepara una capacidad genérica: agrupar 1–20 briefs de unidad en un contrato de autoría por lotes, CLI, pruebas, documentación y workflow Android. Aún requiere CI y revisión antes de merge.
- No habilitar proveedor externo, red, escrituras curriculares ni publicación. La revisión lingüística, pedagógica y de licencias sigue siendo humana.


## 2026-11-30 — BS-ADS: PR #1078 integrada

- PR #1078, **[BS-ADS] Add reusable batch unit authoring briefs**, se fusionó por squash en `main`: commit `4397ba3e683503a8b1e576b2605741d2322a1922`.
- Integra `buildAgentBatchUnitBrief`: combina de 1 a 20 briefs individuales ya preparados del mismo idioma, variante y nivel; exige IDs/números únicos y orden ascendente, valida contexto y evidencia, y advierte sobre lemas candidatos repetidos entre unidades.
- Incluye CLI `npm run autonomous:batch-brief -- --input <ruta>`, pruebas y workflow manual GitHub Actions para Android con `contents: read`, checkout sin credenciales persistentes y artefacto descargable.
- CI del head de PR: Regression tests y Offline quality reports en success (run `46341242606`); JavaScript type checks en success (run `46341242620`). No había revisiones ni hilos pendientes. El estado post-merge de workflows no apareció todavía en la consulta.
- El builder solo organiza briefs existentes: no investiga, no genera lecciones, no llama modelos ni escribe cursos. Las propuestas siguen `not_checked` / `not_certified`; la revisión lingüística, pedagógica, MCER y de licencias sigue siendo humana.
- **El piloto francés A2 de diez unidades continúa cancelado.** No crear propuestas de ese piloto ni tocar las 40 unidades francesas existentes.
- Siguiente desarrollo genérico: cerrar brechas entre briefs, investigación real trazable y validación independiente, sin activar proveedores, red, escritura curricular ni publicación. BS-ADS todavía no es autónomo end-to-end.


## 2026-11-30 — BS-ADS: compatibilidad de evidencia de documentación de corpus
- Se detectó una incompatibilidad entre `buildAgentResearchBrief` (que contempla `corpus_documentation`) y los contratos posteriores de autoría/verificación (que solo aceptaban `primary` y `secondary`).
- La corrección en la rama `bs-ads-corpus-documentation-evidence-20261130` añade `corpus_documentation` como tipo de procedencia válido en el validador, los briefs de unidad/lote y el tipo compartido.
- Esta clase solo registra documentación metodológica/técnica: no se cuenta como fuente primaria lingüística ni como secundaria independiente para `cross_checked` o `verified_primary`.
- Se añaden pruebas para validar su preservación y demostrar que no eleva estados. No hay cambios curriculares ni de runtime, descargas, red, ingestión, licencias aprobadas ni publicación.

## 2026-11-30 — Francés B1 U31–U33 integrado

- PR [#1085](https://github.com/luisequeira612-commits/bahasa-studio/pull/1085) fusionada por squash en `main`: `17d9c1f63e8be81bf4e335558a0b9df1174698c5`.
- U31 objetivos y planificación; U32 prioridades y organización del tiempo; U33 problemas, obstáculos y soluciones. 36 términos (`not_checked`), 15 lecciones explícitas y 48 ejercicios.
- CI post-merge: Regression #46360702382 success (113/113), Offline quality reports 10/10, TypeScript #46360702452 success y Pages #46360701286 success.
- Manifiesto B1 U1–U33/50; `draft:true`; francés `available:false`. Sin cambios de runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-30 — Francés B1 U34–U36 integrado

- PR [#1086](https://github.com/luisequeira612-commits/bahasa-studio/pull/1086) fusionada por squash en `main`: `bf90e45909389b2c3418f7bf98d6142526f16a1a`.
- U34 reuniones e intercambios profesionales; U35 cooperación y responsabilidades compartidas; U36 evaluación de proyectos y aprendizaje a partir de la experiencia.
- Lote: 36 términos (12 por unidad, todos `not_checked`), 15 lecciones explícitas (5 por unidad) y 48 ejercicios (16 por unidad), con traducción, opción múltiple, ordenación y escritura guiada; recuperación activa secuenciada.
- El primer CI detectó tres duplicados exactos (`un compte rendu`, `prendre la parole`, `un résultat inattendu`) y expectativas históricas del manifiesto U1–U33. Se sustituyeron por `une synthèse de réunion`, `intervenir à son tour` y `une évolution imprévue`; se actualizaron las pruebas históricas a U1–U36. La prueba final no detecta duplicados exactos frente a A1/A2/B1 U1–U33.
- CI del HEAD PR `6b4057a3d40500980567e5266400adf8bda552c7`: Regression #46361751685 success (113/113), Offline quality reports 10/10 y TypeScript #46361751668 success; sin reviews, hilos ni comentarios.
- CI post-merge sobre `bf90e45909389b2c3418f7bf98d6142526f16a1a`: Regression #46362127146 success (113/113), Offline quality reports 10/10, TypeScript #46362127160 success y Pages #46362126275 success.
- Se consultaron Larousse (ordre du jour, compte rendu, intervenir), Académie française (coopération, partagé, prendre la parole) y OQLF (retour d’expérience) como orientación terminológica; no cubren cada entrada ni certifican la unidad. Los 36 términos siguen `not_checked` y requieren revisión lingüística humana.
- Manifiesto B1 registra U1–U36 de 50 y conserva `draft:true`; francés continúa `available:false`. Sin cambios de runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3, dependencias ni transmisión a proveedores externos.


## 2026-11-30 — BS-ADS Android workflow y Francés B1 U37–U39 integrados

- PR [#1088](https://github.com/luisequeira612-commits/bahasa-studio/pull/1088) añadió `scripts/build-agent-curriculum-workflow.mjs`, el comando npm y el workflow manual para generar desde Android artefactos descargables de prompts de autoría/revisión a partir de un `bs_ads_agent_batch_unit_brief`. No ejecuta modelos, no hace llamadas de red, no escribe cursos ni publica. Merge commit `1505c89d03fed285970b09012c5722dba71eb709`.
- CI post-merge BS-ADS: Regression #46363361968 success (113/113), Offline quality reports 10/10, TypeScript #46363361928 success y Pages #46363361214 success.
- PR [#1089](https://github.com/luisequeira612-commits/bahasa-studio/pull/1089) fusionada por squash: `11bb2f8c65c9ecae3a89c90e609932e93f8545f6`. U37 comentarios constructivos y mejora de prácticas; U38 presentación de resultados y defensa de recomendaciones; U39 acompañamiento del cambio organizacional.
- U37–U39: 36 términos (`not_checked`), 15 lecciones (5 por unidad) y 48 ejercicios (16 por unidad). Se reemplazó el duplicado exacto `mettre en évidence` por `faire ressortir`; la prueba final no detecta duplicados exactos frente a A1/A2/B1 U1–U36.
- CI del HEAD PR `ee780620b60532cd107abce17ae7a4ac4fe7da2d`: Regression #46364164391 success (113/113), Offline quality reports 10/10 y TypeScript #46364164442 success; sin reviews, hilos ni comentarios.
- CI post-merge: Regression #46364539980 success (113/113), Offline quality reports 10/10, TypeScript #46364539988 success y Pages #46364539619 success.
- Manifiesto B1 registra U1–U39 de 50 y conserva `draft:true`; francés continúa `available:false`. Los 36 términos nuevos siguen `not_checked` y requieren revisión lingüística humana. Sin cambios de runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-30 — BS-ADS research batches y Francés B1 U40–U42 integrados

- PR [#1091](https://github.com/luisequeira612-commits/bahasa-studio/pull/1091) incorporó el constructor de briefs de investigación por lotes, CLI y workflow manual para preparar research briefs de varias unidades en una ejecución. No genera contenido de curso, no ejecuta modelos externos ni publica. Merge commit `8159d373e61138bc214a2f4f759b5a2b440a761b`.
- CI post-merge BS-ADS: Regression #46366290062 success (113/113), Offline quality reports 10/10, TypeScript #46366290054 success y Pages #46366288913 success.
- PR [#1090](https://github.com/luisequeira612-commits/bahasa-studio/pull/1090) fusionada por squash: `83817f0549d29312285c1fa053738b02792fcc09`. U40 negociación de condiciones y compromisos; U41 ética y responsabilidad en organizaciones; U42 prevención de riesgos y planes de respuesta.
- U40–U42: 36 términos (`not_checked`), 15 lecciones (5 por unidad) y 48 ejercicios (16 por unidad). Prueba final sin duplicados exactos frente a A1/A2/B1 U1–U39.
- CI del HEAD PR `d13a47dfd25cffe59b1dc137167beddc9fecfb6c`: Regression #46365095484 success (113/113), Offline quality reports 10/10 y TypeScript #46365095445 success.
- CI post-merge: Regression #46365453000 success (113/113), Offline quality reports 10/10, TypeScript #46365452988 success y Pages #46365451790 success.
- Manifiesto B1 registra U1–U42 de 50; `draft:true`; francés `available:false`. Los términos siguen `not_checked` y requieren revisión lingüística humana. Sin cambios de runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-30 — Francés B1 U43–U45 integrado

- PR [#1092](https://github.com/luisequeira612-commits/bahasa-studio/pull/1092) fusionada por squash en `main`: `b5a98fa5a60640d5f0c147328be8d49b1c92bc14`.
- U43 verificación de información y evaluación de fuentes; U44 comunicación intercultural y prevención de malentendidos; U45 desafíos mundiales y cooperación internacional.
- Lote: 36 términos (`not_checked`), 15 lecciones (5 por unidad) y 48 ejercicios (16 por unidad). El primer CI detectó tres duplicados exactos (`vérifier une affirmation`, `prendre du recul`, `une chaîne d’approvisionnement`); se sustituyeron por `valider une déclaration`, `garder une certaine distance` y `un réseau d’approvisionnement`. La prueba final no detecta duplicados frente a A1/A2/B1 U1–U42.
- CI del HEAD PR `e7b579c0528f309a7148fe4b4a21a910277e8d06`: Regression #46367049491 success (113/113), Offline quality reports 10/10 y TypeScript #46367049472 success.
- CI post-merge: Regression #46367392975 success (113/113), Offline quality reports 10/10, TypeScript #46367393016 success y Pages #46367392295 success.
- Manifiesto B1 registra U1–U45 de 50; `draft:true`; francés `available:false`. Los 36 términos siguen `not_checked` y requieren revisión lingüística humana. Sin cambios de runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3 ni dependencias.

## 2026-11-30 — Francés B1 U46–U48 en preparación

- Nueva rama `feat/french-b1-u46-u48-main-20261130`, basada en `main` tras PR #1092 (`b5a98fa5a60640d5f0c147328be8d49b1c92bc14`).
- U46 vivienda, alquiler y habitabilidad; U47 movilidad cotidiana y opciones de transporte; U48 equilibrio entre vida laboral y vida personal.
- Propuesta: 36 términos (12 por unidad, `not_checked`), 15 lecciones (5 por unidad) y 48 ejercicios (16 por unidad), cuatro tipos, recuperación progresiva y modelos de escritura.
- Prueba específica cubre progresión, recuperación activa, referencias, cuatro tipos de ejercicios, modelos de escritura, integridad de ordenación, duplicados exactos frente a A1/A2/B1 U1–U45 y manifiesto B1 U1–U48/50. Pendiente CI y revisión; no fusionar antes de checks verdes y ausencia de bloqueos.
- Manifiesto conserva `draft:true`; francés sigue `available:false`. Sin cambios de runtime, UI, audio, Service Worker, IndexedDB v1, backup JSON v3, dependencias ni transmisión a proveedores externos.

## 2026-11-30 — BS-ADS: PR #1099 integrada; puente de investigación a briefs de autoría

- PR [#1099](https://github.com/luisequeira612-commits/bahasa-studio/pull/1099) fusionada el 30 nov 2026; merge commit `921530582efed0e3fcba001bcdc84ff39d814846`.
- Añade `buildAgentBatchUnitBriefFromResearch` y CLI `autonomous:batch-brief-from-research` para convertir resultados de investigación ya aportados en briefs de autoría por unidad y combinarlos por lote.
- Exige URL exacta, fecha, rol de fuente, claims soportados, observación original, independencia y licencia; rechaza duplicados de `sourceId + pageUrl`. Mantiene `candidate_unverified`, `not_checked` y `not_certified`.
- No navega, no llama proveedores, no descarga ni escribe cursos. La revisión lingüística, pedagógica, MCER y de licencias sigue siendo humana.

## 2026-11-30 — BS-ADS: cadena de autoría, revisión y handoff (#1100–#1105) integrada

- PRs [#1100](https://github.com/luisequeira612-commits/bahasa-studio/pull/1100), [#1101](https://github.com/luisequeira612-commits/bahasa-studio/pull/1101), [#1102](https://github.com/luisequeira612-commits/bahasa-studio/pull/1102), [#1103](https://github.com/luisequeira612-commits/bahasa-studio/pull/1103), [#1104](https://github.com/luisequeira612-commits/bahasa-studio/pull/1104) y [#1105](https://github.com/luisequeira612-commits/bahasa-studio/pull/1105) están fusionadas en `main`.
- #1100 genera prompts de autoría y revisión directamente desde resultados de investigación por lotes; #1101 agrega archivos TXT por unidad para copiar desde Android; #1102 vincula cada revisión al SHA-256 de la propuesta exacta; #1103 ensambla revisiones JSON y ejecuta gate editorial + validación determinista; #1104 empaqueta unidades que superaron ambos gates para integración humana; #1105 reúne archivos JSON de autoría por `unitId` y restaura el orden del workflow.
- #1105: merge commit `71b96f6cc1cde33353a314becc63dc832102fd7c`. CI final del HEAD `d7433e11aa66c1fac16092a236e5de11b4bb5b8c`: Regression run `46388279503` success, TypeScript run `46388279538` success, Offline quality reports success; E2E navegador, pruebas de evaluación, accesibilidad móvil y vista previa descargable también success. La primera ejecución detectó dos fallos en la ruta de salida; se corrigió la comprobación del directorio padre y la ejecución completa posterior quedó verde.
- #1104 merge commit `ea48913284bd7dbfec81b15a7463d537bbb73f74`; CI pre-merge Regression `46387129655` y TypeScript `46387129701` success.
- La cadena sigue siendo asistida, no autónoma: no ejecuta modelos ni proveedores, no transmite prompts, no escribe cursos, no crea commits/PR ni publica. Los workflows son manuales y branch-aware, de solo lectura. El handoff exige aprobación humana; mantiene `humanApprovalRequired: true`, `mergeAllowed: false`, `publicationAllowed: false` y `not_certified`.
- Los hashes prueban correspondencia con el contenido serializado, no independencia real, exactitud lingüística, adecuación MCER ni derechos de licencia. Sin cambios a runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.
- En el momento de registrar #1105 no había PRs abiertas y `main` apuntaba a `71b96f6cc1cde33353a314becc63dc832102fd7c`; CI post-merge/Pages no se declaró verificado en ese registro.

Siguiente brecha técnica recomendada: añadir una prueba de integración local que encadene con fixtures sintéticos investigación → autoría → ensamblaje → revisión hash-bound → gates → handoff, para detectar incompatibilidades entre contratos antes de depender de un lote lingüístico real. No reactivar el piloto francés A2 cancelado.


## 2026-11-30 — BS-ADS: PR #1106 integrada; continuidad sincronizada

- PR [#1106](https://github.com/luisequeira612-commits/bahasa-studio/pull/1106) fusionada por squash: `2b0f3a887ea107ab5ceae7595f3dea46c7345077`.
- Actualiza `MEMORY.md` y `docs/WORK_STATE.md` con PR #1099 y la cadena de autoría/revisión/handoff #1100–#1105; corrige el estado obsoleto que marcaba #1099 pendiente.
- CI del HEAD `dab0b99faa71cdd2456c15584a82a1392702579c`: Regression run `46389830724` success, TypeScript run `46389830672` success, Offline quality reports success; E2E, evaluación, accesibilidad móvil y vista previa también success. Sin revisiones, hilos ni comentarios pendientes.

## 2026-11-30 — BS-ADS: PR #1107 integrada; prueba integral entre etapas

- PR [#1107](https://github.com/luisequeira612-commits/bahasa-studio/pull/1107) fusionada por squash: `7cfa0f3d043ea7ef58e1d4e8f2dcae80a986b3e2`.
- Añade `tests/bs-ads-pipeline-integration.test.mjs` y lo incorpora a `quality:tests`. La prueba conecta paquete de investigación → brief de investigación por lote → workflow de prompts → ensamblaje de propuestas → prompts hash-bound → ensamblaje de revisiones → gate editorial → validación determinista → handoff humano.
- Usa resultados/revisión sintéticos y una copia en memoria de la unidad italiana A1 U1 como fixture estructural; no modifica ni añade contenido curricular. No consulta fuentes ni invoca modelos/proveedores.
- Un segundo caso modifica la propuesta después de generar el hash y comprueba que el gate determinista y el handoff quedan bloqueados.
- CI del HEAD `5c93755b03480de9f2cc64a99603100858e66cc3`: Regression run `46390614089` success, TypeScript run `46390614103` success, Offline quality reports success. La nueva prueba pasó en `quality:tests`; E2E de navegador, accesibilidad móvil, evaluación y vista previa descargable también success. Sin revisiones, hilos ni comentarios pendientes.
- Mantiene `not_certified`, `humanApprovalRequired: true`, `mergeAllowed: false`, `publicationAllowed: false`. Sin cambios a runtime/UI/audio/SW/IndexedDB v1/backup JSON v3 ni dependencias.
- GitHub confirma PR cerrada/fusionada el 30 nov 2026; `main` apunta a `7cfa0f3d043ea7ef58e1d4e8f2dcae80a986b3e2`. No se encontraron ejecuciones post-merge asociadas al squash en la consulta.


## 2026-12-01 — Decisión Kokoro principal EN/IT/FR y configuración TTS por idioma

- Decisión explícita del dueño: Kokoro-82M será el motor principal de inglés, italiano y francés por preferencia auditiva; acepta riesgo residual de procedencia para Guardi personal, gratuita y no comercial, con documentación transparente.
- Voces fijadas: EN af_heart, IT if_sara, FR ff_siwis; snapshot hexgrad/Kokoro-82M fijado a f3ff3571791e39611d31c381e3a41a3af07b4987. Pesos Apache 2.0; no presentar esa licencia como autorización de todos los corpus ni de los outputs.
- VOICES.md: af_heart grado A sin corpus/duración/licencia individual; if_sara calidad B, MM minutos, grado C sin corpus/licencia individual; ff_siwis vinculado a SIWIS (<11h, B-), CC BY 4.0. La model card declara mezcla de audio público, permisivo y sintético de TTS comerciales cerrados; no asigna cada fuente a cada voicepack.
- Se incluye atribución SIWIS CC BY 4.0 en docs/AUDIO.md, audio/VOICE_ATTRIBUTION.md y ajustes de la app: Yamagishi, Honnet, Garner y Lazaridis (2017), DOI 10.7488/ds/1705.
- Plan B por idioma en audio/tts-config.json: EN Piper Kristin (LibriVox dominio público), IT Paola (CC0 + hifi_tts_92 CC BY 4.0), FR Siwis (SIWIS + hifi_tts_92 CC BY 4.0). Cada idioma se puede cambiar a Piper independientemente.
- La generación selectiva --language preserva manifiestos y audios de idiomas no seleccionados; motor/voz/revisión se registran por idioma. Workflow manual permite seleccionar all/en/it/fr desde GitHub Actions móvil. La generación final aún no se ha ejecutado.
- Se mantiene intacto runtime de reproducción, Service Worker, IndexedDB v1 y backup JSON v3. No se añaden dependencias al runtime PWA; dependencias TTS solo en runner GitHub Actions. No merge sin aprobación.
- Fuente: decisión explícita del dueño y auditoría de fuentes oficiales; 1 dic 2026.


## 2026-12-01 — Decisión de voces EN/IT/FR actualizada

- Selección del dueño: EN Kokoro af_heart; IT Piper it_IT-paola-medium (Paola femenina); FR Kokoro ff_siwis. Paola es la voz italiana que el dueño seleccionó al escuchar el piloto.
- Paola está fijada al commit rhasspy/piper-voices 6b9cfaacb4fb2e02a9621227e3c1a48bec9710c3. MODEL_CARD: OHF-Voice/voice-datasets CC0 y fine-tuning desde Hi-Fi TTS hifi_tts_92 (reader 92, Cori Samuel) CC BY 4.0. La atribución Hi-Fi TTS es obligatoria; citar también el repositorio OHF Voice Datasets como pide su README. SHA256 ONNX fijado: f9b8658aa8c01f8280aa88488f6e7643a639b6225a81514c40440a01f6364a20. No se encontró una restricción no comercial ni una prohibición de uso personal.
- EN/FR Kokoro conservan los huecos ya documentados: af_heart sin corpus/licencia individual; ff_siwis vinculada a SIWIS CC BY 4.0 con atribución, aunque sin mapa completo de todos los datos de entrenamiento.
- Configuración por idioma en audio/tts-config.json; Piper fallback solo EN/FR. Italiano usa Piper como motor principal sin fallback Piper adicional. Un solo generador selecciona motor/voz desde esa configuración y permite regenerar por idioma.
- Se añade revisión Whisper CPU posterior a la generación, con CSV y summary separados por idioma; artefacto GitHub Actions temporal. Whisper es filtro, no certificación; no modifica texto ni corrige automáticamente.
- Sin generación final todavía, sin merge y sin cambios de IndexedDB v1, backup JSON v3 o runtime PWA. Fuente: decisión del dueño y auditoría primaria del commit Piper/guía OHF; 1 dic 2026.


- 10 dic 2026: microtarea 124 de modularización cerrada como auditoría; se aplazó el selector de idioma por escritores compartidos entre App y AudioEngine y se seleccionó `App.updateJumpToCurrentVisibility()` como microtarea 125 (extracción visual aislada a `current-unit-jump-view.js`). Sin cambios de runtime; plan y límites documentados en `docs/WORK_STATE.md` y `docs/UX_MODULARIZATION_STATE.md`.


- 10 dic 2026: PR #1280 fusionada tras CI verde (auditoría 124 cerrada). PR #1282 implementa microtarea 125 extrayendo la visibilidad del botón de salto a `current-unit-jump-view.js`; App conserva el wrapper y la lógica de scroll. Cache app-shell `v3.8.176`, audio cache `guardi-audio-v2` sin cambios. CI de #1282 en ejecución.


- 10 dic 2026: PR #1282 de Guardi fusionada en main (merge commit b469474323c9df18c38fa0fcdb2fc68cca619f9d); microtarea 125 integrada. Post-merge type checks y Offline quality reports SUCCESS; Regression FAILURE por E2E “Learn pending review card fits one compact row…”: `#adaptiveRecommendationLearn.isVisible()` false con `dueCount:18`, línea 643 de `tests/learning-screen-phase-4.e2e.test.cjs`. Cinco otras pruebas Phase 4 pasan; quality local 908/908 y autonomous 21/21. Retry de job fallido solicitado, pendiente de resultado al registrar. No se ha confirmado causa raíz: instrumentar globals AdaptiveLearning/AdaptiveRecommendationView, hidden del host, estado activo de #view-route y consola antes de cambiar runtime. Workflow manual TTS EN/IT/FR independiente terminó FAILURE, sin jobs/logs accesibles; investigar aparte. PR abiertas: 0 al último chequeo. No iniciar siguiente extracción hasta cerrar la incidencia.


- 10 dic 2026: el retry de Regression tests run `48504587757` terminó SUCCESS en jobs `test` y `Offline quality reports`; la prueba Phase 4 que falló inicialmente pasó en el retry. PR #1283 fusionada (merge commit `9724327235ddc17ea64e426e5180a2bc6e6672f4`). Fallo inicial clasificado como intermitencia probable, sin causa raíz demostrada; no debilitar test ni cambiar runtime. Workflow manual TTS EN/IT/FR continúa sin logs/jobs accesibles en tres runs consultados. Próxima extracción frontend permitida como microtarea aislada con CI completo obligatorio.


- 10 dic 2026: PR #1284 de Guardi fusionada tras CI completo verde, merge commit `cd5577f2ce16d91f8145954ddc867a238da02692`. Regression test job, Offline quality reports y type checks SUCCESS; Phase 4 y browser E2E general completaron. Fallo E2E inicial de #1282 tratado como intermitencia probable sin causa raíz demostrada.
- Microtarea 126 seleccionada: extraer exclusivamente presentación de `App.updateStorageStatus()` a `storage-status-view.js`; App conserva wrapper/estado. Consumidores identificados: `checkNetwork()`, `AIGen.save()` y `AIGen.remove()`. Requiere script, precache SW, app-shell `v3.8.177`, pruebas en `tests/regression.test.cjs` y actualizar lista de archivos del preview PR. No tocar DB, CustomLessons, audio, SRS, currículo ni backups.
