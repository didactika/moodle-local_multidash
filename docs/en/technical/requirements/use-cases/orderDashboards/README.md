---
id: UC-004
name: orderDashboards
title: Order, enable and disable the dashboards
actor: Administrator
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-004
includes:
extends:
---

# UC-004 Order, enable and disable the dashboards

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/orderDashboards/README.md) | [Design](../../../design/use-cases/orderDashboards/README.md) | [Implementation](../../../implementation/use-cases/orderDashboards/README.md) | [Tests](../../../implementation/use-cases/orderDashboards/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Administration |
| Goal | Decide which dashboard is found first and which ones are seen at all. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-004 |
| Domain entities | Dashboard |

## Context

The order of **Site dashboards** is the order of **Change dashboard**, and a person who can see several starts with the first. An administrator drags rows, or moves them with the arrow keys, and enables or disables them.

## Preconditions

- The administrator holds `local/multidash:managesite`.
- No search or filter is applied, for ordering.

## Postconditions

- Success: the new order or status is saved and the list is drawn again.
- Failure: the list stays as it was and an error is shown.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Drags a row by its handle, or presses the up or down arrow key on it. | Computes how many places it moves. |
| 2 |  | Saves the move through the web service. |
| 3 |  | Answers with the list in its new order and draws it. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | A search or a filter is applied. | The handles are disabled. | End |
| A2 | 1 | The administrator selects **Disable** or **Enable** in **More actions**. | Saves the status; a disabled dashboard is seen by nobody (RN-001). | End |
| A3 | 2 | The server refuses. | Shows the error and keeps the list. | Step 1 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-001 | A person sees the dashboards of the site that are enabled and whose audience they match, **Moodle dashboard** while it is enabled, and their own dashboards: those of the site first, in the order of the list, then their own. |
| RN-006 | **Moodle dashboard** is never deleted, copied, exported, given an audience or edited by the plugin; it is ordered, enabled and disabled like the others. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
