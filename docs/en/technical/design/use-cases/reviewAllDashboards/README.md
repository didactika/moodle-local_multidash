---
id: UC-011
name: reviewAllDashboards
title: Review every dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Review every dashboard — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/reviewAllDashboards/README.md) | [Analysis](../../../analysis/use-cases/reviewAllDashboards/README.md) | **Design** | [Implementation](../../../implementation/use-cases/reviewAllDashboards/README.md) | [Tests](../../../implementation/use-cases/reviewAllDashboards/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/reviewAllDashboards/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `report.php` | page | `report.php` |
| `get_dashboards::execute` | web service | `classes/external/get_dashboards.php:62` |
| `dashboard_list` | builder | `classes/output/dashboard_list.php` |
| `delete_dashboard::execute` | web service | `classes/external/delete_dashboard.php:55` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_get_dashboards(scope, search, filter, page, perpage)` | `all`, the words searched for, `site` or `own`, the page and its size | the rows of the page, how many match, how many match each filter and the list | no capability |
| `local_multidash_delete_dashboard(id, scope)` | the id, `all` | the first page of the list | no capability, Moodle dashboard |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | read, delete |
| `block_instances` | delete |
