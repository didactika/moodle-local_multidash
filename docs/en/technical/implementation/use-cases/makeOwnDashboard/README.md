---
id: UC-008
name: makeOwnDashboard
title: Make a personal copy of a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Make a personal copy of a dashboard — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/makeOwnDashboard/README.md) | [Analysis](../../../analysis/use-cases/makeOwnDashboard/README.md) | [Design](../../../design/use-cases/makeOwnDashboard/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/makeOwnDashboard/README.md#tests) |

Design: [README](../../../design/use-cases/makeOwnDashboard/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `copy.php` | page | `copy.php:49` | yes |
| `manager::duplicate` | method | `classes/dashboard/manager.php:178` | yes |
| `block_pages::copy` | method | `classes/dashboard/block_pages.php:40` | yes |
| `resolver::choose` | method | `classes/audience/resolver.php:145` | yes |
| `dashboard_created` | event | `classes/event/dashboard_created.php:26` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| A person makes their own copy of a dashboard and opens it | main flow | `tests/behat/dashboards.feature:77` | passing |
| Duplicating copies the design, the layout and the blocks | RN-008 | `tests/manager_test.php:157` | passing |
| The log of the site is told of each change | RN-018 | `tests/manager_test.php:237` | passing |
| No automated test | A1, A2 |  | not run |
