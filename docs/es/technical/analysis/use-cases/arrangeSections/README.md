---
id: UC-005
name: arrangeSections
title: Organizar secciones y columnas
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Organizar secciones y columnas — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/arrangeSections/README.md) | **Análisis** | [Diseño](../../../design/use-cases/arrangeSections/README.md) | [Implementación](../../../implementation/use-cases/arrangeSections/README.md) | [Pruebas](../../../implementation/use-cases/arrangeSections/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/arrangeSections/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| Herramientas de edición | frontera | Asas, menú Columnas, Añadir una sección y las líneas entre columnas. |
| Controlador de edición | control | Construye las nuevas secciones y llama al servicio. |
| Disposición | control | Depura las secciones e indica adónde van los bloques. |
| Páginas de bloques | control | Mueve los bloques. |
| Sección | entidad | Una fila de columnas. |
| Bloque | entidad | Un bloque del panel. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

La región de una columna se llama `md-<section>-<a|b|c|d>`, de modo que una sección conserva sus bloques cuando se mueve; solo las regiones que desaparecen hacen que se muevan bloques.
