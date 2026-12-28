---
id: UC-016
name: duplicateDashboard
title: Duplicate a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Duplicate a dashboard — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/duplicateDashboard/README.md) | [Analysis](../../../analysis/use-cases/duplicateDashboard/README.md) | **Design** | [Implementation](../../../implementation/use-cases/duplicateDashboard/README.md) | [Tests](../../../implementation/use-cases/duplicateDashboard/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/duplicateDashboard/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `duplicate_dashboard::execute` | web service | `classes/external/duplicate_dashboard.php:52` |
| `manager::duplicate` | method | `classes/dashboard/manager.php:178` |
| `block_pages::copy` | method | `classes/dashboard/block_pages.php:40` |
| `Dashboards` | React component | `js/esm/src/Dashboards.tsx:43` |
| `dashboard_created` | event | `classes/event/dashboard_created.php:26` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_duplicate_dashboard` | `id` | first page of its list | no capability; not the owner; **Moodle dashboard** |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | create |
| `block_instances`, `block_positions` | create |
| Log of the site | create (`dashboard_created`) |
