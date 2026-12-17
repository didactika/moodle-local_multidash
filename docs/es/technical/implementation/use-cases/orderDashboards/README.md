---
id: UC-004
name: orderDashboards
title: Ordenar, activar y desactivar los paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Ordenar, activar y desactivar los paneles — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/orderDashboards/README.md) | [Análisis](../../../analysis/use-cases/orderDashboards/README.md) | [Diseño](../../../design/use-cases/orderDashboards/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/orderDashboards/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/orderDashboards/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `move_dashboard`, `set_enabled` | servicios web | `classes/external/` | sí |
| `list_result` | clase | `classes/external/list_result.php` | sí |
| `manager::move`, `manager::set_enabled` | métodos | `classes/dashboard/manager.php` | sí |
| Arrastre y teclas | AMD | `amd/src/local/common/dragsort.js` | sí |
| Lista | AMD | `amd/src/list.js`, `amd/src/local/list/view.js` | sí |

## Pruebas

| Prueba | Cubre | Ubicación |
| --- | --- | --- |
| Mover | flujo principal | `tests/manager_test.php` |
| Un gestor cambia la lista del sitio | flujo principal, A2 | `tests/external/dashboards_test.php` |
| La lista del sitio necesita `managesite` | precondición | `tests/external/dashboards_test.php` |
| El administrador ordena, desactiva y elimina paneles desde la lista | flujo principal, A2 | `tests/behat/dashboards.feature` |
