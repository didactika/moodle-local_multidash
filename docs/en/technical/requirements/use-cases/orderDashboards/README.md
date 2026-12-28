---
id: UC-004
name: orderDashboards
title: Order the dashboards
actor: Editor
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-004
includes:
extends:
entryPoints:
interface: screens
---

# UC-004 Order the dashboards

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/orderDashboards/README.md) | [Design](../../../design/use-cases/orderDashboards/README.md) | [Implementation](../../../implementation/use-cases/orderDashboards/README.md) | [Tests](../../../implementation/use-cases/orderDashboards/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Editor |
| Package | Administration |
| Goal | Decide which dashboard people find first. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-004 |
| Domain entities | Dashboard |

## Context

The order of **Site dashboards** decides which dashboard a person finds before choosing one. In **My dashboards** it decides the order in which the owner sees their own.

How it is done: [Manage the list of dashboards](page:guides/managers/manage-the-list).

## Preconditions

- The editor may change the dashboard; **Moodle dashboard** is ordered with `local/multidash:managesite`.
- The list is not narrowed by a search or a filter.

## Postconditions

- Success: the dashboard is in its new place.
- Failure: the order stays as it was.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Drags the handle of a row to another place. | Shows the row in its new place. |
| 2 |  | Saves the order and draws the list again. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The editor uses the up and down arrow keys on the handle. | Moves the row one place. | Step 2 |
| A2 | 1 | The list is searched or filtered. | Disables the handles. | End |
| A3 | 2 | The change cannot be saved. | Says so and draws the list as it was. | Step 1 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-002 | The dashboard a person finds is the one chosen in this session; otherwise the remembered one, when the site and the person remember and it is still available; otherwise the first one. Without `local/multidash:switch` it is always the first one. |
| RN-006 | **Moodle dashboard** is never deleted, copied, exported, given an audience or edited by the plugin; it is ordered, enabled and disabled like the others. |
| RN-007 | A personal dashboard is changed only by its owner. Whoever has `local/multidash:viewothers` sees and previews it, and deletes it only if they also have `local/multidash:managesite`. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
