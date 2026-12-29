---
id: UC-012
name: forgetDeletedTargets
title: Forget deleted roles, cohorts and people
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Forget deleted roles, cohorts and people — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/forgetDeletedTargets/README.md) | [Analysis](../../../analysis/use-cases/forgetDeletedTargets/README.md) | [Design](../../../design/use-cases/forgetDeletedTargets/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/forgetDeletedTargets/README.md#tests) |

Design: [README](../../../design/use-cases/forgetDeletedTargets/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `observer::role_deleted` | observer | `classes/observer.php:36` | yes |
| `observer::cohort_deleted` | observer | `classes/observer.php:45` | yes |
| `observer::user_deleted` | observer | `classes/observer.php:54` | yes |
| `assignment_store::delete_target` | method | `classes/audience/assignment_store.php:96` | yes |
| `manager::delete_owned_by` | method | `classes/dashboard/manager.php:233` | yes |
| `dashboard_deleted` | event | `classes/event/dashboard_deleted.php:26` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| Deleted roles, cohorts and people are forgotten | main flow, A1 | `tests/manager_test.php:296` | passing |
| The log of the site is told of each change | RN-018 | `tests/manager_test.php:238` | passing |
