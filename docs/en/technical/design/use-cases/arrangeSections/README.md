---
id: UC-005
name: arrangeSections
title: Arrange sections and columns
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Arrange sections and columns — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/arrangeSections/README.md) | [Analysis](../../../analysis/use-cases/arrangeSections/README.md) | **Design** | [Implementation](../../../implementation/use-cases/arrangeSections/README.md) | [Tests](../../../implementation/use-cases/arrangeSections/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/arrangeSections/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `save_sections::execute` | web service | `classes/external/save_sections.php:57` |
| `manager::set_sections` | service | `classes/dashboard/manager.php:122` |
| `layout::relocations` | value object | `classes/dashboard/layout.php:209` |
| `block_pages::relocate` | service | `classes/dashboard/block_pages.php:212` |
| `edit.js`, `local/edit/sections.js` | AMD | `amd/src/edit.js`, `amd/src/local/edit/sections.js` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_save_sections(id, sections)` | the id and `{id, widths}` from top to bottom | the sections as kept | no capability, Moodle dashboard |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | update (sections) |
| `block_instances`, `block_positions` | update (region of moved blocks) |
