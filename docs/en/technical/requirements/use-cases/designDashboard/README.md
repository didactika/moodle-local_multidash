---
id: UC-006
name: designDashboard
title: Design a dashboard
actor: Editor
package: Layout
status: draft
origin: code
sourceOfTruth: code
requirement: RF-006
includes:
extends:
---

# UC-006 Design a dashboard

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/designDashboard/README.md) | [Design](../../../design/use-cases/designDashboard/README.md) | [Implementation](../../../implementation/use-cases/designDashboard/README.md) | [Tests](../../../implementation/use-cases/designDashboard/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Editor |
| Package | Layout |
| Goal | Choose the title, page width, block drawer, frame, spacing and colour of a dashboard. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-006 |
| Domain entities | Dashboard, Design |

## Context

In edit mode, **Design** opens a panel at the side of the page; on a wide screen the page makes room for it, as it does for the drawers of Moodle. The dashboard shows most choices as they are made; nothing is kept until **Save changes**.

## Preconditions

- The editor may change the dashboard.
- Edit mode is on.

## Postconditions

- Success: the design is saved and the dashboard is drawn with it.
- Failure: the dashboard keeps its design.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Design**. | Opens the panel with the current design. |
| 2 | Changes title, description, page width, block drawer, blocks frame, spacing or colour. | Shows the change on the dashboard, or notes it will be seen once saved. |
| 3 | Selects **Save changes**. | Saves the design through the web service (RN-014). |
| 4 |  | Closes the panel; reloads when the drawer or the title changed. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | The editor selects **Custom colour**. | Opens the colour picker of the browser and shows the colour chosen. | Step 2 |
| A2 | 3 | The editor selects **Cancel**. | Puts the dashboard back as it was. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-014 | A colour is one of the six named colours or a custom property of the theme, written `var:--name`, both following the theme, or a custom colour, written `#rrggbb`, which stays the same. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
