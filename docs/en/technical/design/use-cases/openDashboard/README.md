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
| `hook_callbacks::after_config` | hook callback | `classes/hook_callbacks.php:45` |
| `resolver::available` | service | `classes/audience/resolver.php:53` |
| `resolver::current` | service | `classes/audience/resolver.php:121` |
| `view_page` | renderable | `classes/output/view_page.php:55` |
| `view.php` | page | `view.php` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `GET /local/multidash/view.php` | `id` (optional), `choose`, `edit`, `remember` | the page of the dashboard | not logged in, dashboard not available |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | read |
| `local_multidash_assign` | read |
| `user_preferences` | read |
| `block_instances`, `block_positions` | read |
