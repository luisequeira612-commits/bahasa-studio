# BS-ADS — Planificador de investigación lingüística

## Objetivo
Convertir objetivos de investigación de fuentes para un idioma en tareas concretas, con dependencias, evidencia requerida, riesgos y límites de aprobación. La planificación es determinista y local.

## Descomposición
1. Definir idioma, variante, nivel y tipos de evidencia.
2. Seleccionar candidatos del registro compartido.
3. Investigar diccionarios, gramáticas y referencias de uso.
4. Investigar corpus, frecuencia y ejemplos paralelos.
5. Revisar la licencia del recurso/dataset exacto, atribución y redistribución.
6. Triangular candidatos con fuentes independientes y registrar desacuerdos.
7. Emitir un paquete reproducible y las brechas pendientes.

Las tareas 3, 4 y 5 pueden avanzar en paralelo tras seleccionar recursos. La triangulación depende de las tres. Las revisiones legales y la triangulación tienen riesgo medio y exigen autorización humana cuando se pretenda aprobar resultados de ese riesgo.

## Condiciones de confianza
- Una fuente sugerida no equivale a una fuente consultada.
- La cobertura multilingüe `mul` no prueba cobertura del idioma o variante solicitados.
- Cada afirmación debe registrar URL exacta, fecha, idioma/variante y alcance de evidencia.
- La independencia entre fuentes no se presume por usar dominios distintos.
- Acceso gratuito no equivale a permiso de extracción, modificación o redistribución.
- Los candidatos permanecen `candidate_unverified` / `not_checked` hasta revisión posterior.
- No se copian definiciones, corpus ni ejemplos protegidos al repositorio.
- La planificación no habilita scraping, red, descargas, ingestión, publicación ni escritura de cursos.

## Pruebas
La regresión `tests/autonomous-core.test.mjs` comprueba la cantidad de tareas, el DAG paralelo, la clasificación de riesgo, la aprobación humana y el modo proposal-only.
