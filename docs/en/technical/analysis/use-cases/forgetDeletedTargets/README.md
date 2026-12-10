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
| Observer | control | Listens to the events of Moodle. |
| Assignment store | control | Deletes the rules of a target. |
| Dashboard manager | control | Deletes the personal dashboards of a user. |
| Audience rule | entity | The rules that named the target. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

Moodle already deletes the user preferences of a deleted user.
