---
id: UC-008
name: makeOwnDashboard
title: Make a personal copy of a dashboard
actor: User
package: Dashboards
status: draft
origin: code
sourceOfTruth: code
requirement: RF-008
includes:
extends:
entryPoints:
interface: screens
---

# UC-008 Make a personal copy of a dashboard

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/makeOwnDashboard/README.md) | [Design](../../../design/use-cases/makeOwnDashboard/README.md) | [Implementation](../../../implementation/use-cases/makeOwnDashboard/README.md) | [Tests](../../../implementation/use-cases/makeOwnDashboard/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | User |
| Package | Dashboards |
| Goal | Start a dashboard of one's own from one the person already uses. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-008 |
| Domain entities | Dashboard, Block, Choice |

## Context

**Make my own copy**, in the menu of a dashboard of the site, copies it with its layout, design and blocks. Only the person who makes the copy sees it and changes it.

How it is done: [Make your own dashboards](page:guides/your-own-dashboards).

## Preconditions

- The person has `local/multidash:manageown`.
- The dashboard is one the person can see and is not **Moodle dashboard** (RN-006).

## Postconditions

- Success: the copy exists, is enabled and is open (RN-008).
- Failure: nothing is created.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Make my own copy**. | Copies the dashboard and its blocks for the person (RN-008). |
| 2 |  | Makes the copy the dashboard in use and opens it, saying its name. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The dashboard is no longer available, or is **Moodle dashboard**. | Says that the dashboard is not one the person can see and copies nothing. | End |
| A2 | 2 | The person may not change between dashboards. | Opens the copy without making it the one in use. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-006 | **Moodle dashboard** is never deleted, copied, exported, given an audience or edited by the plugin; it is ordered, enabled and disabled like the others. |
| RN-008 | A copy of a dashboard of the site goes to the end of the list, disabled and without audience; a personal copy is enabled. |
| RN-018 | Creating, changing and deleting a dashboard, of the site or personal, is written to the log of the site, with who did it. Moving it in its list is not. |
| RN-019 | A description keeps the format it was written in, also when the dashboard is copied or imported. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
