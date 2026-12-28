---
id: UC-001
name: openDashboard
title: Abrir el panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Abrir el panel — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openDashboard/README.md) | **Análisis** | [Diseño](../../../design/use-cases/openDashboard/README.md) | [Implementación](../../../implementation/use-cases/openDashboard/README.md) | [Pruebas](../../../implementation/use-cases/openDashboard/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/openDashboard/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| OpenDashboardView | frontera | La página del panel, con sus secciones, bloques y menú. |
| ChoiceController | control | Encuentra los paneles de una persona y conserva lo que elige. |
| DashboardController | control | Lee y cambia los paneles tras comprobar quién lo pide. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |
| Layout | entidad | Secciones, anchura de la página y cajón de bloques de un panel. |
| AudienceRule | entidad | Un destino que puede ver un panel del sitio. |
| Choice | entidad | Lo que eligió una persona: el panel en uso, si se conserva y las secciones plegadas. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `ChoiceController` no encuentra nada y la vista deja el Área personal estándar. |
| A2 | `Settings` indica que el sitio conserva el Área personal estándar. |
| A3 | `Choice` da a la vista las secciones plegadas. |
| A4 | `ChoiceController` comprueba si el panel pedido está disponible y responde con el actual. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Qué panel encuentra una persona se decide en un solo lugar, `ChoiceController`, venga del Área personal, de la página de inicio o de una dirección antigua.
