---
id: UC-007
name: chooseAudience
title: Choose who sees a dashboard
actor: Administrator
package: Audience
status: draft
origin: code
sourceOfTruth: code
requirement: RF-007
includes:
extends:
entryPoints:
interface: screens
---

# UC-007 Choose who sees a dashboard

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/chooseAudience/README.md) | [Design](../../../design/use-cases/chooseAudience/README.md) | [Implementation](../../../implementation/use-cases/chooseAudience/README.md) | [Tests](../../../implementation/use-cases/chooseAudience/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Audience |
| Goal | Give a dashboard of the site to everyone, to roles, to cohorts or to people. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-007 |
| Domain entities | Dashboard, AudienceRule, AudienceType |

## Context

The dialog **Who can see it** offers **Everyone who can use dashboards** or **Only the people I choose**, with a field for each kind of audience: roles, cohorts, people and those other plugins add.

How it is done: [Choose who sees a dashboard](page:guides/managers/choose-who-sees-it).

## Preconditions

- The administrator has `local/multidash:assign`.
- The dashboard is of the site and is not **Moodle dashboard** (RN-006).

## Postconditions

- Success: the rules are the ones chosen and the list shows them.
- Failure: the rules stay as they were.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Who can see it**. | Opens the dialog with the current rules. |
| 2 | Chooses everyone, or the roles, cohorts and people. |  |
| 3 | Selects **Save changes**. | Replaces the rules of the dashboard (RN-003) and shows them. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | Nobody can see the dashboard and the administrator finishes editing it. | Opens the dialog before leaving edit mode, and leaves once somebody can see it (RN-015). | Step 2 |
| A2 | 3 | Nothing was chosen. | Keeps no rule: nobody sees the dashboard. | End |
| A3 | 2 | The administrator closes the dialog. | Changes nothing. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-003 | A person matches an audience when they match any of its rules. A role counts wherever it is assigned: system, category or course. A rule of a kind no plugin offers matches nobody. |
| RN-006 | **Moodle dashboard** is never deleted, copied, exported, given an audience or edited by the plugin; it is ordered, enabled and disabled like the others. |
| RN-015 | While nobody can see a dashboard of the site, leaving edit mode asks who can see it first. |
| RN-018 | Creating, changing and deleting a dashboard, of the site or personal, is written to the log of the site, with who did it. Moving it in its list is not. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)

| Field | Goes to |
| --- | --- |
| Everyone who can use dashboards | `AudienceRule.targettype` |
| Only the people I choose | `AudienceRule.targettype` |
| Roles | `AudienceRule.targetid` |
| Cohorts | `AudienceRule.targetid` |
| People | `AudienceRule.targetid` |
