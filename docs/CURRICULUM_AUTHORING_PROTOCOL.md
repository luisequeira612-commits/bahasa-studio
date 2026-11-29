# Protocolo compartido de autoría curricular

## Propósito

Este documento es el contrato común para cualquier ChatGPT, colaborador o herramienta que cree o revise cursos en Bahasa Studio. La fuente de verdad es el repositorio actualizado, no la memoria de una conversación.

Orden aprobado de idiomas: Portugués brasileño → Inglés → Italiano → Francés → Alemán → Neerlandés → Ruso → Coreano → Japonés. Chino queda pendiente de decisión.

## Antes de crear una unidad

1. Leer este protocolo y `docs/MULTILINGUAL_LANGUAGE_ONBOARDING.md`.
2. Consultar `language-manager.js`, manifiestos y bloques del idioma/nivel objetivo.
3. Consultar el inventario de vocabulario de unidades anteriores y el registro de archivos/unidades en trabajo.
4. Confirmar que el idioma, nivel, unidad y archivos no estén reservados por otra persona o PR.
5. No modificar contenido de otro idioma, nivel o unidad como efecto colateral.
6. No cambiar disponibilidad del idioma ni publicar contenido durante la autoría.

## Contrato de propuesta

Cada unidad nueva se intercambia como JSON normalizado:

```json
{
  "kind": "curriculum_unit",
  "language": "it",
  "level": "A1",
  "unit": {
    "id": "a1_u1",
    "unitNumber": 1,
    "vocab": [],
    "lessons": [],
    "exercises": []
  },
  "context": {
    "previousVocabIds": [],
    "knownVocabIds": []
  }
}
```

- `previousVocabIds`: vocabulario introducido antes de esta unidad.
- `knownVocabIds`: inventario completo conocido para resolver referencias legítimas.
- Ambos arrays deben prepararse desde el repositorio por el host/colaborador; la IA autora no debe inventarlos, reducirlos ni modificarlos durante una reparación. El Repair Engine fija su hash y rechaza cambios de contexto entre intentos. **Limitación actual:** el validador comprueba la coherencia interna (`previousVocabIds` debe estar incluido en `knownVocabIds`), pero todavía no extrae esos inventarios ni verifica criptográficamente su procedencia contra los archivos del repositorio. Hasta que exista ese lector determinista, estos campos son contexto aportado por el host y no una prueba independiente de que el inventario esté completo. No declarar garantizada la cronología global del vocabulario basándose solo en esta validación.
- Los IDs nuevos deben ser únicos respecto de unidades anteriores.
- `reviewVocabIds` solo puede incluir vocabulario introducido previamente.
- Las referencias a vocabulario deben resolverse en el inventario.
- Cada unidad nueva debe tener 5–6 lecciones explícitas.
- Cada lección requiere título, objetivo, explicación gramatical y array de ejercicios.
- Los ejercicios y respuestas deben respetar los tipos y formas que usa el runtime existente. No inventar nuevos tipos de ejercicio.
- Mantener los campos y convenciones del idioma, incluyendo escritura, acentos, transliteración cuando corresponda y ejemplos naturales.

## Investigación y procedencia del vocabulario

El vocabulario nuevo debe investigarse en fuentes externas identificables (diccionarios, gramáticas, corpus, recursos institucionales y repositorios lingüísticos abiertos). El historial del currículo solo indica qué se ha enseñado; no sustituye la investigación lingüística.

Cada fuente estructurada debe registrar `kind`, `name`, `url` o referencia bibliográfica, `accessedAt` (YYYY-MM-DD), `supports` (qué afirmación respalda) y `license` (`open`, `permission_required`, `unknown` o `not_applicable`; si es abierta, identificar la licencia). `supports` admite `form`, `meaning`, `usage`, `register`, `frequency`, `grammar`, `regional_variant`, `pronunciation` y `spelling`.

`not_checked` significa pendiente de investigación, no aprobado. `cross_checked` requiere dos fuentes secundarias independientes y metadatos completos para cada una. `verified_primary` sigue reservado al dueño. El validador comprueba la forma de los metadatos y las URLs, pero no visita las páginas ni demuestra independencia, exactitud lingüística o permiso legal. Nunca copiar entradas de diccionarios ni ejemplos protegidos: registrar hechos lingüísticos y redactar ejemplos originales.

