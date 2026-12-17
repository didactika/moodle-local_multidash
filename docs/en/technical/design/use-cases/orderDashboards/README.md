---
id: UC-004
name: orderDashboards
title: Order, enable and disable the dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Order, enable and disable the dashboards — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/orderDashboards/README.md) | [Analysis](../../../analysis/use-cases/orderDashboards/README.md) | **Design** | [Implementation](../../../implementation/use-cases/orderDashboards/README.md) | [Tests](../../../implementation/use-cases/orderDashboards/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/orderDashboards/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `move_dashboard::execute` | web service | `classes/external/move_dashboard.php:54` |
| `set_enabled::execute` | web service | `classes/external/set_enabled.php:54` |
| `manager::move` | service | `classes/dashboard/manager.php:157` |
| `store::move` | repository | `classes/dashboard/store.php:291` |
| `local/common/dragsort.js` | AMD | `amd/src/local/common/dragsort.js` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_move_dashboard(id, direction)` | the id and the places | the first page of the list | no capability |
| `local_multidash_set_enabled(id, enabled)` | the id and the status | the first page of the list | no capability |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | update (sortorder, enabled) |
