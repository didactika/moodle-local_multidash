---
id: UC-003
name: manageDashboards
title: Create, change and delete a dashboard of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Create, change and delete a dashboard of the site — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/manageDashboards/README.md) | [Analysis](../../../analysis/use-cases/manageDashboards/README.md) | [Design](../../../design/use-cases/manageDashboards/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/manageDashboards/README.md#tests) |

Design: [README](../../../design/use-cases/manageDashboards/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `manager` | class | `classes/dashboard/manager.php` | yes |
| `store` | class | `classes/dashboard/store.php` | yes |
| `block_pages` | class | `classes/dashboard/block_pages.php` | yes |
| `dashboard_form`, `details_form` | forms | `classes/form/` | yes |
| `duplicate_dashboard`, `delete_dashboard` | web services | `classes/external/` | yes |
| New dashboard page | page | `edit.php` | yes |
| List | AMD | `amd/src/list/index.js` | yes |

## Tests

| Test | Covers | Location |
| --- | --- | --- |
| Create from the standard dashboard | main flow | `tests/manager_test.php` |
| Duplicate | A3, RN-008 | `tests/manager_test.php` |
| Delete | A4, RN-009 | `tests/manager_test.php` |
| The standard dashboard | A5, RN-006 | `tests/manager_test.php` |
| The administrator creates a dashboard, edits it and lets everyone see it | main flow | `tests/behat/dashboards.feature` |
| The name and the description are changed in a dialog | A2 | `tests/behat/dashboards.feature` |
