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
| `resolver::choose` | method | `classes/audience/resolver.php` | yes |
| `resolver::remember` | method | `classes/audience/resolver.php` | yes |
| `set_remember` | web service | `classes/external/set_remember.php` | yes |
| Switch **Open it next time** | AMD module | `amd/src/view/switcher.js` | yes |
| `preferences` | class | `classes/preferences.php` | yes |
| `view_page::menu_html` | method | `classes/output/view_page.php` | yes |
| Menu | Mustache | `templates/view/switcher.mustache` | yes |
| Dashboard page | page | `view.php` | yes |

## Tests

| Test | Covers | Location |
| --- | --- | --- |
| The current dashboard follows the choice | main flow | `tests/resolver_test.php` |
| The choice is remembered only when allowed | A2, RN-002 | `tests/resolver_test.php` |
| Without switch, the first one | RN-002 | `tests/resolver_test.php` |
| The switch keeps or forgets the dashboard in use; nothing to turn when the site does not remember; needs `view` | A2 | `tests/external/set_remember_test.php` |
| A person keeps the one they choose | main flow | `tests/behat/dashboards.feature` |
| A person who gets one dashboard has nothing to change to | precondition | `tests/behat/dashboards.feature` |
