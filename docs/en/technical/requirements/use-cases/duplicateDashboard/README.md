---
id: UC-016
name: duplicateDashboard
title: Duplicate a dashboard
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

# UC-016 Duplicate a dashboard

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/duplicateDashboard/README.md) | [Design](../../../design/use-cases/duplicateDashboard/README.md) | [Implementation](../../../implementation/use-cases/duplicateDashboard/README.md) | [Tests](../../../implementation/use-cases/duplicateDashboard/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Editor |
| Package | Administration |
| Goal | Prepare a dashboard from another one without changing it. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-003 |
| Domain entities | Dashboard, Block |

## Context

**Duplicate**, in the actions of a row, copies the dashboard in the same list, with its layout, design and blocks.

How it is done: [Manage the list of dashboards](page:guides/managers/manage-the-list).

## Preconditions

- The editor may change the dashboard (RN-006, RN-007).

## Postconditions

- Success: the copy is at the end of the list (RN-008).
- Failure: nothing is created.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Duplicate**. | Copies the dashboard and its blocks (RN-008). |
| 2 |  | Draws the list again and says where the copy is. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The copy cannot be made. | Says so and leaves the list as it was. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-006 | **Moodle dashboard** is never deleted, copied, exported, given an audience or edited by the plugin; it is ordered, enabled and disabled like the others. |
| RN-007 | A personal dashboard is changed only by its owner. Whoever has `local/multidash:viewothers` sees and previews it, and deletes it only if they also have `local/multidash:managesite`. |
| RN-008 | A copy of a dashboard of the site goes to the end of the list, disabled and without audience; a personal copy is enabled. |
| RN-018 | Creating, changing and deleting a dashboard, of the site or personal, is written to the log of the site, with who did it. Moving it in its list is not. |
| RN-019 | A description keeps the format it was written in, also when the dashboard is copied or imported. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
