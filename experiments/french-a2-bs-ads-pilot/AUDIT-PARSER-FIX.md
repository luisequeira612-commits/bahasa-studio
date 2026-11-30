# Corrección de cobertura de duplicados

La primera auditoría encontró 479 entradas porque el extractor requería que el ID y el lema usaran el mismo delimitador de comillas.

La unidad francesa A2 U19 V01 usa un ID con comillas simples y un lema con comillas dobles: `fr_a2_u19_v01` / `un panneau d'affichage`.

El extractor ahora admite delimitadores mixtos y contiene una prueba de regresión para este caso. La cobertura esperada del currículo actual es 480 entradas en 40 unidades, con 480 IDs únicos. Se repite la auditoría completa antes de cerrar el piloto.
