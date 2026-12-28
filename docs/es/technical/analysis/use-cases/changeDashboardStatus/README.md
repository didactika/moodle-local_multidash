---
id: UC-018
name: changeDashboardStatus
title: Activar o desactivar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Activar o desactivar un panel — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/changeDashboardStatus/README.md) | **Análisis** | [Diseño](../../../design/use-cases/changeDashboardStatus/README.md) | [Implementación](../../../implementation/use-cases/changeDashboardStatus/README.md) | [Pruebas](../../../implementation/use-cases/changeDashboardStatus/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/changeDashboardStatus/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ChangeDashboardStatusView | frontera | La lista, con el estado de cada panel. |
| DashboardController | control | Lee y cambia los paneles tras comprobar quién lo pide. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | Los mismos mensajes; `Dashboard` es el estándar. |
| A2 | La vista dibuja el estado que conserva `Dashboard`. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Quien usaba un panel que se desactiva encuentra otro la próxima vez, por la misma regla de siempre (RN-002).
