---
id: UC-020
name: openOwnDashboards
title: Open my dashboards
actor: User
package: Dashboards
status: draft
origin: code
sourceOfTruth: code
requirement: RF-008, RF-017
includes:
extends:
entryPoints:
interface: screens
---

# UC-020 Open my dashboards

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/openOwnDashboards/README.md) | [Design](../../../design/use-cases/openOwnDashboards/README.md) | [Implementation](../../../implementation/use-cases/openOwnDashboards/README.md) | [Tests](../../../implementation/use-cases/openOwnDashboards/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | User |
| Package | Dashboards |
| Goal | See the dashboards one made and choose what to do with them. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-008, RF-017 |
| Domain entities | Dashboard |

## Context

**My dashboards**, in the menu of any dashboard, lists the ones the person made. Only they see them; from here they create, edit, order, duplicate, export and delete them.

How it is done: [Make your own dashboards](page:guides/your-own-dashboards).

## Preconditions

- The person has `local/multidash:manageown` and `local/multidash:view`.

## Postconditions

- Success: the person sees their own dashboards and nobody else's.
- Failure: the list is not shown.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **My dashboards**. | Shows the dashboards of the person, in their order. |
| 2 | Searches by name, if needed. | Shows the ones that match. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person has not made any. | Says so and offers **New dashboard**. | End |
| A2 | 2 | None matches. | Says so and offers to clear the search. | Step 2 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-007 | A personal dashboard is changed only by its owner. Whoever has `local/multidash:viewothers` sees and previews it, and deletes it only if they also have `local/multidash:managesite`. |
| RN-017 | A personal dashboard is always enabled: only the dashboards of the site are enabled and disabled. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)

| Field | Goes to |
| --- | --- |
| Search your dashboards | `Dashboard.name` |
