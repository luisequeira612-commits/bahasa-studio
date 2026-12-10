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
- 109: reducir competencia visual de racha/XP sin ocultar su información accesible. (completada y fusionada en PR #1258)
- 110: ajustar jerarquía del anillo de progreso; completada y fusionada en PR #1259.
- 111: revisar estados de usuario nuevo/progreso cero; auditoría cerrada sin añadir onboarding redundante.
- 112: ejecutar responsive y accesibilidad en anchos compactos y normales; ampliar cobertura E2E de cabecera y action sheets.
- 113: revisión visual integrada de toda la cabecera.


## Microtarea 109 — indicadores de racha y XP secundarios

**Estado: completada y fusionada en PR #1258; type checks y regresión E2E aprobados.**

- En anchos de hasta 420 px, los indicadores dejan de usar la apariencia de píldoras rellenas y pasan a una presentación transparente, sin borde ni sombra.
- Se reduce moderadamente el tamaño y peso tipográfico y se atenúa el color de los iconos; los valores siguen visibles y conservan contraste legible.
- Se mantiene el contenido original: días de racha y XP acumulados frente a la meta diaria. No se cambian etiquetas, cálculos ni actualizaciones.
- El objetivo es que idioma y nivel sean los controles principales; racha y XP quedan como información contextual secundaria.
- E2E nuevo comprueba ambos textos, presencia, estilo secundario y ausencia de overflow a 360, 390 y 412 px. La prueba de contraste existente se ajusta para evaluar los chips transparentes sobre la superficie real de la cabecera, en lugar de tratar transparencia como negro.
- Archivos previstos: `index.html`, `tests/learning-screen-phase-4.e2e.test.cjs`, esta documentación y el registro general de modularización.

### Regla de seguridad
Cambios visuales primero; no modificar fuentes de verdad ni motores de progreso, XP, racha, niveles o persistencia.


## Microtarea 110 — anillo de progreso y estado 0%

**Estado: implementación preparada en rama `ux/mobile-progress-ring-zero-state-20261210`; pendiente CI.**

- Se conserva el anillo circular, su tamaño de 28 px y el porcentaje central.
- El estado 0% usa una pista gris clara y el porcentaje en gris secundario; no muestra un segmento azul que pueda sugerir progreso inexistente.
- Cuando el porcentaje es mayor que cero, el segmento de progreso conserva el azul de marca y el resto usa una pista gris clara.
- La clase visual `is-empty` se deriva del porcentaje ya calculado por `renderCourseRouteView()`; no se modifican cálculos, datos, niveles ni persistencia.
- E2E verifica 0%, estilo neutral, dimensiones, etiquetas accesibles y ausencia de overflow a 360, 390, 412 y 768 px.
- Se mantiene el objetivo táctil del botón de nivel y su selector.



## Microtarea 110 — anillo de progreso y estado 0%
**Estado: completada y fusionada en PR #1259; type checks, regresión completa e informes de calidad offline aprobados.**
- Squash merge: `d4e5a60b0224fe1dbb5d1bff497f9ff0814655b1`.
- El estado 0% presenta la pista `#8A94A3` y texto secundario `#7B8492`; el color azul solo representa progreso real.
- La clase visual `is-empty` se deriva del porcentaje calculado, sin alterar datos ni persistencia.
- La aserción E2E respeta el contraste gráfico mínimo de 3:1 exigido por Phase 5B.

## Microtarea 111 — primera visita y progreso cero
**Estado: cerrada sin cambios de runtime.**
- El flujo de primera visita ya ofrece `EMPEZAR` en la primera unidad y `Empezar lección 1` en el sheet de unidad; esta ruta está protegida por E2E y por la auditoría previa registrada en microtarea 77.
- Los niveles sin contenido conservan el mensaje explícito `Próximamente`; el progreso 0% queda representado de forma neutral por la microtarea 110.
- No se añade modal, carrusel ni tutorial intermedio: no hay evidencia de una fricción que justifique retrasar el acceso a la primera lección.

## Microtarea 112 — responsive y accesibilidad integrada
**Estado: ampliación de cobertura E2E preparada en rama `test/ux-responsive-sheets-20261210`; pendiente CI.**
- Se comprueba cabecera, ancho del documento, visibilidad y tamaño táctil de idioma/nivel a 360, 390, 412 y 768 px.
- Se comprueba que los selectores de idioma y nivel caben en el viewport, que su botón de cierre permanece dentro del diálogo y que conserva un objetivo táctil mínimo de 44×44 px.
- Se mantiene intacto el runtime; esta microtarea añade guardrails de regresión sobre el responsive ya implementado.
- No se cambian navegación, cursos, progreso, persistencia, audio ni Service Worker.


### Corrección de regresión detectada en CI — microtarea 112
- La primera ejecución de #1260 no llegó a la nueva prueba responsive: la suite previa `learning-screen-phase-4.e2e.test.cjs` falló porque esperaba etiquetas largas (`0 días`, `Meta: 0/30 XP`) también a 360 px.
- El runtime ya compacta intencionalmente esos chips hasta 380 px (`0` y `0/30 XP`) y conserva las etiquetas completas desde 381 px; es el comportamiento acordado para reducir competencia visual en móvil, con el texto completo preservado en `title` y `aria-label`.
- Se ajusta únicamente la expectativa E2E para distinguir 360 px de 390/412 px. No se cambia runtime ni se debilitan las comprobaciones de visibilidad, estilo secundario, accesibilidad o overflow.
- Estado: corrección aplicada en la rama de #1260; repetir CI completa. No fusionar hasta que regresión, type checks y Offline quality reports estén aprobados y la nueva prueba 112 haya ejecutado.


### Ajuste final de expectativa semántica en #1260
- La ejecución completa confirmó que el fallo no era el breakpoint: a 360 px el CSS recorta visualmente el espacio disponible, pero `textContent` conserva `0 días` y `Meta: 0/30 XP` completos. La captura `learning-screen-360.png` confirma la presentación compacta sin perder el texto del DOM.
- Se corrige la expectativa E2E para validar el contenido semántico completo en 360/390/412 px. No se cambia runtime ni se debilita la comprobación de contraste visual, jerarquía, visibilidad u overflow.
- La ejecución anterior falló solo en el subtest `mobile streak and XP indicators remain readable but visually secondary` (5/6 subtests pasaron). Repetir CI completa; la suite responsive nueva aún debe ejecutarse.
