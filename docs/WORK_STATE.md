# Guardi — estado de trabajo
Actualizado: 13 dic 2026.

## Estado publicado
- Idiomas disponibles en runtime: pt-BR, en, it y fr, con cursos A1–B2.
- Indonesio (id) está retirado. La PR #1309 ya está fusionada en main; no queda como trabajo pendiente.
- La reducción del shell principal quedó integrada. La última lectura de main registró index.html con 225.154 bytes; no comparar esa cifra con mediciones históricas de ramas distintas sin fijar el mismo commit.

## Trabajo alemán
- PR #1313 está abierta en borrador: integra el currículo alemán A2 ampliado a 40 unidades para una auditoría de inventario.
- El manifiesto A2 declara 40 unidades, ninguna publicada. language-manager mantiene alemán como no disponible.
- La auditoría de texto encontró 1.197 textos A2 únicos: 196 IDs reutilizables del audio existente y 1.001 sin audio reutilizable.
- No se generó ni modificó audio en esa auditoría. La diferencia de inventario explica que la prueba global de integridad de audio falle en esta rama; no debe ocultarse ni resolverse publicando contenido incompleto.
- La PR #1313 no es una PR de publicación y no debe fusionarse en una rama publicable hasta completar la cobertura de audio, validar el contenido y ejecutar CI pertinente.

## Limpieza de indonesio pendiente
- El workflow manual .github/workflows/audio-range-probe.yml aún apunta a un MP3 de audio/id/ que fue eliminado. Retirarlo para evitar una prueba manual obsoleta.
- Pueden quedar menciones históricas o pruebas que comprueban explícitamente que id no está disponible. No borrarlas indiscriminadamente: distinguir documentación histórica y pruebas de retirada de referencias runtime activas.

## Compatibilidad obligatoria
- IndexedDB permanece en v1; no cambiar stores ni esquema.
- Backup JSON permanece en v3; no cambiar su formato ni reinterpretar backups indonesios o sin language como portugués.
- Mantener el funcionamiento offline-first, Service Worker y separación de progreso por idioma.

## Reglas de trabajo
- Gratis, estático, vanilla JavaScript y GitHub Pages; no añadir backend, APIs de pago, cuentas ni dependencias innecesarias.
- Trabajar en microtareas, una PR de implementación activa a la vez. No abrir PR paralelas.
- No trabajar directamente en main. Actualizar documentación cuando cambie el estado real.
- Ejecutar CI completo sobre el HEAD final antes de publicar un idioma.
- En cada entrega distinguir lo probado, lo revisado por lectura y lo pendiente.
