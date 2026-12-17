---
id: UC-008
name: makeOwnDashboard
title: Make a dashboard of one's own
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Make a dashboard of one's own — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/makeOwnDashboard/README.md) | **Analysis** | [Design](../../../design/use-cases/makeOwnDashboard/README.md) | [Implementation](../../../implementation/use-cases/makeOwnDashboard/README.md) | [Tests](../../../implementation/use-cases/makeOwnDashboard/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/makeOwnDashboard/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| Dashboard menu | boundary | Offers **Make my own copy** and **My dashboards**. |
| My dashboards | boundary | The list of the personal dashboards. |
| Dashboard manager | control | Duplicates for an owner. |
| Resolver | control | Keeps the copy as the choice. |
| Dashboard | entity | The personal dashboard, with its owner. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The blocks of a personal dashboard live in the user context of its owner, so the privacy API and the deletion of the user reach them.
