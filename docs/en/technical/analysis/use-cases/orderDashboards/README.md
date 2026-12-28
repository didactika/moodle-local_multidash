---
id: UC-004
name: orderDashboards
title: Order the dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Order the dashboards — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/orderDashboards/README.md) | **Analysis** | [Design](../../../design/use-cases/orderDashboards/README.md) | [Implementation](../../../implementation/use-cases/orderDashboards/README.md) | [Tests](../../../implementation/use-cases/orderDashboards/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/orderDashboards/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| OrderDashboardsView | boundary | The list, with a handle on each row. |
| DashboardController | control | Reads and changes dashboards, after checking who asks. |
| Dashboard | entity | A page of blocks, of the site or personal. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | The view sends `moveDashboard` with one place up or down. |
| A2 | The view disables the handles; no message is sent. |
| A3 | The view draws again the order that `Dashboard` keeps. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

A move is said as a number of places, not as a new list, so two people ordering at the same time do not undo each other.
