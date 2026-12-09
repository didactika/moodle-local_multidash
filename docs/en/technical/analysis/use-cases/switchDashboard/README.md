---
id: UC-002
name: switchDashboard
title: Change dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Change dashboard — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/switchDashboard/README.md) | **Analysis** | [Design](../../../design/use-cases/switchDashboard/README.md) | [Implementation](../../../implementation/use-cases/switchDashboard/README.md) | [Tests](../../../implementation/use-cases/switchDashboard/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/switchDashboard/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| Dashboard menu | boundary | Lists the dashboards and the switch **Open it next time**. |
| Resolver | control | Checks the choice and keeps it. |
| Preferences | control | Says whether the site and the person remember. |
| Choice | entity | The dashboard chosen, in the session and in the preferences. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The session keeps the choice even when nothing is remembered, so a person can change dashboards freely during a visit.
