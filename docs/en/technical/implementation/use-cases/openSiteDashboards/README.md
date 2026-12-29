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
| `manage.php` | page | `manage.php:40` | yes |
| `get_dashboards::execute` | web service | `classes/external/get_dashboards.php:62` | yes |
| `dashboard_list::page` | method | `classes/output/dashboard_list.php:64` | yes |
| `store::matching` | method | `classes/dashboard/store.php:109` | yes |
| `Dashboards` | React component | `js/esm/src/Dashboards.tsx:43` | yes |
| `lib/listing` | module | `js/esm/src/lib/listing.ts:37` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The list of the site is searched, filtered and paged | main flow, A2 | `tests/external/dashboards_test.php:298` | passing |
| Each row counts its blocks | main flow | `tests/external/dashboards_test.php:381` | passing |
| The list of the site needs its capability | precondition | `tests/external/dashboards_test.php:452` | passing |
| The page named in the address is asked for | A2 | `js/esm/tests/Dashboards.test.tsx:100` | passing |
| The search starts once the typing stops | main flow | `js/esm/tests/Dashboards.test.tsx:108` | passing |
| No automated test | A1, A3 |  | not run |
