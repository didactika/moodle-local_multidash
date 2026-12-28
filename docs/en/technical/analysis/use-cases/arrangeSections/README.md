---
id: UC-005
name: arrangeSections
title: Arrange sections and columns
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Arrange sections and columns — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/arrangeSections/README.md) | **Analysis** | [Design](../../../design/use-cases/arrangeSections/README.md) | [Implementation](../../../implementation/use-cases/arrangeSections/README.md) | [Tests](../../../implementation/use-cases/arrangeSections/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/arrangeSections/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ArrangeSectionsView | boundary | The dashboard in edit mode, with the tools of each section. |
| LayoutController | control | Corrects the sections and says where the blocks go. |
| BlockController | control | Copies, moves and deletes the blocks of a dashboard. |
| Layout | entity | Sections, page width and block drawer of a dashboard. |
| Section | entity | A row of 1 to 4 columns. |
| Block | entity | A block placed in a column or in the block drawer. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | The view disables **Add a section**. |
| A2 | The view asks to confirm and sends `saveSections` without the section; `BlockController` moves its blocks. |
| A3 | The view disables the button to remove. |
| A4 | The view shows again the sections that `Layout` keeps. |
| A5 | The view sends `saveSections` as when dragging. |
| A6 | The view sends `saveSections` with `keepgaps` of the `Section`. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

A region is named after the id of its section and its column, so a section keeps its blocks when it moves; only regions that disappear make blocks move.
