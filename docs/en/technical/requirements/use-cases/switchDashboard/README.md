---
id: UC-002
name: switchDashboard
title: Change dashboard
actor: User
package: Dashboards
status: draft
origin: code
sourceOfTruth: code
requirement: RF-002
includes:
extends:
---

# UC-002 Change dashboard

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/switchDashboard/README.md) | [Design](../../../design/use-cases/switchDashboard/README.md) | [Implementation](../../../implementation/use-cases/switchDashboard/README.md) | [Tests](../../../implementation/use-cases/switchDashboard/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | User |
| Package | Dashboards |
| Goal | Open another of the dashboards one can see, and keep the choice. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-002 |
| Domain entities | Dashboard, Choice |

## Context

A person who can see several dashboards opens **Change dashboard** on the dashboard and picks another. The choice holds for the session and, when the site and the person allow it, for the next sessions.

## Preconditions

- The person holds `local/multidash:view` and `local/multidash:switch`.
- The person can see more than one dashboard.

## Postconditions

- Success: the chosen dashboard is shown and kept as the current one.
- Failure: the current dashboard does not change.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Change dashboard**. | Lists the dashboards the person can see, marking the current one. |
| 2 | Picks a dashboard. | Checks that the person can see it and keeps it as the choice of the session. |
| 3 |  | Keeps it in the preferences of the person when the site and the person remember (RN-002). |
| 4 |  | Draws the chosen dashboard. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | The dashboard is no longer available to the person. | Goes back to the current dashboard, with a warning that the dashboard does not exist or is not one they can see. | End |
| A2 | 1 | The person turns **Remember my choice** off or on. | Saves the preference without leaving the page, and the menu stays open. When off, forgets the remembered choice; when on, remembers the dashboard in use. | Step 1 |
| A3 | 1 | The person picks **Moodle dashboard**. | Shows the standard Dashboard of Moodle, with the menu. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-001 | A person sees the dashboards of the site that are enabled and whose audience they match, **Moodle dashboard** while it is enabled, and their own dashboards: those of the site first, in the order of the list, then their own. |
| RN-002 | The dashboard a person finds is the one chosen in this session; otherwise the remembered one, when the site and the person remember and it is still available; otherwise the first one. Without `local/multidash:switch` it is always the first one. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
