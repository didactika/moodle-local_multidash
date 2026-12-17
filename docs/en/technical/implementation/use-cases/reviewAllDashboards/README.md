---
id: UC-011
name: reviewAllDashboards
title: Review every dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Review every dashboard — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/reviewAllDashboards/README.md) | [Analysis](../../../analysis/use-cases/reviewAllDashboards/README.md) | [Design](../../../design/use-cases/reviewAllDashboards/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/reviewAllDashboards/README.md#tests) |

Design: [README](../../../design/use-cases/reviewAllDashboards/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| Report page | page | `report.php` | yes |
| `dashboard_list` | class | `classes/output/dashboard_list.php` | yes |
| `get_dashboards`, `delete_dashboard` | web services | `classes/external/` | yes |
| List | AMD | `amd/src/list.js`, `amd/src/local/list/` | yes |

## Tests

| Test | Covers | Location |
| --- | --- | --- |
| A manager changes the site list | main flow | `tests/external/dashboards_test.php` |
| Delete | A1 | `tests/manager_test.php` |
| Seeing others deletes nothing without managing the site | A1, RN-007 | `tests/external/dashboards_test.php` |
