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
| Informe | frontera | Recuadros, búsqueda y filas. |
| Servicios de la lista | control | Leen la lista de ámbito `all`. |
| Gestor de paneles | control | Elimina. |
| Panel | entidad | Cualquier panel. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

El informe no se puede ordenar: el orden pertenece a cada lista.
