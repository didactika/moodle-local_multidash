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
entryPoints:
interface: api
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
| Goal | Keep no rule or personal dashboard of someone or something that no longer exists. |
| Type | Secondary, essential |
| Level | Subfunction |
| Requirement | RF-012 |
| Domain entities | AudienceRule, Dashboard, Choice |

## Context

Moodle announces that a role, a cohort or a person was deleted. The plugin removes what pointed to it, without anyone asking.

## Preconditions

- Moodle deleted a role, a cohort or a person.

## Postconditions

- Success: no rule names what was deleted.
- Failure: the rules that are left match nobody (RN-003).

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Announces that something was deleted. | Deletes the rules that name it (RN-012). |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | A person was deleted. | Also deletes their personal dashboards and the choices that pointed to them (RN-009). | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-003 | A person matches an audience when they match any of its rules. A role counts wherever it is assigned: system, category or course. A rule of a kind no plugin offers matches nobody. |
| RN-009 | Deleting a dashboard deletes its blocks, its audience and the choices that point to it. |
| RN-012 | When Moodle deletes a role, a cohort or a user, the rules that name it are deleted; a deleted user also loses their personal dashboards. |
| RN-018 | Creating, changing and deleting a dashboard, of the site or personal, is written to the log of the site, with who did it. Moving it in its list is not. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
