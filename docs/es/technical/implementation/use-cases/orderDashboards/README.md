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
| `manager::move` | método | `classes/dashboard/manager.php:166` | sí |
| `store::move` | método | `classes/dashboard/store.php:292` | sí |
| `access::require_order` | método | `classes/access.php:282` | sí |
| `drag` | módulo AMD | `amd/src/list.js:324` | sí |
| `startDrag` | módulo AMD | `amd/src/local/common/dragsort.js:66` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| El administrador ordena, desactiva y elimina paneles desde la lista | flujo principal, A1 | `tests/behat/dashboards.feature:58` | pasa |
| Mover cambia el orden | flujo principal | `tests/manager_test.php:217` | pasa |
| Una persona cambia solo los suyos | RN-007 | `tests/external/dashboards_test.php:82` | pasa |
| Una persona no puede cambiar los paneles de otras | RN-007 | `tests/external/dashboards_test.php:105` | pasa |
| Sin prueba automática | A2, A3 |  | sin ejecutar |
