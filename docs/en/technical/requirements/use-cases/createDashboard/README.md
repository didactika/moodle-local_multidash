---
id: UC-014
name: createDashboard
title: Create a dashboard
actor: Editor
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003
includes:
extends:
entryPoints:
interface: screens
---

# UC-014 Create a dashboard

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/createDashboard/README.md) | [Design](../../../design/use-cases/createDashboard/README.md) | [Implementation](../../../implementation/use-cases/createDashboard/README.md) | [Tests](../../../implementation/use-cases/createDashboard/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Editor |
| Package | Administration |
| Goal | Have a new dashboard, with the blocks of the standard one, ready to be arranged. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-003 |
| Domain entities | Dashboard, Block, Choice |

## Context

**New dashboard**, in **Site dashboards** or in **My dashboards**, asks for a name and a description, and opens the new dashboard in edit mode.

How it is done: [Create a dashboard](page:guides/managers/create-a-dashboard).

## Preconditions

- The editor has `local/multidash:managesite` for a dashboard of the site, or `local/multidash:manageown` and `local/multidash:view` for a personal one.

## Postconditions

- Success: the dashboard exists, with a welcome text and the blocks of the standard Dashboard, and is open in edit mode.
- Failure: nothing is created.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **New dashboard**. | Asks for the name, the description and, for the site, the status. |
| 2 | Fills them in and selects **Create and add blocks**. | Creates the dashboard and copies the blocks of the standard Dashboard. |
| 3 |  | Opens the dashboard in edit mode. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | The name is empty. | Asks for it and creates nothing. | Step 2 |
| A2 | 2 | The editor cancels. | Goes back to the list. | End |
| A3 | 3 | The dashboard is personal and its owner may change between dashboards. | Makes it the dashboard in use. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-004 | A layout has from 1 to 12 sections; a section has from 1 to 4 columns on a grid of 12, each at least 2 wide. Widths that break this are split evenly among the same number of columns. |
| RN-017 | A personal dashboard is always enabled: only the dashboards of the site are enabled and disabled. |
| RN-018 | Creating, changing and deleting a dashboard, of the site or personal, is written to the log of the site, with who did it. Moving it in its list is not. |
| RN-019 | A description keeps the format it was written in, also when the dashboard is copied or imported. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
