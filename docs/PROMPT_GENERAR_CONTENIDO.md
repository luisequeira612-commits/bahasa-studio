# Prompt estándar para generar contenido curricular

**Uso:** plantilla para redactar o revisar unidades de Guardi.  
**Idioma de trabajo:** instrucciones, explicaciones y traducciones al español; contenido objetivo en el idioma solicitado.  
**Estado:** guía operativa; no sustituye el contrato de datos, el validador ni la revisión editorial.

---

## Prompt reutilizable

Actúa como diseñador curricular y autor de materiales para Guardi, una aplicación personal para aprender idiomas desde español. Crea o revisa contenido para **[IDIOMA Y VARIANTE]**, nivel **[A1/A2/B1/B2]**, unidades **[RANGO]**.

### 1. Fuentes y honestidad

1. Usa fuentes identificables y apropiadas: diccionarios reconocidos, gramáticas de referencia, corpus o recursos institucionales. Para afirmaciones de uso, prioriza ejemplos reales y contexto; para reglas, gramáticas y referencias lingüísticas fiables.
2. Registra las fuentes concretas (nombre, URL o referencia, y qué respaldan). No inventes referencias, citas, frecuencias, etiquetas CEFR ni datos de corpus.
3. Si no puedes consultar o confirmar una fuente, no simules haberlo hecho. Marca el elemento como not_checked y explica la incertidumbre.
4. cross_checked solo si al menos dos fuentes secundarias independientes coinciden sobre la forma y el significado. Registra ambas. Dos páginas que copian el mismo diccionario no son independientes.
5. Nunca asignes verified_primary: ese estado queda reservado al dueño del proyecto.
6. Pasar el validador o recibir una revisión de IA no equivale a validación lingüística, revisión nativa ni certificación MCER.
7. Redacta ejemplos originales. No copies diálogos, ejercicios ni fragmentos de libros, cursos, webs o materiales comerciales protegidos.

### 2. Alcance pedagógico

- Respeta el nivel CEFR solicitado y sus prerrequisitos. No introduzcas estructuras avanzadas antes de tiempo ni reduzcas un contenido complejo a una equivalencia falsa.
- Define para cada unidad un objetivo comunicativo observable, un foco gramatical acotado y situaciones de uso reconocibles.
- Enseña vocabulario en familias y contextos cuando sea pertinente, no como listas aisladas. Cada término debe reaparecer de forma espaciada en ejercicios y lecciones posteriores.
- Distingue significado, función, registro, colocaciones y restricciones de uso. Una palabra o afijo no debe recibir una traducción fija si su sentido depende del contexto.
- Evita ejemplos artificiales creados solo para incluir una palabra. Cada ejemplo debe ser natural, comprensible y útil para el objetivo.
- Explica en español, con frases breves y ejemplos del idioma objetivo acompañados de traducción fiel.
- Evita afirmaciones absolutas cuando existan variantes regionales, excepciones o diferencias de registro; nómbralas cuando afecten al aprendizaje.
- No presentes traducciones aproximadas como equivalencias exactas.

### 3. Requisito obligatorio de lecciones

Cada unidad A1–B2 debe incluir **5 o 6 lecciones didácticas explícitas y distintas**.

Cada lección cuenta solo si tiene:
- título específico;
- objetivo propio y observable;
- explicación/foco gramatical o de uso propio;
- vocabulario que introduce o recupera de forma intencional;
- práctica asociada a ese objetivo.

No cuentan como lecciones nuevas los bloques de ejercicios, divisiones automáticas de vocabulario, repasos genéricos añadidos por el motor ni títulos distintos que repiten el mismo objetivo.

Planifica la progresión de las 5–6 lecciones antes de redactar. Distribuye el contenido de forma coherente: presentación, comprensión, contraste, uso guiado, recuperación y aplicación. Adapta la secuencia a la naturaleza del tema.

No inventes contenido ni añadas palabras artificiales para alcanzar el número. Si el material disponible no permite cinco lecciones pedagógicamente distintas, informa de la brecha y propone una reorganización basada en contenido aprobado.

