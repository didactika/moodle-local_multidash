---
id: UC-020
name: openOwnDashboards
title: Open my dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Open my dashboards — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openOwnDashboards/README.md) | [Analysis](../../../analysis/use-cases/openOwnDashboards/README.md) | **Design** | [Implementation](../../../implementation/use-cases/openOwnDashboards/README.md) | [Tests](../../../implementation/use-cases/openOwnDashboards/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/openOwnDashboards/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `mine.php` | page | `mine.php:43` |
| `get_dashboards::execute` | web service | `classes/external/get_dashboards.php:62` |
| `store::matching` | method | `classes/dashboard/store.php:109` |
| `Dashboards` | React component | `js/esm/src/Dashboards.tsx:43` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_get_dashboards` | `scope` = `own`, `search`, `page`, `perpage` | `rows`, `total`, `page`, `counts`, `exportable` | no `local/multidash:manageown` or `local/multidash:view` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash`, `block_instances` | read |
