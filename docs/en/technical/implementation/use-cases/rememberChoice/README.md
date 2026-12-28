---
id: UC-021
name: rememberChoice
title: Remember my choice
status: draft
origin: code
sourceOfTruth: code
---

# UC-021 Remember my choice — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/rememberChoice/README.md) | [Analysis](../../../analysis/use-cases/rememberChoice/README.md) | [Design](../../../design/use-cases/rememberChoice/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/rememberChoice/README.md#tests) |

Design: [README](../../../design/use-cases/rememberChoice/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `set_remember::execute` | web service | `classes/external/set_remember.php:53` | yes |
| `resolver::remember` | method | `classes/audience/resolver.php:168` | yes |
| `preferences::site_remembers` | method | `classes/preferences.php:51` | yes |
| `Switcher` (`turn`) | React component | `js/esm/src/Switcher.tsx:37` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| Turning it keeps or forgets the dashboard in use | main flow, A1 | `tests/external/set_remember_test.php:48` | passing |
| Refused when the site does not keep choices | A2 | `tests/external/set_remember_test.php:76` | passing |
| Refused without access to the dashboards | precondition | `tests/external/set_remember_test.php:92` | passing |
| The choice is kept only when allowed | RN-002 | `tests/resolver_test.php:110` | passing |
| The check turns over in place and is kept | main flow | `js/esm/tests/Switcher.test.tsx:33` | passing |
| The check turns back when it cannot be kept | A2 | `js/esm/tests/Switcher.test.tsx:46` | passing |
