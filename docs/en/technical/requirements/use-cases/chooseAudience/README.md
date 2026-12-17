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
| Domain entities | Dashboard, Audience rule, Audience type |

## Context

The dialog **Who can see it** lists one field for each kind of audience: **Everyone**, **Roles**, **Cohorts**, **People** and those added by other plugins.

## Preconditions

- The administrator holds `local/multidash:assign`.
- The dashboard is a dashboard of the site and not **Moodle dashboard**.

## Postconditions

- Success: the rules are replaced by the ones chosen and the list shows them.
- Failure: the rules stay as they were.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Who can see it** in the row or in edit mode. | Opens the dialog with the current rules. |
| 2 | Chooses everyone, roles, cohorts or people. |  |
| 3 | Selects **Save changes**. | Replaces the rules of the dashboard. |
| 4 |  | Updates the row, or leaves edit mode when it was asked on the way out (RN-015). |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | Nobody can see the dashboard and the editor leaves edit mode. | Opens the dialog first (RN-015). | Step 2 |
| A2 | 3 | Nothing is chosen. | Saves no rule: nobody sees the dashboard. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-003 | A person matches an audience when they match any of its rules. A role counts wherever it is assigned: system, category or course. A rule of a kind no plugin offers matches nobody. |
| RN-015 | While nobody can see a dashboard of the site, leaving edit mode asks who can see it first. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
