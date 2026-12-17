---
id: UC-003
name: manageDashboards
title: Crear, cambiar y eliminar un panel del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Crear, cambiar y eliminar un panel del sitio — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/manageDashboards/README.md) | [Análisis](../../../analysis/use-cases/manageDashboards/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/manageDashboards/README.md) | [Pruebas](../../../implementation/use-cases/manageDashboards/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/manageDashboards/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `edit.php` | página | `edit.php` |
| `dashboard_form` | formulario | `classes/form/dashboard_form.php:37` |
| `details_form` | formulario dinámico | `classes/form/details_form.php:33` |
| `manager::create` | servicio | `classes/dashboard/manager.php:78` |
| `manager::duplicate` | servicio | `classes/dashboard/manager.php:169` |
| `manager::delete` | servicio | `classes/dashboard/manager.php:199` |
| `block_pages` | servicio | `classes/dashboard/block_pages.php:29` |
| `get_dashboards::execute` | servicio web | `classes/external/get_dashboards.php:62` |
| `dashboard_list::page` | constructor | `classes/output/dashboard_list.php:63` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_get_dashboards(scope, search, filter, page, perpage)` | `site` u `own`, las palabras buscadas, `enabled` o `disabled`, la página y su tamaño | las filas de la página, cuántas coinciden, cuántas coinciden con cada filtro, si la lista tiene algo que descargar y la lista | sin capacidad |
| `local_multidash_duplicate_dashboard(id)` | el id | la primera página de la lista después de la copia | sin capacidad, Panel de Moodle |
| `local_multidash_delete_dashboard(id, scope)` | el id y la lista con la que responder | la primera página de la lista después de la eliminación | sin capacidad, Panel de Moodle |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | inserción, actualización, eliminación |
| `local_multidash_assign` | eliminación (al eliminar) |
| `block_instances`, `block_positions` | inserción (crear, duplicar), eliminación |
| `user_preferences` | eliminación (elecciones de un panel eliminado) |
