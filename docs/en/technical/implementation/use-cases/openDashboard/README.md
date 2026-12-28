---
id: UC-001
name: openDashboard
title: Open the dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Open the dashboard — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openDashboard/README.md) | [Analysis](../../../analysis/use-cases/openDashboard/README.md) | [Design](../../../design/use-cases/openDashboard/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/openDashboard/README.md#tests) |

Design: [README](../../../design/use-cases/openDashboard/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `hook_callbacks::after_config` | hook | `classes/hook_callbacks.php:43` | yes |
| `hook_callbacks::before_http_headers` | hook | `classes/hook_callbacks.php:76` | yes |
| `hook_callbacks::extend_default_homepage` | hook | `classes/hook_callbacks.php:129` | yes |
| `view.php` | page | `view.php:75` | yes |
| `resolver::available` | method | `classes/audience/resolver.php:56` | yes |
| `resolver::current` | method | `classes/audience/resolver.php:125` | yes |
| `view_page` | renderable | `classes/output/view_page.php:46` | yes |
| `templates/view/page` | template | `templates/view/page.mustache` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| A person goes to the first dashboard they get and keeps the one they choose | main flow | `tests/behat/dashboards.feature:31` | passing |
| A person who gets no dashboard keeps the standard one | A1 | `tests/behat/dashboards.feature:48` | passing |
| The dashboards available by every kind of audience | RN-001, RN-003 | `tests/resolver_test.php:45` | passing |
| The dashboard in use follows the choice | RN-002 | `tests/resolver_test.php:82` | passing |
| Without the capability to change, the first one is found | RN-002 | `tests/resolver_test.php:170` | passing |
| Nothing available | A1 | `tests/resolver_test.php:191` | passing |
| The folded sections follow the setting | A3 | `tests/resolver_test.php:150` | passing |
| The regions of a dashboard | main flow | `tests/output/view_page_test.php:38` | passing |
| No automated test | A2, A4 |  | not run |
