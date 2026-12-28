---
id: UC-015
name: editDashboardDetails
title: Change the name and the description
actor: Editor
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003
includes:
extends:
entryPoints:
interface: screens
---

# UC-015 Change the name and the description

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/editDashboardDetails/README.md) | [Design](../../../design/use-cases/editDashboardDetails/README.md) | [Implementation](../../../implementation/use-cases/editDashboardDetails/README.md) | [Tests](../../../implementation/use-cases/editDashboardDetails/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Editor |
| Package | Administration |
| Goal | Say what a dashboard is and what it is for. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-003 |
| Domain entities | Dashboard |

## Context

In edit mode, **Name and description** opens a dialog on the dashboard, so that the editor sees both change without leaving it.

How it is done: [Create a dashboard](page:guides/managers/create-a-dashboard).

## Preconditions

- The editor may change the dashboard (RN-006, RN-007).
- Edit mode is on.

## Postconditions

- Success: the dashboard shows the new name and description.
- Failure: the dashboard keeps the ones it had.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Name and description**. | Opens the dialog with the current ones. |
| 2 | Changes them and selects **Save changes**. | Saves them and shows them on the dashboard. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | The name is empty. | Asks for it and keeps the dialog open. | Step 2 |
| A2 | 2 | The editor closes the dialog. | Changes nothing. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-006 | **Moodle dashboard** is never deleted, copied, exported, given an audience or edited by the plugin; it is ordered, enabled and disabled like the others. |
| RN-007 | A personal dashboard is changed only by its owner. Whoever has `local/multidash:viewothers` sees and previews it, and deletes it only if they also have `local/multidash:managesite`. |
| RN-018 | Creating, changing and deleting a dashboard, of the site or personal, is written to the log of the site, with who did it. Moving it in its list is not. |
| RN-019 | A description keeps the format it was written in, also when the dashboard is copied or imported. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
