---
id: UC-019
name: openSiteDashboards
title: Abrir los paneles del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Abrir los paneles del sitio — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openSiteDashboards/README.md) | [Análisis](../../../analysis/use-cases/openSiteDashboards/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/openSiteDashboards/README.md) | [Pruebas](../../../implementation/use-cases/openSiteDashboards/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/openSiteDashboards/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `manage.php` | página | `manage.php:39` |
| `get_dashboards::execute` | servicio web | `classes/external/get_dashboards.php:62` |
| `dashboard_list::page` | método | `classes/output/dashboard_list.php:63` |
| `store::matching` | método | `classes/dashboard/store.php:109` |
| `fetchPage` | módulo AMD | `amd/src/list.js:138` |
| `local/list/listing` | módulo AMD | `amd/src/local/list/listing.js:49` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_get_dashboards` | `scope` = `site`, `search`, `filter`, `page`, `perpage` | `rows`, `total`, `page`, `counts`, `exportable` | falta `local/multidash:managesite` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash`, `local_multidash_assign`, `block_instances` | lectura |
