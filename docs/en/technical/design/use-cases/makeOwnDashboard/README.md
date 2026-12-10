---
id: UC-008
name: makeOwnDashboard
title: Make a dashboard of one's own
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Make a dashboard of one's own — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/makeOwnDashboard/README.md) | [Analysis](../../../analysis/use-cases/makeOwnDashboard/README.md) | **Design** | [Implementation](../../../implementation/use-cases/makeOwnDashboard/README.md) | [Tests](../../../implementation/use-cases/makeOwnDashboard/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/makeOwnDashboard/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `copy.php` | page | `copy.php` |
| `manager::duplicate` | service | `classes/dashboard/manager.php:165` |
| `resolver::choose` | service | `classes/audience/resolver.php:141` |
| `mine.php` | page | `mine.php` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `GET /local/multidash/copy.php?id&sesskey` | the id of the dashboard | the copy, opened | no capability, Moodle dashboard, not available |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | insert |
| `block_instances`, `block_positions` | insert |
| `user_preferences` | write (choice) |
