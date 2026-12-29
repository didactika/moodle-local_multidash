---
id: UC-009
name: exportDashboards
title: Export dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Export dashboards — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/exportDashboards/README.md) | [Analysis](../../../analysis/use-cases/exportDashboards/README.md) | **Design** | [Implementation](../../../implementation/use-cases/exportDashboards/README.md) | [Tests](../../../implementation/use-cases/exportDashboards/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/exportDashboards/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `export.php` | page | `export.php:83` |
| `access::can_export` | method | `classes/access.php:202` |
| `assignment_store::with_people` | method | `classes/audience/assignment_store.php:108` |
| `assignment_store::site_has_people` | method | `classes/audience/assignment_store.php:127` |
| `guardExport` | AMD module | `amd/src/list.js:339` |
| `exporter::export` | method | `classes/exchange/exporter.php:49` |
| `exporter::filename` | method | `classes/exchange/exporter.php:90` |
| `audience_type::export_target` | method | `classes/audience/type/audience_type.php:112` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `export.php?id=&sesskey=`, `export.php?scope=&sesskey=`, with `confirm=1` once accepted | one dashboard, or the list `site` or `own` | a JSON file, or the question when it holds data of people and `confirm` is not set | `error_notavailable` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash`, `local_multidash_assign` | read |
| `block_instances`, `block_positions` | read |
| `role`, `cohort`, `user` | read |
