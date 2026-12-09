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
| `audience_form` | dynamic form | `classes/form/audience_form.php:109` |
| `manager::assign` | service | `classes/dashboard/manager.php:128` |
| `assignment_store::set` | repository | `classes/audience/assignment_store.php:54` |
| `registry::types` | registry | `classes/audience/type/registry.php:39` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `core_form_dynamic_form(\local_multidash\form\audience_form)` | the id and the targets of each kind | the audience | no capability, not a dashboard of the site |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_assign` | delete, insert |
