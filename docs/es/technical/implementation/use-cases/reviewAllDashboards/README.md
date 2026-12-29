---
id: UC-011
name: reviewAllDashboards
title: Revisar todos los paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Revisar todos los paneles — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/reviewAllDashboards/README.md) | [Análisis](../../../analysis/use-cases/reviewAllDashboards/README.md) | [Diseño](../../../design/use-cases/reviewAllDashboards/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/reviewAllDashboards/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/reviewAllDashboards/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `report.php` | página | `report.php:40` | sí |
| `get_dashboards::execute` | servicio web | `classes/external/get_dashboards.php:62` | sí |
| `dashboard_list::page` | método | `classes/output/dashboard_list.php:64` | sí |
| `store::matching` | método | `classes/dashboard/store.php:109` | sí |
| `Dashboards` | componente de React | `js/esm/src/Dashboards.tsx:43` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Todos los paneles se buscan, se filtran y se paginan | flujo principal, A2 | `tests/external/dashboards_test.php:248` | pasa |
| Cada fila cuenta sus bloques | flujo principal | `tests/external/dashboards_test.php:381` | pasa |
| Se pide la página que indica la dirección | A2 | `js/esm/tests/Dashboards.test.tsx:100` | pasa |
| Primero los paneles del sitio y después los personales, del más reciente al más antiguo | flujo principal | `tests/external/dashboards_test.php:410` | pasa |
| Sin prueba automática | A1 |  | sin ejecutar |
