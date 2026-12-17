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
| Edit tools | boundary | Handles, Columns menu, Add a section and the lines between columns. |
| Edit controller | control | Builds the new sections and calls the service. |
| Layout | control | Cleans the sections and says where blocks go. |
| Block pages | control | Moves the blocks. |
| Section | entity | A row of columns. |
| Block | entity | A block of the dashboard. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

A region of a column is called `md-<section>-<a|b|c|d>`, so a section keeps its blocks when it moves; only regions that disappear make blocks move.
