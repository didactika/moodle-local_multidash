---
id: UC-008
name: makeOwnDashboard
title: Make a personal copy of a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Make a personal copy of a dashboard — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/makeOwnDashboard/README.md) | **Analysis** | [Design](../../../design/use-cases/makeOwnDashboard/README.md) | [Implementation](../../../implementation/use-cases/makeOwnDashboard/README.md) | [Tests](../../../implementation/use-cases/makeOwnDashboard/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/makeOwnDashboard/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| MakeOwnDashboardView | boundary | The menu of the dashboard and the page of the copy. |
| DashboardController | control | Reads and changes dashboards, after checking who asks. |
| BlockController | control | Copies, moves and deletes the blocks of a dashboard. |
| ChoiceController | control | Finds the dashboards of a person and keeps what they choose. |
| Dashboard | entity | A page of blocks, of the site or personal. |
| Block | entity | A block placed in a column or in the block drawer. |
| Choice | entity | What a person chose: the dashboard in use, whether it is kept and the folded sections. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `DashboardController` checks that the dashboard is available before `createCopy`. |
| A2 | The view does not send `chooseDashboard`. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The copy does not follow the original: later changes to the dashboard of the site are not seen in it.
