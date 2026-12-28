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
| `observer::role_deleted` | observer | `classes/observer.php:36` |
| `observer::cohort_deleted` | observer | `classes/observer.php:45` |
| `observer::user_deleted` | observer | `classes/observer.php:54` |
| `assignment_store::delete_target` | method | `classes/audience/assignment_store.php:96` |
| `manager::delete_owned_by` | method | `classes/dashboard/manager.php:229` |
| `dashboard_deleted` | event | `classes/event/dashboard_deleted.php:26` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `observer::user_deleted(user_deleted $event)` | the event of Moodle | `void` | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_assign` | delete |
| `local_multidash_dash` | delete, for a person |
| `user_preferences` | delete (`local_multidash_current`) |
| Log of the site | create (`dashboard_deleted`) |
