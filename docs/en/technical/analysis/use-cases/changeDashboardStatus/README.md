---
id: UC-018
name: changeDashboardStatus
title: Enable or disable a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Enable or disable a dashboard — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/changeDashboardStatus/README.md) | **Analysis** | [Design](../../../design/use-cases/changeDashboardStatus/README.md) | [Implementation](../../../implementation/use-cases/changeDashboardStatus/README.md) | [Tests](../../../implementation/use-cases/changeDashboardStatus/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/changeDashboardStatus/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ChangeDashboardStatusView | boundary | The list, with the status of each dashboard. |
| DashboardController | control | Reads and changes dashboards, after checking who asks. |
| Dashboard | entity | A page of blocks, of the site or personal. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | The same messages; `Dashboard` is the standard one. |
| A2 | The view draws the status that `Dashboard` keeps. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

Whoever was using a dashboard that is disabled finds another one the next time, by the same rule as always (RN-002).
