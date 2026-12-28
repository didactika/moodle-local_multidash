---
id: UC-011
name: reviewAllDashboards
title: Review all dashboards
actor: Auditor
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-011, RF-017
includes:
extends:
entryPoints:
interface: screens
---

# UC-011 Review all dashboards

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/reviewAllDashboards/README.md) | [Design](../../../design/use-cases/reviewAllDashboards/README.md) | [Implementation](../../../implementation/use-cases/reviewAllDashboards/README.md) | [Tests](../../../implementation/use-cases/reviewAllDashboards/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Auditor |
| Package | Administration |
| Goal | Know which dashboards exist on the site, personal ones included. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-011, RF-017 |
| Domain entities | Dashboard, AudienceRule |

## Context

**All dashboards** lists the dashboards of the site and the personal ones, with their owner, blocks, audience, status and last change.

How it is done: [Review all dashboards](page:guides/managers/all-dashboards).

## Preconditions

- The auditor has `local/multidash:viewothers`.

## Postconditions

- Success: the auditor sees the dashboards they look for.
- Failure: the list is not shown.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens **All dashboards**. | Shows the first page of the list, with the number of dashboards of each kind: those of the site first, in their order, then the personal ones, newest first. |
| 2 | Searches by name or owner, or filters by **Site** or **Personal**. | Shows the dashboards that match. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | No dashboard matches. | Says so and offers to clear the search and the filters. | Step 2 |
| A2 | 1 | The list has more than one page. | Shows the pages, and the page chosen. | Step 2 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-007 | A personal dashboard is changed only by its owner. Whoever has `local/multidash:viewothers` sees and previews it, and deletes it only if they also have `local/multidash:managesite`. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)

| Field | Goes to |
| --- | --- |
| Search by name or owner | `Dashboard.name` |
