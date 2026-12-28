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
| `audience_form::process_dynamic_submission` | form | `classes/form/audience_form.php:109` | yes |
| `manager::assign` | method | `classes/dashboard/manager.php:140` | yes |
| `assignment_store::set` | method | `classes/audience/assignment_store.php:53` | yes |
| `registry::types` | method | `classes/audience/type/registry.php:38` | yes |
| `showModalForm` | AMD module | `amd/src/local/common/modalform.js:59` | yes |
| `dashboard_updated` | event | `classes/event/dashboard_updated.php:26` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The administrator creates a dashboard, edits it and lets everyone see it | main flow, A1 | `tests/behat/dashboards.feature:89` | passing |
| The dashboards available by every kind of audience | RN-003 | `tests/resolver_test.php:45` | passing |
| The standard dashboard is protected | RN-006 | `tests/manager_test.php:119` | passing |
| Only the roles people hold are offered | main flow | `tests/audience/role_test.php:45` | passing |
| The log of the site is told of each change | RN-018 | `tests/manager_test.php:237` | passing |
| No automated test | A2, A3 |  | not run |
