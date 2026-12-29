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
| `manage.php` | página | `manage.php:40` | sí |
| `get_dashboards::execute` | servicio web | `classes/external/get_dashboards.php:62` | sí |
| `dashboard_list::page` | método | `classes/output/dashboard_list.php:64` | sí |
| `store::matching` | método | `classes/dashboard/store.php:109` | sí |
| `Dashboards` | componente de React | `js/esm/src/Dashboards.tsx:43` | sí |
| `lib/listing` | módulo | `js/esm/src/lib/listing.ts:37` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| La lista del sitio se busca, se filtra y se pagina | flujo principal, A2 | `tests/external/dashboards_test.php:298` | pasa |
| Cada fila cuenta sus bloques | flujo principal | `tests/external/dashboards_test.php:381` | pasa |
| La lista del sitio exige su capacidad | precondición | `tests/external/dashboards_test.php:452` | pasa |
| Se pide la página que indica la dirección | A2 | `js/esm/tests/Dashboards.test.tsx:100` | pasa |
| La búsqueda empieza cuando se deja de escribir | flujo principal | `js/esm/tests/Dashboards.test.tsx:108` | pasa |
| Sin prueba automática | A1, A3 |  | sin ejecutar |
