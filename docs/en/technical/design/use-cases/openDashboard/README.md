---
id: UC-001
name: openDashboard
title: Open the dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Open the dashboard — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openDashboard/README.md) | [Analysis](../../../analysis/use-cases/openDashboard/README.md) | **Design** | [Implementation](../../../implementation/use-cases/openDashboard/README.md) | [Tests](../../../implementation/use-cases/openDashboard/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/openDashboard/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `hook_callbacks::after_config` | hook | `classes/hook_callbacks.php:43` |
| `hook_callbacks::before_http_headers` | hook | `classes/hook_callbacks.php:76` |
| `hook_callbacks::extend_default_homepage` | hook | `classes/hook_callbacks.php:129` |
| `view.php` | page | `view.php:75` |
| `resolver::available` | method | `classes/audience/resolver.php:56` |
| `resolver::current` | method | `classes/audience/resolver.php:125` |
| `view_page` | renderable | `classes/output/view_page.php:46` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `resolver::current(int $userid)` | id of the person | `?dashboard` | none; `null` when nothing is available |
| `view.php?id=` | id of a dashboard | the page | warning `error_notavailable` and redirect |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash`, `local_multidash_assign` | read |
| `user_preferences` | read |
| `block_instances`, `block_positions` | read, by the blocks of Moodle |
