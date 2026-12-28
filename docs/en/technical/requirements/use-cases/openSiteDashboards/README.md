---
id: UC-019
name: openSiteDashboards
title: Open the dashboards of the site
actor: Administrator
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-017
includes:
extends:
entryPoints:
interface: screens
---

# UC-019 Open the dashboards of the site

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/openSiteDashboards/README.md) | [Design](../../../design/use-cases/openSiteDashboards/README.md) | [Implementation](../../../implementation/use-cases/openSiteDashboards/README.md) | [Tests](../../../implementation/use-cases/openSiteDashboards/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Administration |
| Goal | Find a dashboard of the site and see its order, status and audience. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-017 |
| Domain entities | Dashboard, AudienceRule |

## Context

**Site dashboards** is where the administrator starts: from it they create, order, enable, edit, give, export and delete the dashboards other people use.

How it is done: [Manage the list of dashboards](page:guides/managers/manage-the-list).

## Preconditions

- The administrator has `local/multidash:managesite`.

## Postconditions

- Success: the administrator sees the dashboards they look for.
- Failure: the list is not shown.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens **Site dashboards**. | Shows the first page of the list, in its order. |
| 2 | Searches by name, or filters by **Enabled** or **Disabled**. | Shows the dashboards that match. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | No dashboard matches. | Says so and offers to clear the search and the filters. | Step 2 |
| A2 | 1 | The list has more than one page. | Shows the pages, and the page chosen. | Step 2 |
| A3 | 1 | There are no dashboards of the site yet. | Says so and offers **New dashboard**. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-002 | The dashboard a person finds is the one chosen in this session; otherwise the remembered one, when the site and the person remember and it is still available; otherwise the first one. Without `local/multidash:switch` it is always the first one. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)

| Field | Goes to |
| --- | --- |
| Search dashboards | `Dashboard.name` |
