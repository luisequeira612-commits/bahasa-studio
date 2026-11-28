---
name: bahasa-studio
description: Flujo de trabajo para modificar la app Bahasa Studio (idiomas estilo Duolingo): cambios en código, currículo y diseño, con reglas de calidad, Git, escalabilidad, ahorro de tokens y verificación sin hablante nativo.
---

# Skill: trabajar en Bahasa Studio

## Cuándo usar este skill
Cualquier tarea sobre el repo: lecciones nuevas, correcciones de vocabulario, cambios de interfaz, scripts de auditoría, tutor, estadísticas, repaso o preparación para más idiomas.

## Procedimiento
1. Lee AGENTS.md, MEMORY.md, docs/WORK_STATE.md y este SKILL.md; después abre solo los archivos relacionados con la tarea.
2. Comprueba en WORK_STATE la fase activa, dependencias, PR abierta y archivos reservados. Resume el alcance y respeta las decisiones explícitas más recientes del dueño.
3. El dueño autorizó completar las fases restantes de la hoja de ruta, una PR de implementación a la vez. No abras PR paralelas ni amplíes el alcance. Si otra IA tiene archivos reservados, no los edites ni hagas push sobre ellos.
4. Haz el cambio más pequeño que cumpla el objetivo.
5. Verifica: que la app cargue, que funcione offline, que IndexedDB y el backup v3 no cambien, y que el CI pase, según corresponda.
6. Toda PR debe indicar qué cambió, archivos, pruebas, riesgos y contratos compartidos afectados.
7. Actualiza MEMORY.md y docs/WORK_STATE.md cuando cambie el estado del trabajo, dentro del mismo PR/cambio documental.
8. Comprueba CI del último commit y revisiones/comentarios. El dueño autorizó fusionar las PR de esta hoja de ruta cuando todos los checks estén verdes y no haya bloqueos; no pidas autorización individual. Respeta cualquier restricción específica posterior.

## Reglas para lecciones nuevas
- Vocabulario básico y de alta frecuencia primero; repetirlo en distintos contextos dentro de la unidad.
- Explicaciones cortas, en español, con ejemplos simples y su traducción.
- Estados de verificación: "verified_primary" solo lo marco yo; "cross_checked" si 2+ fuentes secundarias independientes coinciden (anotar fuentes en el tracker); "not_checked" para lo demás.
- No hay hablante nativo ni garantía de que KBBI funcione: si una fuente falla, usa otras, deja el estado que corresponda y sigue adelante. No detengas el trabajo.
- Ante la duda, elige la forma más simple y común, y avísame.
- Formato compatible con lo que ya lee IndexedDB; no cambiar el esquema.
- Contenido separado del código, organizado por idioma, nivel y unidad.

## Regla didáctica obligatoria A1–B2
- Cada unidad oficial de A1, A2, B1 y B2 debe tener 5–6 lecciones didácticas explícitas.
- No contar ejercicios, bloques de vocabulario generados automáticamente ni repasos activos genéricos como sustitutos de lecciones diseñadas.
- Distribuir el vocabulario nuevo y recuperarlo de forma espaciada en contextos/actividades distintos.
- La auditoría debe distinguir lecciones explícitas, bloques derivados, relleno automático y total runtime. Las pruebas deben bloquear unidades con menos de 5 o más de 6 lecciones explícitas una vez completada la migración; mientras tanto, reportar las brechas sin ocultarlas.
- No añadir contenido artificial ni vocabulario/ejemplos no aprobados para inflar el recuento.

## Reglas para interfaz
- Estilo Duolingo, móvil-first y en español. La paleta vigente de Aprender es azul/blanco (`#0067C6`) desde la Fase 5B aprobada; no revertirla a rojo sin una nueva decisión del dueño. La bandera de Indonesia conserva su rojo cultural.
- Sin animaciones ni efectos pesados: el teléfono es de gama media.
- Mantener barra inferior y barra superior (racha y XP).

## Reglas de escalabilidad
- Todo debe seguir siendo estático, offline y gratis: cero backend, cero cuentas, cero costos.
- No agregar nada que obligue a otra persona a crear cuentas o pagar.
- La secuencia curricular aprobada es: pt-BR → en → it → fr → de → nl → ru → ko → ja. Indonesio (id) es el curso existente, no un idioma nuevo en esa cola. Completar A1–B2 antes de empezar el siguiente.
- Completar A1, A2, B1 y B2 de un idioma antes de comenzar el siguiente. Consultar docs/WORK_STATE.md para el estado de la cola y LanguageManager para disponibilidad real; pt-BR, en e id están disponibles en main al 28 nov 2026.
- Los códigos del LanguageManager son catálogo técnico; no habilitar un idioma sin contenido completo y pruebas. En main al 28 nov 2026 están disponibles pt-BR, en e id; comprueba siempre el runtime antes de afirmarlo.
- Mantener UI, navegación y explicaciones en español; todo código y datos nuevos deben ser independientes del idioma.
- Preservar IndexedDB v1 y backup JSON v3 mediante compatibilidad y pruebas; no hacer migraciones destructivas.
- No añadir dependencias, backend ni servicios de pago.

## Ahorro de tokens
- No explorar todo el repo; buscar por nombre o texto antes de abrir archivos completos.
- No releer archivos ya leídos en la misma tarea.
- Mantener MEMORY.md corto: resumir etapas terminadas en 1–2 líneas.

## Qué NO hacer
- No fusionar con CI fallido o pendiente ni con revisiones, comentarios o problemas sin resolver.
- Dependencias nuevas sin aprobación.
- Marcar vocabulario como "verified_primary" (solo lo hace el dueño).
- Detener el proyecto o bloquear un PR solo porque KBBI falló o no hay validación nativa.
- Añadir cuentas, backend, vidas, anuncios o funciones sociales.
- Dar por terminado un PR que no actualizó MEMORY.md.
- Afirmar que algo está probado si solo lo leíste.

## Formato de respuesta
Resultado primero. Breve. En español. Indica qué quedó probado, qué no, cuántos términos quedaron en cada estado de verificación y qué sigue.