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
| OpenDashboardView | boundary | The page of the dashboard, with its sections, blocks and menu. |
| ChoiceController | control | Finds the dashboards of a person and keeps what they choose. |
| DashboardController | control | Reads and changes dashboards, after checking who asks. |
| Dashboard | entity | A page of blocks, of the site or personal. |
| Layout | entity | Sections, page width and block drawer of a dashboard. |
| AudienceRule | entity | One target that may see a dashboard of the site. |
| Choice | entity | What a person chose: the dashboard in use, whether it is kept and the folded sections. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `ChoiceController` finds nothing and the view leaves the standard Dashboard. |
| A2 | `Settings` says that the site keeps the standard Dashboard. |
| A3 | `Choice` gives the folded sections to the view. |
| A4 | `ChoiceController` checks that the dashboard asked for is available and answers with the current one. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

Which dashboard a person finds is decided in one place, `ChoiceController`, whether they come from Dashboard, from the start page or from an old address.
