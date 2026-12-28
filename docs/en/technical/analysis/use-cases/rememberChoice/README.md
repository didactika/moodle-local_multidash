---
id: UC-021
name: rememberChoice
title: Remember my choice
status: draft
origin: code
sourceOfTruth: code
---

# UC-021 Remember my choice — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/rememberChoice/README.md) | **Analysis** | [Design](../../../design/use-cases/rememberChoice/README.md) | [Implementation](../../../implementation/use-cases/rememberChoice/README.md) | [Tests](../../../implementation/use-cases/rememberChoice/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/rememberChoice/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| RememberChoiceView | boundary | The check in the menu. |
| ChoiceController | control | Finds the dashboards of a person and keeps what they choose. |
| Choice | entity | What a person chose: the dashboard in use, whether it is kept and the folded sections. |
| Settings | entity | What the site allows. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `updateRemember` forgets the kept dashboard. |
| A2 | `checkRemembers` or `updateRemember` fails and the view turns the check back. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The site decides whether choices are kept; the person can only say no.
