---
id: UC-016
name: duplicateDashboard
title: Duplicate a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Duplicate a dashboard — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/duplicateDashboard/README.md) | **Analysis** | [Design](../../../design/use-cases/duplicateDashboard/README.md) | [Implementation](../../../implementation/use-cases/duplicateDashboard/README.md) | [Tests](../../../implementation/use-cases/duplicateDashboard/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/duplicateDashboard/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| DuplicateDashboardView | boundary | The list and the actions of each row. |
| DashboardController | control | Reads and changes dashboards, after checking who asks. |
| BlockController | control | Copies, moves and deletes the blocks of a dashboard. |
| Dashboard | entity | A page of blocks, of the site or personal. |
| Block | entity | A block placed in a column or in the block drawer. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `DashboardController` keeps nothing and the view says so. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The audience is not copied, so a copy never shows by surprise what is still being prepared.
