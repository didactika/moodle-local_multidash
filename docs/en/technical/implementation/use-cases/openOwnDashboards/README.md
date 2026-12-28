---
id: UC-020
name: openOwnDashboards
title: Open my dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Open my dashboards — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openOwnDashboards/README.md) | [Analysis](../../../analysis/use-cases/openOwnDashboards/README.md) | [Design](../../../design/use-cases/openOwnDashboards/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/openOwnDashboards/README.md#tests) |

Design: [README](../../../design/use-cases/openOwnDashboards/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `mine.php` | page | `mine.php:43` | yes |
| `get_dashboards::execute` | web service | `classes/external/get_dashboards.php:62` | yes |
| `store::matching` | method | `classes/dashboard/store.php:109` | yes |
| `Dashboards` | React component | `js/esm/src/Dashboards.tsx:43` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The personal list is searched and paged | main flow | `tests/external/dashboards_test.php:346` | passing |
| A person cannot change the dashboards of others | RN-007 | `tests/external/dashboards_test.php:106` | passing |
| Listing them needs the view capability | main flow | `tests/external/dashboards_test.php:435` | passing |
| No automated test | A1, A2 |  | not run |
