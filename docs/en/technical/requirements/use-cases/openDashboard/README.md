---
id: UC-001
name: openDashboard
title: Open the dashboard
actor: User
package: Dashboards
status: draft
origin: code
sourceOfTruth: code
requirement: RF-001, RF-014
includes:
extends:
entryPoints:
interface: screens
---

# UC-001 Open the dashboard

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/openDashboard/README.md) | [Design](../../../design/use-cases/openDashboard/README.md) | [Implementation](../../../implementation/use-cases/openDashboard/README.md) | [Tests](../../../implementation/use-cases/openDashboard/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | User |
| Package | Dashboards |
| Goal | Find the dashboard meant for oneself when opening Dashboard. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-001, RF-014 |
| Domain entities | Dashboard, Layout, AudienceRule, Choice, Settings |

## Context

A logged-in person opens **Dashboard**, or the start page of the site takes them to it. The plugin decides which of the dashboards they can see is theirs, and draws it with its sections, columns, blocks and design.

How it is done: [Use your dashboards](page:guides/use-your-dashboards).

## Preconditions

- The person is logged in and is not a guest.
- The person has `local/multidash:view`.

## Postconditions

- Success: the person sees their dashboard, with **Change dashboard** when there is something to choose or to do.
- Failure: the person sees the standard Dashboard of Moodle.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens **Dashboard**. | Finds the dashboards the person can see (RN-001, RN-003) and the one they should find (RN-002). |
| 2 |  | Takes the person to that dashboard when it is not **Moodle dashboard** (RN-016). |
| 3 |  | Draws the title, the description, the sections, the blocks and the menu **Change dashboard**. |
| 4 | Uses the blocks. |  |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person can see no dashboard, or the one they should find is **Moodle dashboard**. | Leaves the standard Dashboard, with the menu when **Moodle dashboard** is available. | End |
| A2 | 2 | **Open these dashboards in place of the standard one** is off. | Leaves the standard Dashboard; the dashboards are reached by their own address or as the start page. | End |
| A3 | 3 | **Sections can be folded** is on. | Draws on each section the line that folds it, folded as the person left it (UC-022). | Step 4 |
| A4 | 1 | The address names a dashboard that does not exist or that the person cannot see. | Takes the person to the dashboard they should find, with a warning. | Step 3 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-001 | A person sees the dashboards of the site that are enabled and whose audience they match, **Moodle dashboard** while it is enabled, and their own dashboards while they may manage them: those of the site first, in the order of the list, then their own. |
| RN-002 | The dashboard a person finds is the one chosen in this session; otherwise the remembered one, when the site and the person remember and it is still available; otherwise the first one. Without `local/multidash:switch` it is always the first one. |
| RN-003 | A person matches an audience when they match any of its rules. A role counts wherever it is assigned: system, category or course. A rule of a kind no plugin offers matches nobody. |
| RN-016 | With the setting on, opening `/my/` takes a person to the dashboard they should find, unless it is **Moodle dashboard** or the request edits, resets or sets the standard dashboard. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
