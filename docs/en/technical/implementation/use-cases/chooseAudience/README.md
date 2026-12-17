---
id: UC-007
name: chooseAudience
title: Choose who sees a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Choose who sees a dashboard — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/chooseAudience/README.md) | [Analysis](../../../analysis/use-cases/chooseAudience/README.md) | [Design](../../../design/use-cases/chooseAudience/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/chooseAudience/README.md#tests) |

Design: [README](../../../design/use-cases/chooseAudience/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `audience_form` | dynamic form | `classes/form/audience_form.php` | yes |
| `audience` | value object | `classes/audience/audience.php` | yes |
| `assignment_store` | class | `classes/audience/assignment_store.php` | yes |
| Kinds of audience | classes | `classes/audience/type/` | yes |
| Dialog | AMD | `amd/src/local/common/modalform.js` | yes |

## Tests

| Test | Covers | Location |
| --- | --- | --- |
| Dashboards by every kind of audience | RN-003 | `tests/resolver_test.php` |
| Core types | main flow | `tests/audience/registry_test.php` |
| The administrator creates a dashboard, edits it and lets everyone see it | main flow, A1 | `tests/behat/dashboards.feature` |
