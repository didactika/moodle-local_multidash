---
id: UC-017
name: deleteDashboard
title: Delete a dashboard
actor: Editor, Auditor
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003, RF-011
includes:
extends:
entryPoints:
interface: screens
---

# UC-017 Delete a dashboard

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/deleteDashboard/README.md) | [Design](../../../design/use-cases/deleteDashboard/README.md) | [Implementation](../../../implementation/use-cases/deleteDashboard/README.md) | [Tests](../../../implementation/use-cases/deleteDashboard/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Editor, Auditor |
| Package | Administration |
| Goal | Remove a dashboard that is no longer needed. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-003, RF-011 |
| Domain entities | Dashboard, Block, AudienceRule, Choice |

## Context

**Delete** is in the actions of a row, in the three lists. An auditor who also manages the site can delete a personal dashboard that should not be there.

How it is done: [Manage the list of dashboards](page:guides/managers/manage-the-list).

## Preconditions

- The person may delete the dashboard: theirs, one of the site with `local/multidash:managesite`, or a personal one of another with `local/multidash:viewothers` as well (RN-006, RN-007).

## Postconditions

- Success: the dashboard no longer exists and whoever used it finds another one (RN-009).
- Failure: the dashboard stays as it was.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Delete**. | Asks to confirm, with the name of the dashboard. For a personal dashboard of someone else it also says whose it is and offers **Notify {owner}**, on by default (RN-020). |
| 2 | Confirms. | Deletes the dashboard, its blocks, its rules and the choices that point to it (RN-009) and, with the notice asked for, tells the owner afterwards. |
| 3 |  | Draws the list again. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | The person cancels. | Deletes nothing. | End |
| A2 | 2 | The dashboard cannot be deleted. | Says so and leaves the list as it was. | End |
| A3 | 2 | The notice cannot be sent. | Keeps the deletion and says that the notice could not be sent. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-006 | **Moodle dashboard** is never deleted, copied, exported, given an audience or edited by the plugin; it is ordered, enabled and disabled like the others. |
| RN-007 | A personal dashboard is changed only by its owner. Whoever has `local/multidash:viewothers` sees and previews it, and deletes it only if they also have `local/multidash:managesite`. |
| RN-009 | Deleting a dashboard deletes its blocks, its audience and the choices that point to it. |
| RN-018 | Creating, changing and deleting a dashboard, of the site or personal, is written to the log of the site, with who did it. Moving it in its list is not. |
| RN-020 | Whoever deletes the personal dashboard of someone else may tell its owner. Nobody is told about a dashboard of the site or of one's own, nor is a deleted or suspended account. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
