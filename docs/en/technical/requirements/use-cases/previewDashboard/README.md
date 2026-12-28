---
id: UC-023
name: previewDashboard
title: Preview a dashboard
actor: Auditor
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-011
includes:
extends:
entryPoints:
interface: screens
---

# UC-023 Preview a dashboard

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/previewDashboard/README.md) | [Design](../../../design/use-cases/previewDashboard/README.md) | [Implementation](../../../implementation/use-cases/previewDashboard/README.md) | [Tests](../../../implementation/use-cases/previewDashboard/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Auditor |
| Package | Administration |
| Goal | See a dashboard as its people see it, without making it one's own. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-011 |
| Domain entities | Dashboard, Layout, Block |

## Context

**Preview**, on a row of **All dashboards**, opens a dashboard the auditor does not use, with a notice that says so.

How it is done: [Review all dashboards](page:guides/managers/all-dashboards).

## Preconditions

- The auditor has `local/multidash:viewothers`, or may change the dashboard.
- The dashboard is not **Moodle dashboard**.

## Postconditions

- Success: the auditor sees the dashboard; the one they use does not change.
- Failure: the auditor goes to their own dashboard, with a warning.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Preview**. | Draws the dashboard with a notice, and its blocks cannot be changed (RN-007). |
| 2 | Goes back to the list. |  |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The dashboard was deleted, or the person may not preview it. | Takes the person to their dashboard, with a warning. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-007 | A personal dashboard is changed only by its owner. Whoever has `local/multidash:viewothers` sees and previews it, and deletes it only if they also have `local/multidash:managesite`. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
