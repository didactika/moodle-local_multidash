---
id: UC-011
name: reviewAllDashboards
title: Review all dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Review all dashboards — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/reviewAllDashboards/README.md) | **Analysis** | [Design](../../../design/use-cases/reviewAllDashboards/README.md) | [Implementation](../../../implementation/use-cases/reviewAllDashboards/README.md) | [Tests](../../../implementation/use-cases/reviewAllDashboards/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/reviewAllDashboards/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ReviewAllDashboardsView | boundary | The report with its search, filters and pages. |
| DashboardController | control | Reads and changes dashboards, after checking who asks. |
| Dashboard | entity | A page of blocks, of the site or personal. |
| AudienceRule | entity | One target that may see a dashboard of the site. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `findMatching` answers nothing and the view offers to clear. |
| A2 | `listDashboards` answers with the page asked for and the total. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The list only reads. Previewing (UC-023) and deleting (UC-017) are use cases of their own, with their own permissions.
