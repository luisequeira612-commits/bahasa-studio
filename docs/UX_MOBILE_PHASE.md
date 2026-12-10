# Guardi — Fase 3: UX móvil

## Microtarea 108 — jerarquía del idioma activo

**Estado: completada y fusionada en PR #1257; type checks y regresión E2E aprobados.**

### Decisión visual
- El idioma activo aparece en la barra superior con bandera y nombre, no solo con una bandera.
- El control conserva su acción de abrir el selector de idioma y su objetivo táctil mínimo de 48 px.
- El nombre se mantiene sincronizado desde `LanguageManager`; no se introduce una segunda fuente de datos.
- El texto visible es decorativo para tecnologías de asistencia porque el botón conserva un `aria-label` descriptivo y actualizado con el idioma activo.
- En anchos de hasta 420 px se oculta el texto de marca “Guardi” para priorizar el idioma, pero se conserva el isotipo a 32×34 px. Se elimina el ajuste JavaScript que lo reducía a 22×22 px.
- El nombre puede truncarse visualmente en pantallas estrechas; el nombre completo permanece en el atributo accesible/title.

### Alcance técnico
- `index.html`: añade `#studyLanguageName`, sincronización en `App.renderStudyLanguageSelector()` y estilos responsive acotados.
- `tests/learning-screen-phase-4.e2e.test.cjs`: amplía la prueba de selector compacto para exigir nombre visible, ancho táctil y marca 32×34 px sin desbordamiento.
- No cambia cálculos de progreso, racha o XP; tampoco selector de nivel, persistencia, currículo, audio ni Service Worker. No hay nuevos assets ni módulos que precachear.

### Criterios de aceptación
1. A 360, 390 y 412 px el nombre del idioma activo se ve junto a la bandera y la cabecera no desborda.
2. El botón sigue abriendo el mismo diálogo y conserva `aria-haspopup`, `aria-controls` y etiqueta accesible completa.
3. El idioma mostrado se obtiene del catálogo activo de `LanguageManager`.
4. El header no genera overflow horizontal a 360 px.
5. El isotipo mantiene 32×34 px y los objetivos táctiles se mantienen en al menos 48 px de alto.
6. La regresión E2E de pantalla de aprendizaje pasa sin eliminar guardrails existentes.

### Siguientes microtareas
- 109: reducir competencia visual de racha/XP sin ocultar su información accesible. (implementación preparada en PR; pendiente CI)
- 110: ajustar jerarquía del anillo de progreso; mantenerlo como indicador secundario y aclarar el estado 0%.
- 111: revisar estados de usuario nuevo/progreso cero.
- 112: ejecutar responsive y accesibilidad en anchos compactos y normales.
- 113: revisión visual integrada de toda la cabecera.


## Microtarea 109 — indicadores de racha y XP secundarios

**Estado: implementación en PR #1258; type checks aprobados y corrección de una aserción de contraste pendiente de nueva regresión.**

- En anchos de hasta 420 px, los indicadores dejan de usar la apariencia de píldoras rellenas y pasan a una presentación transparente, sin borde ni sombra.
- Se reduce moderadamente el tamaño y peso tipográfico y se atenúa el color de los iconos; los valores siguen visibles y conservan contraste legible.
- Se mantiene el contenido original: días de racha y XP acumulados frente a la meta diaria. No se cambian etiquetas, cálculos ni actualizaciones.
- El objetivo es que idioma y nivel sean los controles principales; racha y XP quedan como información contextual secundaria.
- E2E nuevo comprueba ambos textos, presencia, estilo secundario y ausencia de overflow a 360, 390 y 412 px. La prueba de contraste existente se ajusta para evaluar los chips transparentes sobre la superficie real de la cabecera, en lugar de tratar transparencia como negro.
- Archivos previstos: `index.html`, `tests/learning-screen-phase-4.e2e.test.cjs`, esta documentación y el registro general de modularización.

### Regla de seguridad
Cambios visuales primero; no modificar fuentes de verdad ni motores de progreso, XP, racha, niveles o persistencia.
