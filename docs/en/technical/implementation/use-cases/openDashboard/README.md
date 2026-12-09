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
| `hook_callbacks::after_config` | hook callback | `classes/hook_callbacks.php` | yes |
| `hook_callbacks::before_http_headers` | hook callback | `classes/hook_callbacks.php` | yes |
| `resolver` | class | `classes/audience/resolver.php` | yes |
| `view_page` | renderable | `classes/output/view_page.php` | yes |
| Dashboard page | page | `view.php` | yes |
| Folding sections | AMD | `amd/src/view/fold.js` | yes |
| Dashboard templates | Mustache | `templates/view/page.mustache`, `templates/view/region.mustache` | yes |

## Tests

| Test | Covers | Location |
| --- | --- | --- |
| Dashboards by every kind of audience | RN-001, RN-003 | `tests/resolver_test.php` |
| Nothing available | A1 | `tests/resolver_test.php` |
| Folded sections follow the setting | A3 | `tests/resolver_test.php` |
| Regions and width | main flow | `tests/output/view_page_test.php` |
| A person who gets no dashboard keeps the standard one | A1 | `tests/behat/dashboards.feature` |
