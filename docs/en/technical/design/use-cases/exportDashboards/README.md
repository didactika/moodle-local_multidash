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
| `export.php` | page | `export.php` |
| `exporter::export` | service | `classes/exchange/exporter.php:50` |
| `exporter::filename` | service | `classes/exchange/exporter.php:91` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `GET /local/multidash/export.php?id|scope&sesskey` | one dashboard or a list | the JSON file | no capability |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash`, `local_multidash_assign`, `block_instances`, `block_positions`, `files` | read |
