---
id: UC-006
name: designDashboard
title: Design a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Design a dashboard — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/designDashboard/README.md) | **Analysis** | [Design](../../../design/use-cases/designDashboard/README.md) | [Implementation](../../../implementation/use-cases/designDashboard/README.md) | [Tests](../../../implementation/use-cases/designDashboard/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/designDashboard/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| DesignDashboardView | boundary | The panel with the options and the dashboard that shows them. |
| DesignController | control | Checks each value of the design. |
| Dashboard | entity | A page of blocks, of the site or personal. |
| Design | entity | Title, frame, spacing and colour of a dashboard. |
| Layout | entity | Sections, page width and block drawer of a dashboard. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | The view gives a colour that stays the same to `Design`. |
| A2 | The view draws the saved design again; nothing is sent. |
| A3 | The view keeps what was chosen, to try again. |
| A4 | The view loads the dashboard again with the saved design. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The title and the block drawer belong to the page around the dashboard, which is why they are not shown until they are saved.