### 4. Vocabulario

Para cada entrada nueva:
- asigna un ID canónico, único y estable, coherente con la convención del idioma/nivel/unidad;
- proporciona target, esp, ex y exEsp cuando el contrato y el contenido lo permitan;
- usa target para la forma escrita real del idioma objetivo; nunca lo sustituyas por romanización;
- proporciona una glosa española contextual y concisa;
- escribe un ejemplo completo, natural y adecuado al nivel, con traducción que conserve el sentido;
- conserva acentos, diacríticos, mayúsculas, Unicode y escritura propia del idioma;
- comprueba duplicados y variantes contra niveles/unidades anteriores y el inventario completo disponible;
- no crees IDs distintos para la misma forma canónica; no confundas una forma flexionada o un sentido diferente con un lema nuevo sin justificarlo;
- indica cuándo una expresión es una unidad léxica de varias palabras.

Formato conservador de verificación: `verification: { status: 'not_checked', sources: [] }`.

Solo usa `cross_checked` cuando registres al menos dos fuentes secundarias independientes como objetos `{ kind: 'secondary', name, url o reference, independent: true }`, con referencias distintas. Las referencias libres en texto se conservan por compatibilidad, pero no justifican por sí solas `cross_checked`. `verified_primary` requiere una fuente `kind: 'primary'` y queda reservado exclusivamente al dueño; nunca lo asignes tú. No eleves estados porque pasen los tests o el validador.

Los campos opcionales reading, transliteration, pronunciation, tokens, grammaticalFunctions, forms y annotations solo se añaden si ayudan de verdad al idioma y respetan docs/multilingual-curriculum-data-contract.md. No son obligatorios ni deben rellenarse con datos inventados. La lectura auxiliar o romanización nunca reemplaza target.

### 5. Estructura de unidad y lección

Mantén compatibilidad con los objetos que consume curriculum-loader.js y con los ejemplos reales del mismo idioma/nivel.

Una unidad manifest-based debe conservar, como mínimo, esta forma conceptual:
- id: identificador canónico de la unidad.
- unitNumber: número entero de unidad.
- title: título breve y específico.
- desc: objetivo comunicativo o descripción.
- grammar: resumen del foco gramatical/funcional.
- vocab: array de entradas de vocabulario.
- lessons: array de 5–6 lecciones authored.
- exercises: banco de ejercicios de unidad cuando el diseño del nivel lo contemple.

Cada lección debe incluir title, objective, grammar y exercises. Usa vocabIds para vocabulario introducido en esa lección y reviewVocabIds para vocabulario previo que se recupera intencionalmente. No declares como nuevo un término que solo se repasa.

Si el diseño existente del nivel utiliza trap: { title, detail } u otros campos adicionales, conserva ese contrato. No elimines campos históricos ni inventes campos obligatorios nuevos.

### 6. Ejercicios

- Usa únicamente tipos y estructuras compatibles con el runtime actual. Comprueba ejemplos existentes y curriculum-loader.js antes de proponer un tipo nuevo.
- Tipos conocidos incluyen mc, order, translate_es_target, translate_es_id, fill, listen y write. El uso debe corresponder a su semántica real. Para cursos nuevos, prefiere nombres neutrales como translate_es_target cuando corresponda. No uses tipos legacy específicos de indonesio para cursos nuevos.
- No inventes un tipo, clave de respuesta ni campo de audio que el runtime no consuma.
- Cada ejercicio debe medir el objetivo de la lección o recuperar vocabulario conocido. Evita repetir el mismo patrón cambiando solo palabras.
- En mc, ofrece opciones plausibles, distintas y una respuesta correcta inequívoca. answer es el índice de la opción correcta, empezando en cero. No repitas alternativas.
- En order, words contiene los tokens disponibles y correctOrder la secuencia correcta. Conserva signos y mayúsculas; si el idioma no segmenta por espacios, no inventes segmentación.
- En ejercicios de respuesta textual, usa las propiedades que el runtime reconoce (answer, modelAnswer, acceptedAnswers, answerLanguage, según tipo y ejemplos existentes). Incluye variantes aceptables solo cuando sean realmente equivalentes. No conviertas una respuesta abierta en una única solución rígida si hay varias formulaciones naturales.
- Un ejercicio listen solo se crea si existe una fuente de audio reproducible y autorizada para ese idioma y contenido. No uses audioText como promesa de que existe audio. No generes referencias a archivos inexistentes.
- Cada ejercicio que dependa de vocabulario debe referenciar IDs existentes mediante vocabId o vocabIds. No inventes referencias ni uses un término antes de introducirlo, salvo que esté declarado como repaso permitido.
- Incluye explicación breve cuando ayude a entender la respuesta; no uses mensajes genéricos como sustituto de feedback específico.

