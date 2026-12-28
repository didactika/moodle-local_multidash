---
id: UC-021
name: rememberChoice
title: Recordar mi elección
status: draft
origin: code
sourceOfTruth: code
---

# UC-021 Recordar mi elección — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/rememberChoice/README.md) | **Análisis** | [Diseño](../../../design/use-cases/rememberChoice/README.md) | [Implementación](../../../implementation/use-cases/rememberChoice/README.md) | [Pruebas](../../../implementation/use-cases/rememberChoice/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/rememberChoice/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| RememberChoiceView | frontera | La casilla del menú. |
| ChoiceController | control | Encuentra los paneles de una persona y conserva lo que elige. |
| Choice | entidad | Lo que eligió una persona: el panel en uso, si se conserva y las secciones plegadas. |
| Settings | entidad | Lo que permite el sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `updateRemember` olvida el panel conservado. |
| A2 | `checkRemembers` o `updateRemember` falla y la vista devuelve la casilla a como estaba. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

El sitio decide si las elecciones se conservan; la persona solo puede decir que no.