Separar siempre (1) el banco de vocabulario investigado externamente y (2) el inventario curricular de lo que ya se enseñó. No inferir que una palabra es correcta solo porque aparezca en un curso previo.

## Registro compartido de fuentes

Antes de investigar o proponer vocabulario nuevo, consultar `data/linguistic-source-registry.json` y seguir `docs/LINGUISTIC_SOURCE_REGISTRY.md`. Todas las cuentas/agentes deben usar el mismo registro. Un proveedor no equivale a un dataset aprobado; si falta el recurso exacto, proponerlo como `pending_review` con `ingestionAllowed: false`. No habilitar ingestión ni declarar una licencia aprobada sin revisión humana.

## Validación

Usar el mismo validador compartido de BS-ADS; no crear validadores paralelos:

```bash
node scripts/validate-curriculum-proposal.mjs --input artifacts/proposals/it-a1-unit-01.json
```

El comando es de solo lectura. Devuelve un informe JSON con `schemaVersion`, `mode`, `subject`, `status`, `issues`, `summary` y `repairAttempts`. Código de salida 0 indica que no hay errores estructurales; 1 indica errores de validación; 2 indica error de uso, ruta o JSON.

Los códigos de issue y rutas son el contrato para todas las cuentas. Las advertencias requieren revisión, aunque no bloqueen la validación estructural.

## Reparación acotada

1. Si el informe tiene errores, corregir solo los campos señalados.
2. Preservar idioma, nivel, ID y número de unidad.
3. No borrar contenido válido ni ocultar errores mediante cambios de severidad.
4. Volver a enviar la propuesta completa al validador.
5. Máximo dos intentos de reparación por sesión. Si persisten errores, detener y escalar a revisión humana.
6. Registrar propuesta original, propuesta corregida, hashes, informes antes/después y número de intentos.
7. El Repair Engine prepara solicitudes dirigidas y revalida; no inventa contenido ni escribe archivos.

## Revisión humana y publicación

La validación automática no certifica naturalidad, corrección de traducción, registro, adecuación CEFR, pronunciación ni calidad pedagógica. Estas dimensiones requieren revisión editorial humana.

Una unidad validada no equivale a un curso publicable. La publicación requiere:
- A1, A2, B1 y B2 completos;
- manifiestos y bloques coherentes, sin unidades faltantes ni duplicadas;
- validador estructural del repositorio sin errores nuevos;
- prueba de instalación limpia y disponibilidad offline de todos los recursos;
- revisión editorial humana documentada;
- PR revisada y aprobada.

Ninguna IA debe cambiar `available`, fusionar PR o publicar por el mero hecho de que una unidad pase su validador.

## Colaboración entre cuentas y agentes

- Cada tarea debe declarar idioma, nivel, unidad, archivos permitidos y archivos compartidos que tocaría.
- Una sola tarea de escritura por unidad/archivo a la vez.
- Antes de empezar, comprobar PR y ramas existentes; si hay solapamiento, no editar.
- Trabajar desde una rama propia basada en el `main` actualizado.
- Entregar PR pequeña con informe de validación y resumen de cambios.
- No modificar French B1 ni archivos reservados para otra IA.
- No asumir que una conversación anterior autoriza cambios: consultar siempre el estado actual de GitHub y este protocolo.

## Límites actuales de BS-ADS

BS-ADS sigue en `planning_only`. El contrato y el Repair Engine son funciones locales deterministas, no un agente con permiso para escribir en cursos. Los agentes no tienen capacidades de escritura, ejecución, red ni merge. Cualquier implementación GitHub continúa requiriendo una rama/PR y aprobación humana.


## Reintentos con evidencia dentro de BS-ADS

Cuando una tarea de autoría devuelve una propuesta, el orquestador conserva una copia JSON limitada (máximo 250 KB) marcada como salida no verificada. Si el validador falla, el siguiente intento recibe `previousResult` y `previousVerification`: propuesta exacta, errores estructurados, evidencia y contador de intentos. El Prompt Factory presenta estos datos como referencia no confiable e indica reparar solo los errores demostrados. No se reemplaza el presupuesto máximo de dos reintentos ni se concede permiso de escritura.
