---
id: UC-012
name: forgetDeletedTargets
title: Forget deleted roles, cohorts and people
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Forget deleted roles, cohorts and people — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/forgetDeletedTargets/README.md) | **Analysis** | [Design](../../../design/use-cases/forgetDeletedTargets/README.md) | [Implementation](../../../implementation/use-cases/forgetDeletedTargets/README.md) | [Tests](../../../implementation/use-cases/forgetDeletedTargets/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/forgetDeletedTargets/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| MoodleEvents | boundary | The announcements of Moodle that the plugin listens to. |
| AudienceRuleController | control | Reads and replaces the rules of a dashboard. |
| DashboardController | control | Reads and changes dashboards, after checking who asks. |
| AudienceRule | entity | One target that may see a dashboard of the site. |
| Dashboard | entity | A page of blocks, of the site or personal. |
| Choice | entity | What a person chose: the dashboard in use, whether it is kept and the folded sections. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | The boundary also sends `deleteOwned` to `DashboardController`. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The blocks of the personal dashboards are deleted by Moodle with everything else of the person.
