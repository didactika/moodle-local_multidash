---
id: UC-019
name: openSiteDashboards
title: Open the dashboards of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Open the dashboards of the site — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openSiteDashboards/README.md) | [Analysis](../../../analysis/use-cases/openSiteDashboards/README.md) | **Design** | [Implementation](../../../implementation/use-cases/openSiteDashboards/README.md) | [Tests](../../../implementation/use-cases/openSiteDashboards/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/openSiteDashboards/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `manage.php` | page | `manage.php:39` |
| `get_dashboards::execute` | web service | `classes/external/get_dashboards.php:62` |
| `dashboard_list::page` | method | `classes/output/dashboard_list.php:63` |
| `store::matching` | method | `classes/dashboard/store.php:109` |
| `fetchPage` | AMD module | `amd/src/list.js:138` |
| `local/list/listing` | AMD module | `amd/src/local/list/listing.js:49` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_get_dashboards` | `scope` = `site`, `search`, `filter`, `page`, `perpage` | `rows`, `total`, `page`, `counts`, `exportable` | no `local/multidash:managesite` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash`, `local_multidash_assign`, `block_instances` | read |
