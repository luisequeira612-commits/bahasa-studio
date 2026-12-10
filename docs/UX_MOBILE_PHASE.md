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


### Regresión y corrección de expectativa semántica — microtarea 112
- La ejecución sobre el HEAD `34f1685` falló en el subtest `mobile streak and XP indicators remain readable but visually secondary`: la expectativa de la prueba pedía `0` a 360 px, pero el DOM conservaba correctamente `0 días`.
- La captura `learning-screen-360.png` muestra que el CSS reduce visualmente el espacio de los indicadores; el contenido semántico completo sigue en el DOM. No se debe confundir el recorte visual con un cambio del texto.
- En el HEAD `746a6d0` la prueba valida `0 días` y `Meta: 0/30 XP` completos en 360/390/412 px. No se modifica runtime ni se debilitan las comprobaciones de jerarquía, accesibilidad, visibilidad u overflow.
- Estado: corrección aplicada; typecheck y Offline quality reports aprobados en el HEAD actual. La regresión completa debe terminar y ejecutar también la nueva prueba responsive antes de fusionar.


## Microtarea 112 — responsive y accesibilidad integrada
**Estado: completada y fusionada en PR #1260.**
- Squash merge en `main`: `fe9c0ea0abfaa4551dc3c3db7b7c5a1733a5c4c4`.
- JavaScript type checks, regresión completa, Phase 4, Phase 5B, E2E real e informes de calidad offline: SUCCESS.
- La corrección de la prueba conserva las etiquetas semánticas completas (`0 días`, `Meta: 0/30 XP`) mientras el CSS limita su espacio visual en móvil. No se modificó runtime.

## Microtarea 113 — consolidación CSS segura de cabecera
**Estado: en curso; rama `ux/topbar-css-consolidation-20261210`.**
- Auditoría identificó un segundo bloque `@media (max-width:380px)` que repetía exactamente reglas ya activas dentro de `@media (max-width:420px)` para logo, isotipo, selector de idioma y nombre del idioma.
- Se elimina únicamente ese bloque redundante; se conservan intactos el primer bloque de 380 px y todas las reglas únicas de layout.
- Se añade E2E para comprobar que los estilos calculados del header son idénticos a 360, 380, 390 y 412 px tras retirar el override duplicado.
- No se modifican markup, navegación, cursos, progreso, persistencia, audio, Service Worker ni fuentes de datos.
- Pendiente: type checks, regresión completa, Phase 5B y comparación de artefactos/capturas antes de fusionar.


## Microtarea 114 — auditoría de cascada compacta (≤380 px)
**Estado: en validación; rama `ux/topbar-override-audit-20261210`.**
- Se detectaron declaraciones en el primer bloque `@media(max-width:380px)` que quedaban sobrescritas por reglas posteriores del mismo breakpoint o por reglas más recientes de `max-width:420px` y microtarea 109.
- Se retiraron únicamente declaraciones redundantes: layout/texto del logo sustituido después, font-size e icono de chip sustituidos después, y min-width/padding/gap del botón de nivel sustituidos después.
- Se conservaron las reglas únicas de padding horizontal, distribución de métricas, mínimo/ancho flexible de chips y flexibilidad de racha/XP.
- Se añadió E2E para proteger los valores calculados efectivos a 360 y 380 px.
- No se modifica markup, JS, navegación, contenido, progreso, persistencia, audio ni Service Worker.
- Pendiente: type checks, regresión completa y comparación visual antes de fusionar.
