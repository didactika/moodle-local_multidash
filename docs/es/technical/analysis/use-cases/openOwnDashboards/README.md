---
id: UC-020
name: openOwnDashboards
title: Abrir mis paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Abrir mis paneles — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openOwnDashboards/README.md) | **Análisis** | [Diseño](../../../design/use-cases/openOwnDashboards/README.md) | [Implementación](../../../implementation/use-cases/openOwnDashboards/README.md) | [Pruebas](../../../implementation/use-cases/openOwnDashboards/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/openOwnDashboards/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| OpenOwnDashboardsView | frontera | La lista de la persona. |
| DashboardController | control | Lee y cambia los paneles tras comprobar quién lo pide. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `findOwned` no responde nada y la vista ofrece uno nuevo. |
| A2 | `findOwned` no encuentra nada con la búsqueda y la vista ofrece borrarla. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

No tiene filtro por estado porque un panel personal está siempre activado.
