---
id: UC-008
name: makeOwnDashboard
title: Hacer una copia personal de un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Hacer una copia personal de un panel — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/makeOwnDashboard/README.md) | **Análisis** | [Diseño](../../../design/use-cases/makeOwnDashboard/README.md) | [Implementación](../../../implementation/use-cases/makeOwnDashboard/README.md) | [Pruebas](../../../implementation/use-cases/makeOwnDashboard/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/makeOwnDashboard/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| MakeOwnDashboardView | frontera | El menú del panel y la página de la copia. |
| DashboardController | control | Lee y cambia los paneles tras comprobar quién lo pide. |
| BlockController | control | Copia, mueve y elimina los bloques de un panel. |
| ChoiceController | control | Encuentra los paneles de una persona y conserva lo que elige. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |
| Block | entidad | Un bloque colocado en una columna o en el cajón de bloques. |
| Choice | entidad | Lo que eligió una persona: el panel en uso, si se conserva y las secciones plegadas. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `DashboardController` comprueba que el panel esté disponible antes de `createCopy`. |
| A2 | La vista no envía `chooseDashboard`. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

La copia no sigue al original: los cambios posteriores del panel del sitio no se ven en ella.
