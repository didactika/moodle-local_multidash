---
id: UC-002
name: switchDashboard
title: Change dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Change dashboard — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/switchDashboard/README.md) | [Analysis](../../../analysis/use-cases/switchDashboard/README.md) | **Design** | [Implementation](../../../implementation/use-cases/switchDashboard/README.md) | [Tests](../../../implementation/use-cases/switchDashboard/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/switchDashboard/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `view.php?id=…&choose=1` | page | `view.php` |
| `resolver::choose` | service | `classes/audience/resolver.php:144` |
| `resolver::remember` | service | `classes/audience/resolver.php:167` |
| `preferences::remembers` | service | `classes/preferences.php:62` |
| `view_page::menu_html` | renderable | `classes/output/view_page.php:229` |
| `local_multidash_set_remember` | web service | `classes/external/set_remember.php` |
| `local_multidash/view/switcher` | AMD module | `amd/src/view/switcher.js` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `GET /local/multidash/view.php?id&choose=1&sesskey` | the id of the dashboard | the dashboard chosen | invalid sesskey, dashboard not available |
| `local_multidash_set_remember(remember)` | whether to remember | `{remember}`, without leaving the page | the site does not remember, no `view` |
| `GET /local/multidash/view.php?remember=0|1&sesskey` | whether to remember, without JavaScript | the same dashboard | invalid sesskey |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `user_preferences` | write (`local_multidash_current`, `local_multidash_remember`) |
| `$SESSION` | write (choice of the session) |
