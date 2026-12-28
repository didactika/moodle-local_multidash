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
| `manager::set_sections` | method | `classes/dashboard/manager.php:130` |
| `layout::relocations` | method | `classes/dashboard/layout.php:209` |
| `section::clean_widths` | method | `classes/dashboard/section.php:118` |
| `block_pages::relocate` | method | `classes/dashboard/block_pages.php:212` |
| `EditTools` (`keep`) | React component | `js/esm/src/EditTools.tsx:178` |
| `SectionTools` | React component | `js/esm/src/components/edit/SectionTools.tsx:56` |
| `ResizeHandle` | React component | `js/esm/src/components/edit/ResizeHandle.tsx:48` |
| `dashboard_updated` | event | `classes/event/dashboard_updated.php:26` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_save_sections` | `id`, `sections` (`id`, `widths`, `keepgaps`) | the sections as kept | no capability; **Moodle dashboard** |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | update (`sections`) |
| `block_instances`, `block_positions` | update (region of the moved blocks) |
| Log of the site | create (`dashboard_updated`) |
