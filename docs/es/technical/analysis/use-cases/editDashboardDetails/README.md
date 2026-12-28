---
id: UC-015
name: editDashboardDetails
title: Cambiar el nombre y la descripción
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Cambiar el nombre y la descripción — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/editDashboardDetails/README.md) | **Análisis** | [Diseño](../../../design/use-cases/editDashboardDetails/README.md) | [Implementación](../../../implementation/use-cases/editDashboardDetails/README.md) | [Pruebas](../../../implementation/use-cases/editDashboardDetails/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/editDashboardDetails/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| EditDashboardDetailsView | frontera | El diálogo sobre el panel. |
| DashboardController | control | Lee y cambia los paneles tras comprobar quién lo pide. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | La vista pide el nombre; no se envía `updateDetails`. |
| A2 | La vista se cierra sin enviar nada. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

El estado y la audiencia no están aquí: se cambian en la lista (UC-018) y en su propio diálogo (UC-007).
