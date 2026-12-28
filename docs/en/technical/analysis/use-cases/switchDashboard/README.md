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
| SwitchDashboardView | boundary | The menu with the dashboards of the person. |
| ChoiceController | control | Finds the dashboards of a person and keeps what they choose. |
| Dashboard | entity | A page of blocks, of the site or personal. |
| Choice | entity | What a person chose: the dashboard in use, whether it is kept and the folded sections. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `ChoiceController` keeps the standard one and the view opens the standard Dashboard. |
| A2 | `checkAvailable` answers no; the choice is not kept. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The choice of the session and the kept one are two attributes of `Choice`: the first always exists after changing, the second only when the site and the person want it.
