---
id: UC-014
name: createDashboard
title: Create a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Create a dashboard — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/createDashboard/README.md) | **Analysis** | [Design](../../../design/use-cases/createDashboard/README.md) | [Implementation](../../../implementation/use-cases/createDashboard/README.md) | [Tests](../../../implementation/use-cases/createDashboard/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/createDashboard/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| CreateDashboardView | boundary | The form of a new dashboard. |
| DashboardController | control | Reads and changes dashboards, after checking who asks. |
| BlockController | control | Copies, moves and deletes the blocks of a dashboard. |
| ChoiceController | control | Finds the dashboards of a person and keeps what they choose. |
| Dashboard | entity | A page of blocks, of the site or personal. |
| Block | entity | A block placed in a column or in the block drawer. |
| Choice | entity | What a person chose: the dashboard in use, whether it is kept and the folded sections. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | The view asks for the name and does not send `createDashboard`. |
| A2 | The view goes back to the list without sending anything. |
| A3 | The view sends `chooseDashboard` to `ChoiceController`. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The dashboard and its blocks are created together: if one fails, neither is left.
