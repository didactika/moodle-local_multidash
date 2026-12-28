---
id: UC-015
name: editDashboardDetails
title: Change the name and the description
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Change the name and the description — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/editDashboardDetails/README.md) | [Analysis](../../../analysis/use-cases/editDashboardDetails/README.md) | **Design** | [Implementation](../../../implementation/use-cases/editDashboardDetails/README.md) | [Tests](../../../implementation/use-cases/editDashboardDetails/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/editDashboardDetails/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `details_form::process_dynamic_submission` | form | `classes/form/details_form.php:93` |
| `details_form::validation` | method | `classes/form/details_form.php:64` |
| `manager::update` | method | `classes/dashboard/manager.php:108` |
| `store::update` | method | `classes/dashboard/store.php:266` |
| `showModalForm` | AMD module | `amd/src/local/common/modalform.js:59` |
| `dashboard_updated` | event | `classes/event/dashboard_updated.php:26` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `details_form` | `id`, `name`, `description` | `name`, `description` | no capability; name required |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | update (`name`, `description`, `descriptionformat`) |
| Log of the site | create (`dashboard_updated`) |
