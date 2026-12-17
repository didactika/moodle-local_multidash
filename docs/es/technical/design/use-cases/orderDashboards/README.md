---
id: UC-004
name: orderDashboards
title: Ordenar, activar y desactivar los paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Ordenar, activar y desactivar los paneles — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/orderDashboards/README.md) | [Análisis](../../../analysis/use-cases/orderDashboards/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/orderDashboards/README.md) | [Pruebas](../../../implementation/use-cases/orderDashboards/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/orderDashboards/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `move_dashboard::execute` | servicio web | `classes/external/move_dashboard.php:54` |
| `set_enabled::execute` | servicio web | `classes/external/set_enabled.php:54` |
| `manager::move` | servicio | `classes/dashboard/manager.php:157` |
| `store::move` | repositorio | `classes/dashboard/store.php:291` |
| `local/common/dragsort.js` | AMD | `amd/src/local/common/dragsort.js` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_move_dashboard(id, direction)` | el id y los lugares | la primera página de la lista | sin capacidad |
| `local_multidash_set_enabled(id, enabled)` | el id y el estado | la primera página de la lista | sin capacidad |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | actualización (sortorder, enabled) |
