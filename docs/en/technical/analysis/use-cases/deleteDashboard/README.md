---
id: UC-017
name: deleteDashboard
title: Delete a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Delete a dashboard — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteDashboard/README.md) | **Analysis** | [Design](../../../design/use-cases/deleteDashboard/README.md) | [Implementation](../../../implementation/use-cases/deleteDashboard/README.md) | [Tests](../../../implementation/use-cases/deleteDashboard/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/deleteDashboard/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| DeleteDashboardView | boundary | The list and the question before deleting. |
| DashboardController | control | Reads and changes dashboards, after checking who asks. |
| BlockController | control | Copies, moves and deletes the blocks of a dashboard. |
| ChoiceController | control | Finds the dashboards of a person and keeps what they choose. |
| Dashboard | entity | A page of blocks, of the site or personal. |
| Block | entity | A block placed in a column or in the block drawer. |
| AudienceRule | entity | One target that may see a dashboard of the site. |
| Choice | entity | What a person chose: the dashboard in use, whether it is kept and the folded sections. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | The view closes the question; `deleteDashboard` is not sent. |
| A2 | `DashboardController` keeps everything and the view says so. |
| A3 | `DashboardController` keeps the deletion; the owner is not told and the view says so. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

Everything is deleted together, so a failure leaves the dashboard whole.
