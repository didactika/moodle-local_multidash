---
id: UC-022
name: foldSection
title: Plegar una sección
status: draft
origin: code
sourceOfTruth: code
---

# UC-022 Plegar una sección — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/foldSection/README.md) | **Análisis** | [Diseño](../../../design/use-cases/foldSection/README.md) | [Implementación](../../../implementation/use-cases/foldSection/README.md) | [Pruebas](../../../implementation/use-cases/foldSection/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/foldSection/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| FoldSectionView | frontera | El panel, con una línea en cada sección. |
| ChoiceController | control | Encuentra los paneles de una persona y conserva lo que elige. |
| Section | entidad | Una fila de 1 a 4 columnas. |
| Choice | entidad | Lo que eligió una persona: el panel en uso, si se conserva y las secciones plegadas. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `updateCollapsed` quita la sección de las plegadas. |
| A2 | `updateCollapsed` falla y la vista muestra el error; la sección queda como está. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Plegar es de la persona, no del panel: no cambia nada para las demás.
