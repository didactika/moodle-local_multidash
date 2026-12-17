---
id: UC-003
name: manageDashboards
title: Create, change and delete a dashboard of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Create, change and delete a dashboard of the site — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/manageDashboards/README.md) | [Analysis](../../../analysis/use-cases/manageDashboards/README.md) | **Design** | [Implementation](../../../implementation/use-cases/manageDashboards/README.md) | [Tests](../../../implementation/use-cases/manageDashboards/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/manageDashboards/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `edit.php` | page | `edit.php` |
| `dashboard_form` | form | `classes/form/dashboard_form.php:37` |
| `details_form` | dynamic form | `classes/form/details_form.php:33` |
| `manager::create` | service | `classes/dashboard/manager.php:78` |
| `manager::duplicate` | service | `classes/dashboard/manager.php:169` |
| `manager::delete` | service | `classes/dashboard/manager.php:199` |
| `block_pages` | service | `classes/dashboard/block_pages.php:29` |
| `get_dashboards::execute` | web service | `classes/external/get_dashboards.php:62` |
| `dashboard_list::page` | builder | `classes/output/dashboard_list.php:63` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_get_dashboards(scope, search, filter, page, perpage)` | `site` or `own`, the words searched for, `enabled` or `disabled`, the page and its size | the rows of the page, how many match, how many match each filter, whether the list has anything to download and the list | no capability |
| `local_multidash_duplicate_dashboard(id)` | the id | the first page of the list after the copy | no capability, Moodle dashboard |
| `local_multidash_delete_dashboard(id, scope)` | the id and the list to answer with | the first page of the list after the deletion | no capability, Moodle dashboard |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | insert, update, delete |
| `local_multidash_assign` | delete (on delete) |
| `block_instances`, `block_positions` | insert (create, duplicate), delete |
| `user_preferences` | delete (choices of a deleted dashboard) |
