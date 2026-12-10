---
id: UC-008
name: makeOwnDashboard
title: Make a dashboard of one's own
actor: User
package: Dashboards
status: draft
origin: code
sourceOfTruth: code
requirement: RF-008
includes:
extends:
---

# UC-008 Make a dashboard of one's own

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/makeOwnDashboard/README.md) | [Design](../../../design/use-cases/makeOwnDashboard/README.md) | [Implementation](../../../implementation/use-cases/makeOwnDashboard/README.md) | [Tests](../../../implementation/use-cases/makeOwnDashboard/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | User |
| Package | Dashboards |
| Goal | Copy a dashboard or start a new one that only oneself sees. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-008 |
| Domain entities | Dashboard, Block |

## Context

A person allowed to make their own dashboards selects **Make my own copy** in **Change dashboard**, or **New dashboard** in **My dashboards**. Their dashboards are listed after those of the site.

## Preconditions

- The person holds `local/multidash:manageown` and `local/multidash:view`.

## Postconditions

- Success: a personal dashboard exists, enabled, and is the current one.
- Failure: nothing is created.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Make my own copy** on a dashboard. | Copies it with its blocks as a personal dashboard of the person (RN-008). |
| 2 |  | Makes the copy the current dashboard and opens it with a notice. |
| 3 | Changes it in edit mode. | Saves as in [UC-005](../arrangeSections/README.md) and [UC-006](../designDashboard/README.md). |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person selects **New dashboard** in **My dashboards**. | Creates a personal dashboard from the blocks of the default Dashboard and opens it in edit mode. | Step 3 |
| A2 | 1 | The person is on **Moodle dashboard**. | **Make my own copy** is not offered (RN-006). | End |
| A3 | 3 | The person orders, duplicates, exports or deletes in **My dashboards**. | Does it on their own dashboards only (RN-007). | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-006 | **Moodle dashboard** is never deleted, copied, exported, given an audience or edited by the plugin; it is ordered, enabled and disabled like the others. |
| RN-007 | A personal dashboard is changed only by its owner. Whoever has `local/multidash:viewothers` sees and previews it, and deletes it only if they also have `local/multidash:managesite`. |
| RN-008 | A copy of a dashboard of the site goes to the end of the list, disabled and without audience; a personal copy is enabled. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
