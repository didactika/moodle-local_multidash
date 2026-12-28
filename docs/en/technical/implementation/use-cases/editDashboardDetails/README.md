---
id: UC-015
name: editDashboardDetails
title: Change the name and the description
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Change the name and the description — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/editDashboardDetails/README.md) | [Analysis](../../../analysis/use-cases/editDashboardDetails/README.md) | [Design](../../../design/use-cases/editDashboardDetails/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/editDashboardDetails/README.md#tests) |

Design: [README](../../../design/use-cases/editDashboardDetails/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `details_form::process_dynamic_submission` | form | `classes/form/details_form.php:93` | yes |
| `details_form::validation` | method | `classes/form/details_form.php:64` | yes |
| `manager::update` | method | `classes/dashboard/manager.php:108` | yes |
| `store::update` | method | `classes/dashboard/store.php:266` | yes |
| `showModalForm` | AMD module | `amd/src/local/common/modalform.js:59` | yes |
| `dashboard_updated` | event | `classes/event/dashboard_updated.php:26` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The name and the description are changed in a dialog on the dashboard | main flow | `tests/behat/dashboards.feature:106` | passing |
| The log of the site is told of each change | RN-018 | `tests/manager_test.php:237` | passing |
| No automated test | A1, A2 |  | not run |
