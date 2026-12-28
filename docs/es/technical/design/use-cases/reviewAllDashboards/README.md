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
| `report.php` | página | `report.php:40` |
| `get_dashboards::execute` | servicio web | `classes/external/get_dashboards.php:62` |
| `dashboard_list::page` | método | `classes/output/dashboard_list.php:63` |
| `store::matching` | método | `classes/dashboard/store.php:109` |
| `Dashboards` | componente de React | `js/esm/src/Dashboards.tsx:43` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_get_dashboards` | `scope` = `all`, `search`, `filter`, `page`, `perpage` | `rows`, `total`, `page`, `counts`, `exportable` | falta `local/multidash:viewothers` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash`, `local_multidash_assign`, `user` | lectura |
