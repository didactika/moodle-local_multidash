---
id: UC-004
name: orderDashboards
title: Ordenar los paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Ordenar los paneles — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/orderDashboards/README.md) | [Análisis](../../../analysis/use-cases/orderDashboards/README.md) | [Diseño](../../../design/use-cases/orderDashboards/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/orderDashboards/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/orderDashboards/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `move_dashboard::execute` | servicio web | `classes/external/move_dashboard.php:54` | sí |
| `manager::move` | método | `classes/dashboard/manager.php:157` | sí |
| `store::move` | método | `classes/dashboard/store.php:291` | sí |
| `access::require_order` | método | `classes/access.php:267` | sí |
| `Dashboards` | componente de React | `js/esm/src/Dashboards.tsx:183` | sí |
| `startDrag` | función | `js/esm/src/engine/dragsort.ts:58` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| El administrador ordena, desactiva y elimina paneles desde la lista | flujo principal, A1 | `tests/behat/dashboards.feature:58` | pasa |
| Mover cambia el orden | flujo principal | `tests/manager_test.php:218` | pasa |
| Una persona cambia solo los suyos | RN-007 | `tests/external/dashboards_test.php:83` | pasa |
| Una persona no puede cambiar los paneles de otras | RN-007 | `tests/external/dashboards_test.php:106` | pasa |
| Un cambio que falla se avisa y la lista queda como estaba | A3 | `js/esm/tests/Dashboards.test.tsx:194` | pasa |
| Sin prueba automática | A2 |  | sin ejecutar |
