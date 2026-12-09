---
id: UC-012
name: forgetDeletedTargets
title: Forget deleted roles, cohorts and people
actor: System
package: Audience
status: draft
origin: code
sourceOfTruth: code
requirement: RF-012
includes:
extends:
---

# UC-012 Forget deleted roles, cohorts and people

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/forgetDeletedTargets/README.md) | [Design](../../../design/use-cases/forgetDeletedTargets/README.md) | [Implementation](../../../implementation/use-cases/forgetDeletedTargets/README.md) | [Tests](../../../implementation/use-cases/forgetDeletedTargets/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | System |
| Package | Audience |
| Goal | Keep the audiences and personal dashboards clean when Moodle deletes what they point to. |
| Type | Secondary, essential |
| Level | Subfunction |
| Requirement | RF-012 |
| Domain entities | Audience rule, Dashboard |

## Context

Moodle fires an event when it deletes a role, a cohort or a user. The observer of the plugin removes what pointed to it.

## Preconditions

- Moodle deletes a role, a cohort or a user.

## Postconditions

- Success: no rule names the deleted target; a deleted user has no personal dashboards left.
- Failure: the event is logged by Moodle and nothing else changes.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Deletes a role, a cohort or a user. | Receives the event. |
| 2 |  | Deletes the rules of that kind that name the target (RN-012). |
| 3 |  | For a user, deletes their personal dashboards with their blocks. |

## Alternative flows

None.

## Business rules

| ID | Rule |
| --- | --- |
| RN-012 | When Moodle deletes a role, a cohort or a user, the rules that name it are deleted; a deleted user also loses their personal dashboards. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
