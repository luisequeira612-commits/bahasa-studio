# Contrato curricular multiidioma — extensiones opcionales

**Estado:** contrato estructural implementado y cubierto por pruebas; extensiones optativas, sin migración masiva de currículos.

## Principios de compatibilidad
- Los campos legacy (`idn`, `target`, `esp`, `ex`, `exEsp`, `vocabIds`, `reviewVocabIds`, `options`, `answer`, `correctOrder`, etc.) conservan nombres y significado.
- Ningún campo nuevo es obligatorio para cargar unidades existentes.
- No se presupone que un idioma use espacios, alfabeto latino, segmentación por palabras o transliteración.
- Los valores son contenido authored. El validador comprueba tipos/estructura; no certifica pronunciación, naturalidad, semántica, gramática ni MCER.
- No se agregan audioRefs ni se cambia el pipeline de voz por este contrato.

## Extensiones opcionales de vocabulario

| Campo | Tipo | Uso |
|---|---|---|
| `reading` | string | Lectura auxiliar en el sistema de escritura del idioma; no sustituye `target`. |
| `transliteration` | string | Transliteración/romanización explícita, cuando sea útil. |
| `pronunciation.ipa` | string | IPA opcional; no se genera automáticamente. |
| `tokens` | string[] | Segmentación explícita authored; no se deriva de espacios. |
| `grammaticalFunctions` | string[] | Funciones/etiquetas gramaticales breves. |
| `forms` | `{ value: string, label: string }[]` | Formas flexionadas o variantes etiquetadas. |
| `annotations` | `{ type: string, text: string }[]` | Notas tipadas de uso, escritura o registro. |
| `verification` | objeto opcional | Estado tipado y referencias de evidencia; conserva compatibilidad con `not_checked` y fuentes históricas. |

### Estados de verificación del vocabulario

Los estados canónicos son:

- `not_checked`: estado conservador por defecto. Puede conservar `sources: []` o no incluir `sources`.
- `cross_checked`: requiere al menos dos fuentes secundarias independientes, registradas como objetos con `kind: 'secondary'`, `name`, `url` o `reference`, y `independent: true`. Deben identificar recursos distintos; la herramienta no puede determinar por sí sola si dos sitios son realmente independientes.
- `verified_primary`: reservado exclusivamente al dueño. Debe registrar al menos una fuente `kind: 'primary'` identificable. El validador comprueba la presencia de evidencia, no quién asignó el estado ni si la fuente es correcta.
- `corpus_documentation`: identifica documentación metodológica o técnica de un corpus. Es una clase de procedencia válida, pero no cuenta como fuente primaria lingüística ni como fuente secundaria independiente para elevar estados.

Ejemplo de evidencia estructurada (la documentación de corpus puede registrarse con `kind: 'corpus_documentation'`, pero nunca satisface por sí sola los requisitos de `cross_checked` o `verified_primary`):

```js
verification: {
  status: 'cross_checked',
  sources: [
    { kind: 'secondary', name: 'Diccionario A', url: 'https://example.org/a', independent: true },
    { kind: 'secondary', name: 'Gramática B', reference: 'Autor, título, edición y página', independent: true }
  ]
}
```

Compatibilidad:
- Los registros históricos `not_checked` con `sources: []` siguen siendo válidos.
- Las referencias históricas en texto dentro de `sources` se conservan y se leen, pero no bastan para justificar `cross_checked`.
- `cross_checked_secondary` se reconoce como alias legado y genera una advertencia; el contenido nuevo debe usar `cross_checked`.
- Los estados desconocidos se conservan con advertencia, no se convierten automáticamente ni bloquean la carga histórica.
- Los estados de columnas de trackers CSV (por ejemplo, `cross_checked_secondary` o `doubtful`) pertenecen a esos trackers y no se migran en esta fase.

El validador nunca cambia estados ni fuentes. CI, completitud de campos o revisión de IA no elevan un término a `cross_checked` o `verified_primary`.

## Extensiones opcionales de ejercicios
- `acceptedAnswers: string[]` admite varias respuestas authored para ejercicios textuales. Si falta, se conserva el comportamiento de `answer`.
- No se asume que `acceptedAnswers` aplique a ejercicios MC cuyo `answer` sea un índice numérico.
- Normalización semántica, tolerancia por semejanza, equivalencia de escrituras y transliteración automática siguen fuera de alcance.

## Procedencia externa para vocabulario nuevo

Para las propuestas nuevas, `scripts/vocabulary-research-contract.mjs` valida metadatos declarados por cada fuente estructurada:

- `accessedAt`: fecha real de consulta `YYYY-MM-DD`.
- `supports`: uno o más de `form`, `meaning`, `usage`, `register`, `frequency`, `grammar`, `regional_variant`, `pronunciation`, `spelling`.
- `license.status`: `open`, `permission_required`, `unknown` o `not_applicable`.
- `license.name` y/o `license.url` identifican la licencia cuando se declara `open`.

Las fuentes con estado `cross_checked` o `verified_primary` deben incluir esos metadatos completos. `not_checked` sigue siendo compatible y produce una advertencia de investigación pendiente. Las referencias históricas y currículos existentes no se migran ni se bloquean.

Este contrato no descarga ni rastrea páginas, no certifica independencia entre fuentes, no comprueba el contenido de la licencia y no concede derechos de reutilización. La revisión editorial sigue siendo obligatoria.

## Validación
`scripts/validate-optional-curriculum-fields.mjs` exporta `validateOptionalCurriculumFields(curriculum)`. Acepta currículos legacy, valida extensiones solo cuando están presentes, informa rutas/códigos estables y no muta los datos. La cobertura se integra en `quality:tests` sin dependencias nuevas.

## Límites
- No se migran masivamente datos A1–B1 ni se exige añadir campos opcionales.
- Las pruebas Unicode/multiescritura verifican estructura y preservación de datos, no calidad lingüística.
- No cambia IndexedDB v1, backup JSON v3, audio, voces, locales ni disponibilidad de idiomas.
