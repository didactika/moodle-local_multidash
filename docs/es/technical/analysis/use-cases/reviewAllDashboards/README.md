---
id: UC-011
name: reviewAllDashboards
title: Revisar todos los paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Revisar todos los paneles — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/reviewAllDashboards/README.md) | **Análisis** | [Diseño](../../../design/use-cases/reviewAllDashboards/README.md) | [Implementación](../../../implementation/use-cases/reviewAllDashboards/README.md) | [Pruebas](../../../implementation/use-cases/reviewAllDashboards/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/reviewAllDashboards/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ReviewAllDashboardsView | frontera | El informe con su búsqueda, sus filtros y sus páginas. |
| DashboardController | control | Lee y cambia los paneles tras comprobar quién lo pide. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |
| AudienceRule | entidad | Un destino que puede ver un panel del sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `findMatching` no responde nada y la vista ofrece borrar. |
| A2 | `listDashboards` responde con la página pedida y el total. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

La lista solo lee. Previsualizar (UC-023) y eliminar (UC-017) son casos de uso propios, con sus propios permisos.
