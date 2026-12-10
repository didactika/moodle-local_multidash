---
id: UC-001
name: openDashboard
title: Open the dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Open the dashboard — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openDashboard/README.md) | **Analysis** | [Design](../../../design/use-cases/openDashboard/README.md) | [Implementation](../../../implementation/use-cases/openDashboard/README.md) | [Tests](../../../implementation/use-cases/openDashboard/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/openDashboard/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| Dashboard page | boundary | Draws a dashboard and its menu. |
| Dashboard hook | control | Sends `/my/` to the dashboard of the person. |
| Resolver | control | Finds the dashboards a person can see and the one they find. |
| Audience types | control | Say which rules a person matches. |
| Dashboard | entity | The dashboard drawn. |
| Audience rule | entity | Who can see a dashboard. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

Every kind of audience adds one condition to the same query, so the dashboards of a person are read at once, whatever the number of kinds.
