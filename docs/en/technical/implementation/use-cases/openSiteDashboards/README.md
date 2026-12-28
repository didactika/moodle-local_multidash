---
id: UC-019
name: openSiteDashboards
title: Open the dashboards of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Open the dashboards of the site — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openSiteDashboards/README.md) | [Analysis](../../../analysis/use-cases/openSiteDashboards/README.md) | [Design](../../../design/use-cases/openSiteDashboards/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/openSiteDashboards/README.md#tests) |

Design: [README](../../../design/use-cases/openSiteDashboards/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `manage.php` | page | `manage.php:39` | yes |
| `get_dashboards::execute` | web service | `classes/external/get_dashboards.php:62` | yes |
| `dashboard_list::page` | method | `classes/output/dashboard_list.php:63` | yes |
| `store::matching` | method | `classes/dashboard/store.php:109` | yes |
| `fetchPage` | AMD module | `amd/src/list.js:138` | yes |
| `local/list/listing` | AMD module | `amd/src/local/list/listing.js:49` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The list of the site is searched, filtered and paged | main flow, A2 | `tests/external/dashboards_test.php:297` | passing |
| Each row counts its blocks | main flow | `tests/external/dashboards_test.php:380` | passing |
| The list of the site needs its capability | precondition | `tests/external/dashboards_test.php:408` | passing |
| No automated test | A1, A3 |  | not run |
