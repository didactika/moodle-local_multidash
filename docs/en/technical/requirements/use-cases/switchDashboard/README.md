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
entryPoints:
interface: screens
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
| Goal | Move from the dashboard in use to another one the person can see. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-002 |
| Domain entities | Dashboard, Choice |

## Context

The menu **Change dashboard** lists the dashboards of the person, those **From the site** and **Mine**. The one they select is the one they find while their session lasts, and the next time when their choice is kept (UC-021).

How it is done: [Use your dashboards](page:guides/use-your-dashboards).

## Preconditions

- The person has `local/multidash:switch`.
- The person can see more than one dashboard.

## Postconditions

- Success: the chosen dashboard is open and is the one in use.
- Failure: the dashboard in use does not change.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens **Change dashboard**. | Shows the dashboards of the person, with the one in use marked. |
| 2 | Selects a dashboard. | Keeps the choice in the session, and for later when choices are kept (RN-002). |
| 3 |  | Opens the dashboard. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | The person selects **Moodle dashboard**. | Keeps the choice and opens the standard Dashboard. | End |
| A2 | 2 | The dashboard is no longer available to the person. | Opens the dashboard the person should find, with a warning. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-001 | A person sees the dashboards of the site that are enabled and whose audience they match, **Moodle dashboard** while it is enabled, and their own dashboards while they may manage them: those of the site first, in the order of the list, then their own. |
| RN-002 | The dashboard a person finds is the one chosen in this session; otherwise the remembered one, when the site and the person remember and it is still available; otherwise the first one. Without `local/multidash:switch` it is always the first one. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
