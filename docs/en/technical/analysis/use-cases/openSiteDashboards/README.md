---
id: UC-019
name: openSiteDashboards
title: Open the dashboards of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Open the dashboards of the site — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openSiteDashboards/README.md) | **Analysis** | [Design](../../../design/use-cases/openSiteDashboards/README.md) | [Implementation](../../../implementation/use-cases/openSiteDashboards/README.md) | [Tests](../../../implementation/use-cases/openSiteDashboards/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/openSiteDashboards/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| OpenSiteDashboardsView | boundary | The list with its search, filters and pages. |
| DashboardController | control | Reads and changes dashboards, after checking who asks. |
| Dashboard | entity | A page of blocks, of the site or personal. |
| AudienceRule | entity | One target that may see a dashboard of the site. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `findMatching` answers nothing and the view offers to clear. |
| A2 | `listDashboards` answers with the page asked for and the total. |
| A3 | `findMatching` answers nothing without a search and the view offers a new dashboard. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The search and the filters are resolved where the dashboards are kept, so only the page shown travels. The three lists share this control.
