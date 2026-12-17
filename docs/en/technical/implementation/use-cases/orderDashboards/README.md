---
id: UC-004
name: orderDashboards
title: Order, enable and disable the dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Order, enable and disable the dashboards — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/orderDashboards/README.md) | [Analysis](../../../analysis/use-cases/orderDashboards/README.md) | [Design](../../../design/use-cases/orderDashboards/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/orderDashboards/README.md#tests) |

Design: [README](../../../design/use-cases/orderDashboards/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `move_dashboard`, `set_enabled` | web services | `classes/external/` | yes |
| `list_result` | class | `classes/external/list_result.php` | yes |
| `manager::move`, `manager::set_enabled` | methods | `classes/dashboard/manager.php` | yes |
| Drag and keys | AMD | `amd/src/local/common/dragsort.js` | yes |
| List | AMD | `amd/src/list.js`, `amd/src/local/list/view.js` | yes |

## Tests

| Test | Covers | Location |
| --- | --- | --- |
| Move | main flow | `tests/manager_test.php` |
| A manager changes the site list | main flow, A2 | `tests/external/dashboards_test.php` |
| The site list needs managesite | precondition | `tests/external/dashboards_test.php` |
| The administrator orders, disables and deletes dashboards from the list | main flow, A2 | `tests/behat/dashboards.feature` |
