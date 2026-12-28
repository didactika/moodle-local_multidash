---
id: UC-018
name: changeDashboardStatus
title: Enable or disable a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Enable or disable a dashboard — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/changeDashboardStatus/README.md) | [Analysis](../../../analysis/use-cases/changeDashboardStatus/README.md) | **Design** | [Implementation](../../../implementation/use-cases/changeDashboardStatus/README.md) | [Tests](../../../implementation/use-cases/changeDashboardStatus/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/changeDashboardStatus/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `set_enabled::execute` | web service | `classes/external/set_enabled.php:54` |
| `access::can_toggle` | method | `classes/access.php:255` |
| `manager::set_enabled` | method | `classes/dashboard/manager.php:156` |
| `Dashboards` | React component | `js/esm/src/Dashboards.tsx:43` |
| `dashboard_updated` | event | `classes/event/dashboard_updated.php:26` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_set_enabled` | `id`, `enabled` | first page of its list | no capability; a personal dashboard |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | update (`enabled`) |
| Log of the site | create (`dashboard_updated`) |
