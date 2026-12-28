---
id: UC-019
name: openSiteDashboards
title: Abrir los paneles del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Abrir los paneles del sitio — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openSiteDashboards/README.md) | **Análisis** | [Diseño](../../../design/use-cases/openSiteDashboards/README.md) | [Implementación](../../../implementation/use-cases/openSiteDashboards/README.md) | [Pruebas](../../../implementation/use-cases/openSiteDashboards/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/openSiteDashboards/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| OpenSiteDashboardsView | frontera | La lista con su búsqueda, sus filtros y sus páginas. |
| DashboardController | control | Lee y cambia los paneles tras comprobar quién lo pide. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |
| AudienceRule | entidad | Un destino que puede ver un panel del sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `findMatching` no responde nada y la vista ofrece borrar. |
| A2 | `listDashboards` responde con la página pedida y el total. |
| A3 | `findMatching` no responde nada sin búsqueda y la vista ofrece un panel nuevo. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

La búsqueda y los filtros se resuelven donde se guardan los paneles, de modo que solo viaja la página que se muestra. Las tres listas comparten este control.
