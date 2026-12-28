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
| `view.php` | page | `view.php:41` |
| `view_page` (menu) | renderable | `classes/output/view_page.php:353` |
| `resolver::choose` | method | `classes/audience/resolver.php:145` |
| `resolver::is_available` | method | `classes/audience/resolver.php:115` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `view.php?id=&choose=1&sesskey=` | id of an available dashboard | the dashboard | invalid session key; no `local/multidash:switch` |
| `resolver::choose(int $userid, dashboard $dashboard)` | person and dashboard | `void` | `error_notavailable` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| session cache `current` | update |
| `user_preferences` (`local_multidash_current`) | update, when choices are kept |
