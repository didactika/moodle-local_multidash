---
id: UC-004
name: orderDashboards
title: Order the dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Order the dashboards — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/orderDashboards/README.md) | [Analysis](../../../analysis/use-cases/orderDashboards/README.md) | **Design** | [Implementation](../../../implementation/use-cases/orderDashboards/README.md) | [Tests](../../../implementation/use-cases/orderDashboards/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/orderDashboards/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `move_dashboard::execute` | web service | `classes/external/move_dashboard.php:54` |
| `manager::move` | method | `classes/dashboard/manager.php:166` |
| `store::move` | method | `classes/dashboard/store.php:292` |
| `access::require_order` | method | `classes/access.php:282` |
| `Dashboards` | React component | `js/esm/src/Dashboards.tsx:183` |
| `startDrag` | function | `js/esm/src/engine/dragsort.ts:58` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_move_dashboard` | `id`, `places` | first page of its list | no capability; not the owner |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | update (`sortorder`) |
