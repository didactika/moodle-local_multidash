---
id: UC-020
name: openOwnDashboards
title: Open my dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Open my dashboards — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openOwnDashboards/README.md) | **Analysis** | [Design](../../../design/use-cases/openOwnDashboards/README.md) | [Implementation](../../../implementation/use-cases/openOwnDashboards/README.md) | [Tests](../../../implementation/use-cases/openOwnDashboards/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/openOwnDashboards/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| OpenOwnDashboardsView | boundary | The list of the person. |
| DashboardController | control | Reads and changes dashboards, after checking who asks. |
| Dashboard | entity | A page of blocks, of the site or personal. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `findOwned` answers nothing and the view offers a new one. |
| A2 | `findOwned` finds nothing with the search and the view offers to clear it. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

It has no filter by status because a personal dashboard is always enabled.
