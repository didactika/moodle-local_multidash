---
id: UC-017
name: deleteDashboard
title: Eliminar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Eliminar un panel — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteDashboard/README.md) | **Análisis** | [Diseño](../../../design/use-cases/deleteDashboard/README.md) | [Implementación](../../../implementation/use-cases/deleteDashboard/README.md) | [Pruebas](../../../implementation/use-cases/deleteDashboard/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/deleteDashboard/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| DeleteDashboardView | frontera | La lista y la pregunta antes de eliminar. |
| DashboardController | control | Lee y cambia los paneles tras comprobar quién lo pide. |
| BlockController | control | Copia, mueve y elimina los bloques de un panel. |
| ChoiceController | control | Encuentra los paneles de una persona y conserva lo que elige. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |
| Block | entidad | Un bloque colocado en una columna o en el cajón de bloques. |
| AudienceRule | entidad | Un destino que puede ver un panel del sitio. |
| Choice | entidad | Lo que eligió una persona: el panel en uso, si se conserva y las secciones plegadas. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | La vista cierra la pregunta; no se envía `deleteDashboard`. |
| A2 | `DashboardController` lo conserva todo y la vista lo indica. |
| A3 | `DashboardController` mantiene la eliminación; no se avisa al propietario y la vista lo indica. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Todo se elimina a la vez, de modo que un fallo deja el panel entero.
