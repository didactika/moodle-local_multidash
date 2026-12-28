---
id: UC-023
name: previewDashboard
title: Preview a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-023 Preview a dashboard — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/previewDashboard/README.md) | **Analysis** | [Design](../../../design/use-cases/previewDashboard/README.md) | [Implementation](../../../implementation/use-cases/previewDashboard/README.md) | [Tests](../../../implementation/use-cases/previewDashboard/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/previewDashboard/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| PreviewDashboardView | boundary | The dashboard with the notice of the preview. |
| DashboardController | control | Reads and changes dashboards, after checking who asks. |
| Dashboard | entity | A page of blocks, of the site or personal. |
| Layout | entity | Sections, page width and block drawer of a dashboard. |
| Block | entity | A block placed in a column or in the block drawer. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `checkPreview` answers no and the view opens the dashboard of the person. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

A preview is the same page as an open dashboard, without choosing it: what is seen is what the others see.
