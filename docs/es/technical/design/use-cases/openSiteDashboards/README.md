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
| `manage.php` | página | `manage.php:40` |
| `get_dashboards::execute` | servicio web | `classes/external/get_dashboards.php:62` |
| `dashboard_list::page` | método | `classes/output/dashboard_list.php:64` |
| `store::matching` | método | `classes/dashboard/store.php:109` |
| `Dashboards` | componente de React | `js/esm/src/Dashboards.tsx:43` |
| `lib/listing` | módulo | `js/esm/src/lib/listing.ts:37` |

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