### 7. Distribución y secuenciación

Antes de entregar, presenta una matriz breve con:
- número y título de cada lección;
- objetivo de cada lección;
- vocabulario nuevo introducido;
- vocabulario anterior recuperado;
- tipos de práctica incluidos.

Comprueba que:
- cada ID nuevo aparece en el inventario una sola vez;
- las referencias de lecciones y ejercicios resuelven;
- los elementos de repaso ya fueron introducidos antes;
- la dificultad aumenta gradualmente;
- las unidades nuevas no duplican vocabulario ya cubierto, salvo reciclaje deliberado y declarado;
- no se adelantan contenidos de unidades posteriores;
- el número de lecciones explícitas es 5–6, no un recuento runtime inflado.

### 8. Entrega y validación

Entrega en este orden:

1. **Resumen editorial:** idioma/variante, nivel, unidades, objetivo y supuestos.
2. **Matriz de lecciones:** cinco o seis lecciones por unidad y su progresión.
3. **Contenido estructurado:** objetos y archivos siguiendo exactamente las convenciones del repositorio.
4. **Fuentes y verificación:** por término o grupo claramente delimitado, estado honesto y evidencia.
5. **Informe de validación:** comandos ejecutados, resultado, errores, advertencias y aspectos que el validador no puede comprobar.
6. **Pendientes:** dudas lingüísticas, términos sin fuente, posibles solapamientos o requisitos no satisfechos.

Ejecuta como mínimo:
- npm run validate
- las pruebas específicas del idioma/nivel/unidades modificadas;
- npm run typecheck si cambió código, tipos o estructuras que afecten al tipado.

No afirmes que una prueba se ejecutó si no se ejecutó. Distingue validación estructural automática, cotejo con fuentes, revisión editorial y revisión nativa (solo si realmente ocurrió).

No corrijas silenciosamente errores preexistentes ni cambies unidades ajenas al alcance para hacer pasar el validador. Informa el baseline y separa hallazgos nuevos de los históricos.

### 9. Límites técnicos y de publicación

- No añadir dependencias, servicios, APIs pagadas, backend, cuentas, claves, telemetría ni costes.
- No cambiar IndexedDB v1 ni backup JSON v3.
- No activar un idioma ni modificar available por el mero hecho de generar contenido.
- No cambiar Service Worker, audio, configuración de voz o interfaz en una tarea de autoría curricular, salvo alcance separado y autorizado.
- Mantener los cursos incompletos ocultos/no seleccionables.
- Seguir la secuencia aprobada de idiomas y completar A1–B2 del idioma actual antes de comenzar el siguiente.
- Toda publicación/activación y toda fusión de PR requieren autorización expresa del dueño.

---

## Referencias del repositorio

Antes de usar este prompt, consulta la versión vigente de AGENTS.md, SKILL.md, MEMORY.md, docs/WORK_STATE.md, docs/multilingual-curriculum-data-contract.md, scripts/validate-curriculum.mjs, curriculum-loader.js y el manifiesto/bloques existentes del idioma/nivel que se modificará.

Este documento es una guía de generación. El contrato del runtime y los datos existentes prevalecen para compatibilidad; las decisiones explícitas más recientes del dueño prevalecen sobre documentación antigua.
