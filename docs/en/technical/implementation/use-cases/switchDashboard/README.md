---
id: UC-002
name: switchDashboard
title: Change dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Change dashboard — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/switchDashboard/README.md) | [Analysis](../../../analysis/use-cases/switchDashboard/README.md) | [Design](../../../design/use-cases/switchDashboard/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/switchDashboard/README.md#tests) |

Design: [README](../../../design/use-cases/switchDashboard/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `view.php` | page | `view.php:41` | yes |
| `view_page` (menu) | renderable | `classes/output/view_page.php:353` | yes |
| `resolver::choose` | method | `classes/audience/resolver.php:145` | yes |
| `resolver::is_available` | method | `classes/audience/resolver.php:115` | yes |
| `templates/view/switcher` | template | `templates/view/switcher.mustache` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| A person goes to the first dashboard they get and keeps the one they choose | main flow | `tests/behat/dashboards.feature:31` | passing |
| A person who gets one dashboard has nothing to change to | precondition | `tests/behat/dashboards.feature:42` | passing |
| The dashboard in use follows the choice | RN-002 | `tests/resolver_test.php:83` | passing |
| The choice is kept only when allowed | RN-002 | `tests/resolver_test.php:110` | passing |
| No automated test | A1, A2 |  | not run |
