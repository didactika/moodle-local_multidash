---
id: UC-014
name: createDashboard
title: Crear un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Crear un panel — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/createDashboard/README.md) | **Análisis** | [Diseño](../../../design/use-cases/createDashboard/README.md) | [Implementación](../../../implementation/use-cases/createDashboard/README.md) | [Pruebas](../../../implementation/use-cases/createDashboard/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/createDashboard/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| CreateDashboardView | frontera | El formulario de un panel nuevo. |
| DashboardController | control | Lee y cambia los paneles tras comprobar quién lo pide. |
| BlockController | control | Copia, mueve y elimina los bloques de un panel. |
| ChoiceController | control | Encuentra los paneles de una persona y conserva lo que elige. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |
| Block | entidad | Un bloque colocado en una columna o en el cajón de bloques. |
| Choice | entidad | Lo que eligió una persona: el panel en uso, si se conserva y las secciones plegadas. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | La vista pide el nombre y no envía `createDashboard`. |
| A2 | La vista vuelve a la lista sin enviar nada. |
| A3 | La vista envía `chooseDashboard` a `ChoiceController`. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

El panel y sus bloques se crean a la vez: si uno falla, no queda ninguno.
