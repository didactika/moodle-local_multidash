---
id: UC-011
name: reviewAllDashboards
title: Review every dashboard
actor: Auditor
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-011
includes:
extends:
---

# UC-011 Review every dashboard

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/reviewAllDashboards/README.md) | [Design](../../../design/use-cases/reviewAllDashboards/README.md) | [Implementation](../../../implementation/use-cases/reviewAllDashboards/README.md) | [Tests](../../../implementation/use-cases/reviewAllDashboards/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Auditor |
| Package | Administration |
| Goal | See, preview and delete any dashboard, personal ones included. |
| Type | Secondary, essential |
| Level | User goal |
| Requirement | RF-011 |
| Domain entities | Dashboard |

## Context

**All dashboards** is a report of every dashboard of the site and every personal dashboard, with its owner, for whoever holds `local/multidash:viewothers`.

## Preconditions

- The auditor holds `local/multidash:viewothers`.

## Postconditions

- Success: the auditor has seen, previewed or deleted the dashboards.
- Failure: nothing changes.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens **All dashboards**. | Lists every dashboard with kind filters, owner, layout, blocks, audience, status and last change. |
| 2 | Filters by **Site** or **Personal**, or searches by name or owner. | Narrows the list. |
| 3 | Selects **Preview**. | Shows the dashboard with a notice, without changing the choice of the auditor. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 3 | The auditor, who also holds `local/multidash:managesite`, selects **Delete** and confirms. | Deletes the dashboard, personal or of the site (RN-007, RN-009). | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-007 | A personal dashboard is changed only by its owner. Whoever has `local/multidash:viewothers` sees and previews it, and deletes it only if they also have `local/multidash:managesite`. |
| RN-009 | Deleting a dashboard deletes its blocks, its audience and the remembered choices that point to it. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
