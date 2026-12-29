---
id: UC-019
name: openSiteDashboards
title: Abrir los paneles del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Abrir los paneles del sitio — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openSiteDashboards/README.md) | [Análisis](../../../analysis/use-cases/openSiteDashboards/README.md) | [Diseño](../../../design/use-cases/openSiteDashboards/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/openSiteDashboards/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/openSiteDashboards/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `manage.php` | página | `manage.php:39` | sí |
| `get_dashboards::execute` | servicio web | `classes/external/get_dashboards.php:62` | sí |
| `dashboard_list::page` | método | `classes/output/dashboard_list.php:64` | sí |
| `store::matching` | método | `classes/dashboard/store.php:109` | sí |
| `fetchPage` | módulo AMD | `amd/src/list.js:140` | sí |
| `local/list/listing` | módulo AMD | `amd/src/local/list/listing.js:49` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| La lista del sitio se busca, se filtra y se pagina | flujo principal, A2 | `tests/external/dashboards_test.php:297` | pasa |
| Cada fila cuenta sus bloques | flujo principal | `tests/external/dashboards_test.php:380` | pasa |
| La lista del sitio exige su capacidad | precondición | `tests/external/dashboards_test.php:451` | pasa |
| Sin prueba automática | A1, A3 |  | sin ejecutar |
