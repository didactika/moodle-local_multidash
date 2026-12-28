---
id: UC-011
name: reviewAllDashboards
title: Review all dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Review all dashboards — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/reviewAllDashboards/README.md) | [Analysis](../../../analysis/use-cases/reviewAllDashboards/README.md) | [Design](../../../design/use-cases/reviewAllDashboards/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/reviewAllDashboards/README.md#tests) |

Design: [README](../../../design/use-cases/reviewAllDashboards/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `report.php` | page | `report.php:39` | yes |
| `get_dashboards::execute` | web service | `classes/external/get_dashboards.php:62` | yes |
| `dashboard_list::page` | method | `classes/output/dashboard_list.php:63` | yes |
| `store::matching` | method | `classes/dashboard/store.php:109` | yes |
| `follow` | AMD module | `amd/src/list.js:260` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| Every dashboard is searched, filtered and paged | main flow, A2 | `tests/external/dashboards_test.php:247` | passing |
| Each row counts its blocks | main flow | `tests/external/dashboards_test.php:380` | passing |
| The dashboards of the site come first, then the personal ones, newest first | main flow | `tests/external/dashboards_test.php:409` | passing |
| No automated test | A1 |  | not run |
