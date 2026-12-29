---
id: UC-011
name: reviewAllDashboards
title: Review all dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Review all dashboards — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/reviewAllDashboards/README.md) | [Analysis](../../../analysis/use-cases/reviewAllDashboards/README.md) | **Design** | [Implementation](../../../implementation/use-cases/reviewAllDashboards/README.md) | [Tests](../../../implementation/use-cases/reviewAllDashboards/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/reviewAllDashboards/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `report.php` | page | `report.php:40` |
| `get_dashboards::execute` | web service | `classes/external/get_dashboards.php:62` |
| `dashboard_list::page` | method | `classes/output/dashboard_list.php:64` |
| `store::matching` | method | `classes/dashboard/store.php:109` |
| `Dashboards` | React component | `js/esm/src/Dashboards.tsx:43` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_get_dashboards` | `scope` = `all`, `search`, `filter`, `page`, `perpage` | `rows`, `total`, `page`, `counts`, `exportable` | no `local/multidash:viewothers` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash`, `local_multidash_assign`, `user` | read |
