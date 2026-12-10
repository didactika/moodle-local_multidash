---
id: UC-011
name: reviewAllDashboards
title: Review every dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Review every dashboard — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/reviewAllDashboards/README.md) | **Analysis** | [Design](../../../design/use-cases/reviewAllDashboards/README.md) | [Implementation](../../../implementation/use-cases/reviewAllDashboards/README.md) | [Tests](../../../implementation/use-cases/reviewAllDashboards/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/reviewAllDashboards/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| Report | boundary | Search, filters and rows. |
| List services | control | Read the list of scope all. |
| Dashboard manager | control | Deletes. |
| Dashboard | entity | Any dashboard. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The report cannot be ordered: the order belongs to each list.
