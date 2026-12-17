---
id: UC-003
name: manageDashboards
title: Create, change and delete a dashboard of the site
actor: Administrator
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003
includes:
extends:
---

# UC-003 Create, change and delete a dashboard of the site

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/manageDashboards/README.md) | [Design](../../../design/use-cases/manageDashboards/README.md) | [Implementation](../../../implementation/use-cases/manageDashboards/README.md) | [Tests](../../../implementation/use-cases/manageDashboards/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Administration |
| Goal | Prepare the dashboards that other people will see. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-003 |
| Domain entities | Dashboard, Block |

## Context

An administrator creates a dashboard from **Site dashboards**, gives it a name and a description, and lands in edit mode with the blocks of the default Dashboard. Later they rename it, duplicate it or delete it from the list.

## Preconditions

- The administrator holds `local/multidash:managesite`.

## Postconditions

- Success: the dashboard exists, changes or is deleted with its blocks.
- Failure: nothing changes and the form or the list says why.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **New dashboard**. | Shows the form: **Name**, **Description**, **Status**. |
| 2 | Fills it in and selects **Create and add blocks**. | Creates the dashboard at the end of the list, with a **Welcome** block and copies of the blocks of the default Dashboard. |
| 3 |  | Opens the dashboard in edit mode with a notice. |
| 4 | Arranges it ([UC-005](../arrangeSections/README.md)) and chooses who sees it ([UC-007](../chooseAudience/README.md)). |  |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | The name is empty. | The form asks for it. | Step 2 |
| A2 | 1 | The administrator selects **Name and description** on a dashboard. | Opens the form in a dialog and saves it without leaving the page. | End |
| A3 | 1 | The administrator selects **Duplicate** in a row. | Copies the dashboard with its blocks, disabled and without audience, at the end (RN-008). | End |
| A4 | 1 | The administrator selects **Delete** in a row and confirms. | Deletes the dashboard, its blocks, its audience and the choices that point to it (RN-009). | End |
| A5 | 1 | The row is **Moodle dashboard**. | Offers no duplicate, export or delete; **Edit** opens the default Dashboard page of Moodle (RN-006). | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-006 | **Moodle dashboard** is never deleted, copied, exported, given an audience or edited by the plugin; it is ordered, enabled and disabled like the others. |
| RN-008 | A copy of a dashboard of the site goes to the end of the list, disabled and without audience; a personal copy is enabled. |
| RN-009 | Deleting a dashboard deletes its blocks, its audience and the remembered choices that point to it. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
