---
id: UC-006
name: designDashboard
title: Design a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Design a dashboard — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/designDashboard/README.md) | **Analysis** | [Design](../../../design/use-cases/designDashboard/README.md) | [Implementation](../../../implementation/use-cases/designDashboard/README.md) | [Tests](../../../implementation/use-cases/designDashboard/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/designDashboard/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| Design panel | boundary | The choices and their preview. |
| Theme colours | control | Lists the colours the theme defines. |
| Style | control | Checks each value. |
| Dashboard | entity | Keeps the design. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The colours are read from the custom properties of the theme in the page, so the design follows the theme.
