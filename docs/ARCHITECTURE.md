# Guardi — arquitectura objetivo

**Estado:** decisión aprobada el 25 de diciembre de 2026. Describe el objetivo de migración, no el comportamiento ya desplegado.

## Principios
1. Priorizar simplicidad, fiabilidad, bajo consumo y mantenimiento a largo plazo.
2. La experiencia de aprendizaje requiere Internet para cargar cursos y contenido. El estudio completamente offline deja de ser un requisito soportado.
3. Eliminar el requisito offline no significa eliminar la persistencia local: progreso, historial y preferencias deben sobrevivir al cierre de la app.
4. No introducir backend, cuentas ni sincronización multidispositivo sin una decisión independiente.
5. Migrar por fases pequeñas, verificables y reversibles. No reescribir módulos sanos por estética.
6. Elegir tecnologías por necesidad demostrada, no por moda.

## Tecnologías

### Web y lógica compartida
- Mantener la versión web durante la transición.
- Migrar JavaScript a TypeScript gradualmente, empezando por contratos y módulos aislados.
- Mantener interfaz y lógica de cursos en TypeScript mientras sea la opción más sencilla y compartible.
- No añadir un framework de interfaz sin necesidad concreta.

### Android
- Evaluar Capacitor como contenedor Android para reutilizar la aplicación web.
- Usar Kotlin para integraciones nativas necesarias, inicialmente Android Text-to-Speech, detección de motores/voces y acceso a ajustes.
- Guardi no puede instalar silenciosamente paquetes de voz del sistema; Android y el motor TTS controlan esa instalación.
- La distribución inicial puede ser APK. Publicar en tiendas requiere decisión aparte.

### Rust
- Rust no será una reescritura general ni una dependencia inicial.
- Solo se incorporará en un componente aislado si mediciones reproducibles demuestran un cuello de botella o una ventaja clara que compense FFI, compilación y mantenimiento.
- Preferir TypeScript o Kotlin cuando resuelvan el problema con menos complejidad.

## Política de conectividad

### Requerido
- Conexión para cargar y actualizar cursos y recursos remotos.
- Estados de carga, errores de red, timeout y reintento claros.
- No descargar masivamente cursos o audio para habilitar estudio offline.

### Se conserva
- IndexedDB para progreso, historial y datos persistentes del usuario.
- Preferencias y ajustes locales.
- Caché pequeña y acotada para rendimiento y actualización, no como promesa de disponibilidad offline.
- Exportación e importación de copias de progreso JSON v3 mientras siga vigente.

### Fuera del objetivo
- Garantizar cursos o ejercicios sin conexión.
- Precargar currículos completos o bibliotecas de audio para estudio offline.
- Cuentas, backend y sincronización entre dispositivos sin aprobación y diseño independientes.

## Persistencia y compatibilidad
- Preservar IndexedDB v1 durante las fases iniciales; cualquier cambio de esquema exige migración explícita y pruebas.
- Preservar el contrato JSON v3 hasta que exista una propuesta compatible y aprobada.
- No borrar ni reinicializar progreso al retirar cachés o Service Worker.
- Eliminar únicamente datos temporales de caché identificados; nunca tratar progreso, historial o preferencias como caché descartable.
- Probar exportación y restauración antes de cualquier cambio de almacenamiento.

## Service Worker y caché
- El Service Worker actual contiene precarga extensa de shell, currículos y audio, además de lógica de caché de audio.
- Reducirlo o retirarlo de forma controlada según las necesidades de instalación y actualización de la versión web.
- No eliminarlo hasta verificar qué funciones PWA dependen de él.
- No cachear currículos completos ni audios con el propósito de habilitar estudio offline.
- Toda caché restante tendrá límites, versionado, invalidación y recuperación definidos.

## Calidad y aceptación
- Pruebas de carga de cursos, persistencia, restauración y estados de red.
- Probar conexión normal/lenta, desconexión durante carga, recuperación y actualización de contenido.
- Las pruebas no exigirán que una lección completa funcione offline.
- Sí exigirán que el progreso guardado sobreviva a cerrar/reabrir y actualizar la app.
- Activar TypeScript estricto gradualmente por módulos, no mediante un cambio masivo.
- No afirmar pruebas ejecutadas ni validación visual Android sin haberlas realizado.
- CI verde en el HEAD exacto antes de fusionar cada PR.

## Decisiones abiertas
- Cuentas y sincronización remota: no aprobadas.
- Continuidad de la PWA instalable: evaluar según compatibilidad y coste.
- Hosting/CDN: conservar el alojamiento estático mientras sea suficiente.
- Uso de Rust: requiere benchmark y propuesta concreta.
