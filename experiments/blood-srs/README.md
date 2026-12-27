# Experimento aislado: SRS de Guardi en Blood

**Estado:** compilación WASM y paridad funcional aprobadas; no integrado en Guardi.  
**Rama:** `experiment/blood-srs`  
**Blood:** `0.0.25` (pre-alpha)  
**Target:** `wasm32-unknown-unknown`  
**Build:** `cdylib`, `--opt 3`, memoria exportada  
**CI:** [ejecución verificada](https://github.com/luisequeira612-commits/bahasa-studio/actions/runs/52141916008)

## Alcance del port

Blood contiene transformaciones puras de SRS. JavaScript sigue siendo responsable de IndexedDB, validación del vocabulario, adaptación de palabras, aliases/IDs legacy, deduplicación por texto, sesiones y UI.

Funciones portadas:

- `merge(records, wordId)`: combina snapshots, elimina registros repetidos, selecciona el estado más reciente y agrega contadores.
- `normalizeSrsCount()`, `updateLatestSrsQuality()` y `earliestValidTimestamp()`.
- El algoritmo de `recordAttempt()`, incluida la regla de refuerzo exitoso antes de 12 horas.
- La transformación de marcado de `markForReview()`. La validación de que la palabra exista y la persistencia siguen en JavaScript.
- Elegibilidad y orden de `getDueItems()`: prioridad de guardados, dificultad, factor de esfuerzo y fecha. La deduplicación lingüística y resolución de IDs siguen en JavaScript.

Para conservar el reloj original, el adaptador entrega explícitamente `initialNextReview`, `now` y `nextReviewNow`; así no se fusionan las distintas lecturas de `Date.now()`.

**No se modificaron** el esquema IndexedDB v1, el formato de backup JSON v3, la aplicación publicada ni `main`.

## Interfaz WASM

`src/srs.blood` expone `srs_run`, que recibe y devuelve JSON UTF-8 mediante slices WASM. `web/bridge.cjs` usa los exports `memory`, `blood_alloc` y `blood_free` para pasar las entradas y recoger las salidas.

El puente JSON es deliberadamente sencillo para validar primero la paridad. También introduce serialización, parseo, asignaciones y cruce JS/WASM en cada llamada; esos costes forman parte de las mediciones de extremo a extremo.

## Reproducir

Desde `experiments/blood-srs/`, con Blood v0.0.25, Clang y LLD instalados:

```sh
blood check
blood test
```

Para compilar el módulo optimizado, configura `BLOOD_CC` y un `BLOOD_WASM_LD` que añada `--export-memory` al invocar `wasm-ld`, como hace el workflow:

```sh
blood build srs.main --target wasm32-unknown-unknown --emit cdylib --opt 3 -o out/srs.wasm
```

Después:

```sh
node --test tests/run-parity.cjs
node --expose-gc benchmarks/run-benchmark.cjs benchmarks/results.json
```

El workflow `.github/workflows/blood-srs.yml` automatiza instalación fijada, `blood check`, pruebas Blood, build optimizado, paridad JS/WASM, benchmark y subida del artefacto.

## Verificación

En la ejecución CI enlazada:

- Blood: **10 pruebas aprobadas**, 0 fallidas.
- Paridad JavaScript/WASM: **7 pruebas aprobadas**, 0 fallidas.
- Build WASM optimizado: correcto.
- Artefacto WASM y resultados de benchmark: subidos correctamente.

Las pruebas de paridad cargan los módulos JS actuales y extraen los cuerpos originales de `recordAttempt()`, `markForReview()` y el bloque de filtro/orden de `getDueItems()` desde `index.html`. Se comparan las salidas para entradas iguales, incluyendo duplicados, valores vacíos, timestamps inválidos, el límite exacto de 12 horas, reloj hacia atrás y calificaciones no numéricas.

## Benchmark

Entorno: GitHub Actions, Ubuntu 24.04, Node v22.23.5, x64, Blood 0.0.25, Clang 18.1.3 y LLD 18.1.3. Blood se compiló con `--opt 3`. Se usó la mediana de 7 muestras para 1.500 iteraciones en operaciones síncronas y 5 muestras de 300 iteraciones para las operaciones JS asíncronas.

Los tiempos Blood incluyen el puente JSON, asignación y cruce WASM; los tiempos JS llaman directamente a la función original. Por eso miden el coste real de esta integración, no una comparación aislada de instrucciones de CPU.

| Operación | JavaScript | Blood + puente | Blood / JS |
|---|---:|---:|---:|
| merge | 5.523 µs | 19.756 µs | 3.58× |
| normalize count | 0.185 µs | 1.640 µs | 8.86× |
| earliest timestamp | 0.495 µs | 1.802 µs | 3.64× |
| update latest quality | 0.647 µs | 4.531 µs | 7.00× |
| recordAttempt | 4.271 µs | 13.608 µs | 3.19× |
| markForReview | 5.668 µs | 6.085 µs | 1.07× |
| due items | 1.620 µs | 51.014 µs | 31.49× |

### Tamaño y memoria

| Métrica | JavaScript SRS | Blood WASM + puente |
|---|---:|---:|
| Tamaño bruto | 8.483 bytes | 243.591 bytes |
| Tamaño gzip | 2.049 bytes | 92.965 bytes |

- Instanciación WASM medida: **1.175 ms**.
- Memoria lineal reservada por WASM: **2.162.688 bytes**.
- Heap del proceso Node después de GC: **5.245.968 bytes**.
- Cambio de heap Node después de 10.000 llamadas Blood y GC: **+10.464 bytes**.

Las cifras de memoria no son equivalentes: la memoria lineal WASM es capacidad reservada y el heap Node es el uso del proceso completo. El tamaño JS corresponde solo a la lógica SRS medida, no a toda la aplicación.

Los resultados completos están en [`benchmarks/results.json`](./benchmarks/results.json).

## Conclusión

Blood **sí pudo compilar y ejecutar** este port a WASM, y las salidas probadas coinciden con las del JavaScript original. Sin embargo, con el puente JSON actual, Blood fue más lento en todas las operaciones medidas y el paquete comprimido resultó unas **45 veces mayor** que la lógica JS medida. La diferencia más grande apareció en la selección de repasos.

Por ahora, el resultado **no justifica reemplazar el SRS JavaScript de Guardi**. Si se quiere profundizar, el siguiente experimento útil sería una ABI tipada o procesamiento por lotes para reducir el coste de serialización; habría que medirla de nuevo antes de considerar cualquier integración.

No se encontró un módulo SRS equivalente en la rama experimental Rust existente, así que no se inventó una comparación Rust. Tampoco se midió en Android: estos números son de Node x64 en CI y no representan el rendimiento del teléfono.
