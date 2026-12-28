---
id: UC-004
name: orderDashboards
title: Ordenar los paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Ordenar los paneles — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/orderDashboards/README.md) | **Análisis** | [Diseño](../../../design/use-cases/orderDashboards/README.md) | [Implementación](../../../implementation/use-cases/orderDashboards/README.md) | [Pruebas](../../../implementation/use-cases/orderDashboards/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/orderDashboards/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| OrderDashboardsView | frontera | La lista, con un asa en cada fila. |
| DashboardController | control | Lee y cambia los paneles tras comprobar quién lo pide. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | La vista envía `moveDashboard` con un lugar arriba o abajo. |
| A2 | La vista desactiva las asas; no se envía ningún mensaje. |
| A3 | La vista dibuja de nuevo el orden que conserva `Dashboard`. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Un movimiento se indica como un número de lugares, no como una lista nueva, de modo que dos personas que ordenan a la vez no se deshacen los cambios.
