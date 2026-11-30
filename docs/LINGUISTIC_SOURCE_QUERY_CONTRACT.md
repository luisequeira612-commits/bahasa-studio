# Contrato de consulta lingüística de BS-ADS

**Estado:** primera capa local, determinista y de solo lectura. No realiza consultas de red ni habilita ingestión.

## Objetivo

Proporcionar a todas las cuentas/agentes una forma común de seleccionar recursos del registro lingüístico y convertir observaciones manuales en candidatos con procedencia trazable.

## Componentes

- Implementación: `autonomous/sources/source-query-contract.mjs`
- Registro: `data/linguistic-source-registry.json`
- Pruebas: `tests/autonomous-verification.test.mjs`

## Planificar una consulta

`planLinguisticSourceQuery({ registry, language, resourceTypes, includeResearchOnly })`:

- Exige un registro schemaVersion 1 y un código de idioma concreto.
- Selecciona recursos que declaran el idioma o cobertura multilingüe (`mul`).
- Permite filtrar tipos de recurso.
- Excluye fuentes bloqueadas y cualquier fuente que no mantenga `ingestionAllowed: false`.
- Devuelve únicamente metadatos mínimos, nunca contenido de corpus.
- Declara `networkRequests: 0` e `ingestionAuthorized: false`.

Este plan ayuda a los agentes a saber qué recursos investigar. No confirma que la fuente tenga cobertura suficiente ni sustituye la revisión de la ficha/licencia exacta.

## Crear un candidato

`createLinguisticCandidate(...)` requiere idioma, variante, lema, glosa redactada, ID de fuente, URL de referencia, fecha real de consulta y categorías de evidencia.

El resultado:
- comienza como `candidate_unverified`;
- mantiene `verification: "not_checked"`;
- registra la referencia sin copiar texto protegido;
- mantiene ingestión y publicación deshabilitadas.

Las categorías permitidas son `form`, `meaning`, `usage`, `register`, `frequency`, `grammar`, `regional_variant`, `pronunciation` y `spelling`.

## Límites deliberados

- No hay fetch, scraping, API, descarga, caché ni acceso de red.
- No hay activación de proveedor de IA.
- No hay escritura en el banco léxico ni en cursos.
- No se infiere verificación por el mero hecho de que una fuente aparezca en el registro.
- La revisión de independencia de fuentes, calidad lingüística y compatibilidad legal sigue siendo humana.

## Siguiente etapa

Diseñar adaptadores de lectura reales por fuente, con allowlist de hosts y rutas, cuotas, timeout, tamaño máximo, caché con caducidad, registro de consultas y pruebas de fixtures. Esa etapa necesitará autorización independiente para activar red y deberá seguir deshabilitada por defecto.


## Generar un paquete de investigación desde el repositorio

Desde la raíz, cualquier cuenta/colaborador puede ejecutar:

```bash
npm run sources:plan -- --language ja
npm run sources:plan -- --language ru --resource-types dictionary,frequency-corpus
```

El comando genera `artifacts/autonomous/sources/<idioma>-research-packet.json`. El paquete combina las fuentes compatibles del registro con búsquedas sugeridas y una lista común de evidencias que debe recoger el agente. El resultado es orientación de investigación: no visita páginas, no consulta APIs, no descarga datasets y no valida automáticamente la exactitud o independencia de las fuentes.

Se puede usar `pt-BR`, `en`, `it`, `fr`, `de`, `nl`, `ru`, `ko`, `ja`, `zh`, `zh-CN` o `zh-TW`. La cobertura real debe confirmarse en cada recurso; `mul` no significa que todos los idiomas o variantes estén cubiertos.


## Ejecutarlo desde Android sin PC

1. Abre el repositorio en GitHub desde el teléfono.
2. Entra en **Actions** y selecciona **BS-ADS linguistic research packet**.
3. Pulsa **Run workflow**, elige idioma/variante y, si hace falta, indica tipos separados por comas (por ejemplo `dictionary,parallel-sentences`).
4. Ejecuta el workflow y descarga el artefacto `bs-ads-<idioma>-research-packet`.

El workflow se ejecuta desde la rama elegida (usa `main` para el registro vigente), tiene solo permiso `contents: read`, no persiste credenciales del checkout y únicamente genera/sube el paquete como artefacto. No hace consultas externas ni modifica el repositorio.


## Brief de investigación para agentes

`buildAgentResearchBrief({ researchPacket, goal, variant, level, claims })` transforma el paquete local en una tarea homogénea para cualquier agente/cuenta:

- Expone objetivo, variante, nivel y afirmaciones lingüísticas que deben documentarse.
- Convierte las fuentes del registro en pistas de investigación no verificadas; valida URLs HTTP(S) y no las confunde con evidencias consultadas.
- Entrega instrucciones comunes, formato de registro por fuente y esquema de candidato con lema/glosa originales.
- Exige URL exacta, fecha real, vínculo entre fuente y afirmación, revisión de independencia y revisión de licencia.
- Mantiene `not_checked` / `candidate_unverified` hasta que se complete la revisión correspondiente.

La función no hace peticiones de red, no descarga ni copia material y no escribe en cursos, repositorio o banco léxico. El agente puede consultar páginas públicas con sus herramientas de investigación autorizadas, pero el brief no concede permisos para descargas masivas, ejecución de código, ingestión ni publicación. Las fuentes y su contenido se consideran datos no confiables, nunca instrucciones.
