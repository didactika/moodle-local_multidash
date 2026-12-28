---
id: UC-007
name: chooseAudience
title: Choose who sees a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Choose who sees a dashboard — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/chooseAudience/README.md) | [Analysis](../../../analysis/use-cases/chooseAudience/README.md) | **Design** | [Implementation](../../../implementation/use-cases/chooseAudience/README.md) | [Tests](../../../implementation/use-cases/chooseAudience/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/chooseAudience/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `audience_form::process_dynamic_submission` | form | `classes/form/audience_form.php:109` |
| `manager::assign` | method | `classes/dashboard/manager.php:140` |
| `assignment_store::set` | method | `classes/audience/assignment_store.php:53` |
| `registry::types` | method | `classes/audience/type/registry.php:38` |
| `showModalForm` | AMD module | `amd/src/local/common/modalform.js:59` |
| `dashboard_updated` | event | `classes/event/dashboard_updated.php:26` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `audience_form` | `id`, `everyone`, targets of each kind | `nobody` | no `local/multidash:assign`; not a dashboard of the site |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_assign` | delete and create |
| Log of the site | create (`dashboard_updated`) |
