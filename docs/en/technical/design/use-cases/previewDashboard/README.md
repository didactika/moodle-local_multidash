---
id: UC-023
name: previewDashboard
title: Preview a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-023 Preview a dashboard — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/previewDashboard/README.md) | [Analysis](../../../analysis/use-cases/previewDashboard/README.md) | **Design** | [Implementation](../../../implementation/use-cases/previewDashboard/README.md) | [Tests](../../../implementation/use-cases/previewDashboard/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/previewDashboard/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `view.php` | page | `view.php:162` |
| `access::can_preview` | method | `classes/access.php:106` |
| `view_page::set_up_blocks` | method | `classes/output/view_page.php:100` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `view.php?id=` | id of a dashboard | the page with the notice | warning `error_notavailable` and redirect |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash`, `block_instances` | read |
