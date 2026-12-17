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
| `observer` | class | `classes/observer.php` | yes |
| Events | definition | `db/events.php` | yes |

## Tests

| Test | Covers | Location |
| --- | --- | --- |
| Observers | main flow | `tests/manager_test.php` |
| Privacy: delete for a user | main flow | `tests/privacy/provider_test.php` |
