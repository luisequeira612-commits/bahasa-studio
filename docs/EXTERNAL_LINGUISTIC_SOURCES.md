# Fuentes lingüísticas externas: política de uso e ingestión

**Estado:** política inicial para investigación y futuras importaciones. No autoriza copiar ni redistribuir automáticamente ningún conjunto de datos.

## Registro compartido por los agentes

El catálogo estructurado vive en `data/linguistic-source-registry.json`; su contrato y estados están documentados en `docs/LINGUISTIC_SOURCE_REGISTRY.md`. Todas las cuentas ChatGPT y agentes deben consultarlo antes de usar recursos. Los perfiles de proveedor en esta política no son aprobaciones de datasets ni permisos de ingestión.

## Principio de diseño

BS-ADS mantiene dos almacenes separados:

1. **Banco lingüístico externo:** candidatos léxicos, hechos lingüísticos y evidencia trazable de fuentes externas.
2. **Inventario curricular:** vocabulario que realmente aparece en unidades publicadas, con su secuencia y nivel.

La presencia de una palabra en un currículo previo no prueba su significado, frecuencia, registro, variante o adecuación pedagógica. Una fuente externa tampoco decide por sí sola el nivel MCER.

## Perfil de fuentes revisadas

| Fuente | Uso útil | Precaución de licencia y calidad | Política inicial |
|---|---|---|---|
| Wiktionary | Lemas, variantes, categorías, sentidos y referencias | El contenido original se ofrece bajo CC BY-SA 4.0 y GFDL; una página de copyright consultada advierte que está desactualizada y el material externo incrustado puede tener otros derechos. | Investigación y extracción solo después de comprobar licencia/atribución de la revisión concreta. No copiar definiciones ni ejemplos en cursos. |
| Tatoeba | Ejemplos de uso y pares de traducción | Los archivos generales se publican bajo CC BY 2.0 FR; existe un subconjunto separado CC0. El audio tiene licencia elegida por cada colaborador. | Preferir el export CC0 para prototipos; conservar ID/autoría y revisar licencia por archivo/elemento. No asumir que el audio comparte licencia de la oración. |
| OPUS | Corpus paralelos para observar traducciones y contextos | OPUS agrupa muchos corpus distintos; no hay una licencia global que pueda aplicarse a todos. Cada ficha de corpus debe revisarse individualmente. | Bloqueado por defecto hasta registrar corpus concreto, versión, URL, licencia y condiciones de redistribución. |
| Leipzig Corpora Collection | Listas de frecuencia y datos comparables | Los términos distinguen datos de uso privado/científico CC BY-NC y corpus descargables bajo CC BY. CC BY-NC no debe tratarse como reutilización comercial libre. | No importar datos CC BY-NC al repositorio o producto sin aprobación explícita y análisis de compatibilidad. Revisar el archivo exacto. |

Los enlaces oficiales se mantienen en la sección de referencias. Los perfiles son orientativos: antes de cada ingestión hay que revisar la versión y licencia vigentes del recurso exacto.

## Tres permisos que nunca se deben confundir

- **Consultar:** se puede leer o consultar una fuente, sujeto a sus términos.
- **Extraer/procesar:** puede haber límites adicionales de API, volumen, automatización o base de datos.
- **Redistribuir/transformar:** exige verificar licencia, atribución, ShareAlike, NC, ND, derechos de base de datos y materiales de terceros.

Que una fuente sea gratuita o visible en web no significa que sus datos se puedan descargar masivamente, incorporar al repositorio o republicar.

## Flujo de ingestión previsto

1. Seleccionar una fuente y un recurso/versión concretos desde una allowlist revisada.
2. Registrar URL de ficha, URL de descarga/API, idioma y variante, versión/fecha, licencia exacta, atribución, condiciones de uso y tamaño estimado.
3. Descargar solo mediante el mecanismo permitido por la fuente; nunca hacer scraping masivo improvisado.
4. Procesar en un entorno temporal, no guardar corpus completos ni audio en Git.
5. Extraer candidatos ligeros (IDs, formas, metadatos mínimos y referencias), sin definiciones ni ejemplos protegidos salvo permiso claro.
6. Validar idioma/variante, normalización Unicode, duplicados, frecuencia con fuente y metodología conocidas, y trazabilidad.
7. Enviar candidatos a revisión lingüística; solo después podrán alimentar el banco aprobado.
8. Cuando una palabra se incorpore a un curso, añadir su referencia al inventario curricular por separado.

## Límites de almacenamiento y ejecución

- No incorporar dumps completos, corpus paralelos, audio o grandes listas de frecuencia al repositorio.
- No ejecutar scripts descargados de fuentes externas.
- No usar endpoints de scraping para evadir límites o términos de servicio.
- Mantener descargas temporales fuera de Git y fijar límites de tamaño/tiempo.
- Guardar únicamente los metadatos mínimos, hashes, identificadores y datos cuya redistribución esté autorizada.
- No activar llamadas de red desde CI en esta fase. Una futura ingestión automatizada necesitará diseño de permisos, caché, cuotas y aprobación independiente.

## Contrato mínimo de un recurso

Cada recurso aprobado debe describir, como mínimo:

- `sourceId`: identificador estable.
- `provider` y `dataset`: proveedor y conjunto concreto.
- `url` y `licenseUrl`: ficha y licencia exactas.
- `version` o `retrievedAt`: versión o fecha de recuperación.
- `languages` y `variants`: códigos de idioma/variante.
- `licenseId`, `attribution`, `shareAlike`, `nonCommercial`, `noDerivatives`.
- `redistribution`: `allowed`, `restricted`, `prohibited` o `unknown`.
- `termsReviewedAt`, `reviewedBy` y `approvalStatus`.

Si la licencia, procedencia o permiso de redistribución es desconocido, el recurso queda en cuarentena y no puede poblar datos publicados.

## Referencias oficiales revisadas

- Wiktionary, Copyrights: https://en.wiktionary.org/wiki/Wiktionary:Copyrights
- Tatoeba, Downloads and licenses: https://tatoeba.org/en/downloads
- OPUS corpus catalogue: https://opus.nlpl.eu/
- Leipzig Corpora Collection, Terms of Usage: https://wortschatz.uni-leipzig.de/en/usage

Esta política no es asesoría legal. Los casos ambiguos deben permanecer bloqueados hasta revisión humana.
