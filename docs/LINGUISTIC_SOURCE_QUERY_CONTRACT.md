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
