---
id: UC-007
name: chooseAudience
title: Choose who sees a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Choose who sees a dashboard — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/chooseAudience/README.md) | **Analysis** | [Design](../../../design/use-cases/chooseAudience/README.md) | [Implementation](../../../implementation/use-cases/chooseAudience/README.md) | [Tests](../../../implementation/use-cases/chooseAudience/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/chooseAudience/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ChooseAudienceView | boundary | The dialog with one field for each kind of audience. |
| AudienceRuleController | control | Reads and replaces the rules of a dashboard. |
| AudienceTypeController | control | Gathers the kinds of audience of Moodle and of other plugins. |
| Dashboard | entity | A page of blocks, of the site or personal. |
| AudienceRule | entity | One target that may see a dashboard of the site. |
| AudienceType | entity | A kind of audience and the way it matches people. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | The view opens before leaving and leaves once `AudienceRuleController` says that somebody sees the dashboard. |
| A2 | `AudienceRuleController` replaces the rules with none. |
| A3 | The view closes without sending anything. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The rules are replaced as a whole and not changed one by one, so the dialog always shows everything that is kept.
