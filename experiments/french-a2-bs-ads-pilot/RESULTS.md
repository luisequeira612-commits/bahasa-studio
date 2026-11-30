# Resultados del piloto

Estado inicial: pendiente de GitHub Actions.

Los resultados definitivos se añadirán después de inspeccionar el último workflow run:
- validación individual: pendiente
- validación oficial de lote: pendiente
- duplicados frente a French A2 U1–U40: pendiente
- tests de calidad: pendiente
- typecheck: pendiente
- reparaciones y reintentos: pendiente
- intervención manual real: registrada en `manual-interventions.json`

No declarar éxito hasta revisar los informes del artefacto y el estado del último commit.


## Primera ejecución completa
- Run: [#46342017161](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46342017161)
- Resultado: **success**.
- Pasos verdes: paquete de investigación, briefs BS-ADS, planner, 10 validaciones individuales, validación oficial del lote, validación general del currículo, pruebas de calidad y typecheck.
- Esta ejecución validó los borradores fuente antes de la normalización exacta del contrato.
- La siguiente ejecución validará las copias normalizadas de los diez contratos y su lote.



## Resultado final — run [#46342372493](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/46342372493)

<badge color="success">CI completo: success</badge>

- 10/10 validaciones individuales: válidas, 0 errores.
- Validación oficial de lote: `valid`, 0 errores de lote; 120 advertencias `VOCAB_RESEARCH_PENDING` (12 por unidad).
- 10/10 sesiones del motor de reparación: válidas; 0 solicitudes y 0 reparaciones necesarias.
- Duplicados: 480 IDs de vocabulario existentes en U1–U40; 0 coincidencias de lema normalizado, 0 duplicados dentro del piloto y 0 colisiones de ID.
- Salida normalizada: 10 unidades, 50 lecciones, 120 candidatos léxicos, 150 ejercicios generales y 248 ejercicios dentro de lecciones (398 en total).
- Cada entrada de vocabulario validada tiene exactamente `id`, `target`, `esp` y `verification`; los ejemplos se conservan dentro de ejercicios.
- 120 candidatos permanecen `not_checked`; no se declara verificación lingüística ni certificación CEFR.
- Evidencia léxica: 7 URLs distintas de Wiktionnaire con CC BY-SA 4.0, nombre de licencia y URL registrados. Referencias gramaticales: CEFR, TV5MONDE y OQLF; licencias `unknown` cuando no se estableció permiso de reutilización.
- BS-ADS produjo 1 paquete de investigación, 1 brief de investigación y 10 briefs de autoría. El paquete de registro encontró 3 fuentes candidatas y realizó 0 solicitudes de red.
- El proveedor de generación de contenido de BS-ADS no fue invocado: las 10 unidades fueron redactadas por el asistente a partir de los briefs. Por tanto, la prueba acredita validación y control estructural, pero todavía no demuestra reducción de trabajo manual de autoría.
- El informe general preexistente del repositorio registra 4 errores y 10 advertencias en pt-BR B1 (referencias de vocabulario no resueltas y advertencias MC); son ajenos a este piloto francés y no se modificaron.
- No se creó PR, no se fusionó ni publicó contenido. La comparación de rama confirma que no se modificó ningún archivo de `languages/fr/curriculum/a2/`.

### Intervenciones y correcciones registradas
1. Ajuste del workflow para el repositorio sin `package-lock.json`.
2. Incorporación del validador oficial de lotes y sus pruebas, ya integrado en main tras #1076.
3. Reactivación del workflow únicamente en la rama experimental, tras la autorización del usuario.
4. Normalización del contrato de vocabulario antes de validar.
5. Corrección del parser de duplicados para admitir delimitadores de comillas mixtos; prueba de regresión para `fr_a2_u19_v01`.
6. No hubo reparaciones de contenido: las propuestas pasaron la validación estructural en el primer intento.

**Conclusión:** BS-ADS ya ayuda a convertir investigación en briefs reproducibles, validar unidades y lotes y detectar colisiones. Su versión actual no genera el contenido de las unidades; para reducir el tiempo de autoría aún hace falta conectar o ejecutar una etapa de generación de contenido, manteniendo revisión lingüística humana.
