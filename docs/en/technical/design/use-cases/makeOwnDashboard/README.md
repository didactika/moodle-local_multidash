---
id: UC-008
name: makeOwnDashboard
title: Make a personal copy of a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Make a personal copy of a dashboard — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/makeOwnDashboard/README.md) | [Analysis](../../../analysis/use-cases/makeOwnDashboard/README.md) | **Design** | [Implementation](../../../implementation/use-cases/makeOwnDashboard/README.md) | [Tests](../../../implementation/use-cases/makeOwnDashboard/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/makeOwnDashboard/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `copy.php` | page | `copy.php:49` |
| `manager::duplicate` | method | `classes/dashboard/manager.php:178` |
| `block_pages::copy` | method | `classes/dashboard/block_pages.php:40` |
| `resolver::choose` | method | `classes/audience/resolver.php:145` |
| `dashboard_created` | event | `classes/event/dashboard_created.php:26` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `copy.php?id=&sesskey=` | id of the dashboard | redirect to the copy | `error_notavailable`; no `local/multidash:manageown` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | create |
| `block_instances`, `block_positions` | create |
| session cache `current` | update |
| Log of the site | create (`dashboard_created`) |
