---
id: UC-011
name: reviewAllDashboards
title: Revisar todos los paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Revisar todos los paneles — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/reviewAllDashboards/README.md) | [Análisis](../../../analysis/use-cases/reviewAllDashboards/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/reviewAllDashboards/README.md) | [Pruebas](../../../implementation/use-cases/reviewAllDashboards/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/reviewAllDashboards/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `report.php` | página | `report.php` |
| `get_dashboards::execute` | servicio web | `classes/external/get_dashboards.php:62` |
| `dashboard_list` | constructor | `classes/output/dashboard_list.php` |
| `delete_dashboard::execute` | servicio web | `classes/external/delete_dashboard.php:55` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_get_dashboards(scope, search, filter, page, perpage)` | `all`, las palabras buscadas, `site` u `own`, la página y su tamaño | las filas de la página, cuántas coinciden, cuántas coinciden con cada filtro y la lista | sin capacidad |
| `local_multidash_delete_dashboard(id, scope)` | el id, `all` | la primera página de la lista | sin capacidad, Panel de Moodle |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | lectura, eliminación |
| `block_instances` | eliminación |
