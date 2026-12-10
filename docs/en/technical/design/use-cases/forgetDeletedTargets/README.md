---
id: UC-012
name: forgetDeletedTargets
title: Forget deleted roles, cohorts and people
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Forget deleted roles, cohorts and people — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/forgetDeletedTargets/README.md) | [Analysis](../../../analysis/use-cases/forgetDeletedTargets/README.md) | **Design** | [Implementation](../../../implementation/use-cases/forgetDeletedTargets/README.md) | [Tests](../../../implementation/use-cases/forgetDeletedTargets/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/forgetDeletedTargets/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `observer::role_deleted` | observer | `classes/observer.php:37` |
| `observer::cohort_deleted` | observer | `classes/observer.php:46` |
| `observer::user_deleted` | observer | `classes/observer.php:55` |
| `assignment_store::delete_target` | repository | `classes/audience/assignment_store.php:97` |
| `manager::delete_owned_by` | service | `classes/dashboard/manager.php:214` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `\core\event\role_deleted`, `cohort_deleted`, `user_deleted` | the id of the target | none | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_assign` | delete |
| `local_multidash_dash` | delete (personal) |
| `block_instances` | delete |
