---
id: UC-018
name: changeDashboardStatus
title: Enable or disable a dashboard
actor: Administrator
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

# UC-018 Enable or disable a dashboard

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/changeDashboardStatus/README.md) | [Design](../../../design/use-cases/changeDashboardStatus/README.md) | [Implementation](../../../implementation/use-cases/changeDashboardStatus/README.md) | [Tests](../../../implementation/use-cases/changeDashboardStatus/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Administration |
| Goal | Decide when people can use a dashboard of the site. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-004 |
| Domain entities | Dashboard |

## Context

A disabled dashboard keeps its blocks, design and audience, and nobody finds it. It can be prepared while it is disabled.

How it is done: [Manage the list of dashboards](page:guides/managers/manage-the-list).

## Preconditions

- The administrator has `local/multidash:managesite`.
- The dashboard is of the site (RN-017).

## Postconditions

- Success: the dashboard has the other status and the list shows it.
- Failure: the status stays as it was.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Disable** or **Enable** on a row. | Changes the status. |
| 2 |  | Draws the list again and says the new status. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The dashboard is **Moodle dashboard**. | Offers it to nobody, or to everyone again (RN-006). | Step 2 |
| A2 | 1 | The change cannot be saved. | Says so and leaves the status as it was. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-001 | A person sees the dashboards of the site that are enabled and whose audience they match, **Moodle dashboard** while it is enabled, and their own dashboards while they may manage them: those of the site first, in the order of the list, then their own. |
| RN-006 | **Moodle dashboard** is never deleted, copied, exported, given an audience or edited by the plugin; it is ordered, enabled and disabled like the others. |
| RN-017 | A personal dashboard is always enabled: only the dashboards of the site are enabled and disabled. |
| RN-018 | Creating, changing and deleting a dashboard, of the site or personal, is written to the log of the site, with who did it. Moving it in its list is not. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
