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
| ArrangeSectionsView | frontera | El panel en modo edición, con las herramientas de cada sección. |
| LayoutController | control | Corrige las secciones e indica adónde van los bloques. |
| BlockController | control | Copia, mueve y elimina los bloques de un panel. |
| Layout | entidad | Secciones, anchura de la página y cajón de bloques de un panel. |
| Section | entidad | Una fila de 1 a 4 columnas. |
| Block | entidad | Un bloque colocado en una columna o en el cajón de bloques. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | La vista desactiva **Añadir una sección**. |
| A2 | La vista pide confirmación y envía `saveSections` sin la sección; `BlockController` mueve sus bloques. |
| A3 | La vista desactiva el botón para quitar. |
| A4 | La vista muestra de nuevo las secciones que conserva `Layout`. |
| A5 | La vista envía `saveSections` como al arrastrar. |
| A6 | La vista envía `saveSections` con `keepgaps` de la `Section`. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Una región lleva el nombre del id de su sección y de su columna, de modo que una sección conserva sus bloques al moverse; solo las regiones que desaparecen hacen que se muevan bloques.
