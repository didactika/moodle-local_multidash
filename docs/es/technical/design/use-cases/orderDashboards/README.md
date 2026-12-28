---
id: UC-004
name: orderDashboards
title: Ordenar los paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Ordenar los paneles — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/orderDashboards/README.md) | [Análisis](../../../analysis/use-cases/orderDashboards/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/orderDashboards/README.md) | [Pruebas](../../../implementation/use-cases/orderDashboards/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/orderDashboards/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `move_dashboard::execute` | servicio web | `classes/external/move_dashboard.php:54` |
| `manager::move` | método | `classes/dashboard/manager.php:157` |
| `store::move` | método | `classes/dashboard/store.php:291` |
| `access::require_order` | método | `classes/access.php:267` |
| `Dashboards` | componente de React | `js/esm/src/Dashboards.tsx:183` |
| `startDrag` | función | `js/esm/src/engine/dragsort.ts:58` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_move_dashboard` | `id`, `places` | primera página de su lista | falta la capacidad; no es el dueño |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | actualización (`sortorder`) |
