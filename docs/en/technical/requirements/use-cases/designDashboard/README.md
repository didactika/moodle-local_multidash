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
entryPoints:
interface: screens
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
| Domain entities | Dashboard, Design, Layout |

## Context

In edit mode, **Design** opens a panel at the side of the page. Most options are seen on the dashboard as they are chosen; nothing is saved until **Save changes**.

How it is done: [Design a dashboard](page:guides/managers/design).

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
| 2 | Changes the options. | Shows each change on the dashboard, or says that it will be seen once saved. |
| 3 | Selects **Save changes**. | Checks and saves the design (RN-014), and closes the panel. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | The editor selects **Custom colour**. | Opens the colour picker of the browser and shows the colour chosen. | Step 2 |
| A2 | 2 | The editor selects **Cancel**. | Shows the dashboard as it was. | End |
| A3 | 3 | The change cannot be saved. | Says so and keeps the panel open. | Step 2 |
| A4 | 3 | The title or the block drawer changed. | Loads the page again. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-014 | A colour is one of the six named colours or a custom property of the theme, written `var:--name`, both following the theme, or a custom colour, written `#rrggbb`, which stays the same. |
| RN-018 | Creating, changing and deleting a dashboard, of the site or personal, is written to the log of the site, with who did it. Moving it in its list is not. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)

| Field | Goes to |
| --- | --- |
| Page | `Layout.width` |
| Block drawer | `Layout.drawer` |
| Show the name as the title of the page | `Design.showtitle` |
| Show the description | `Design.showdescription` |
| Blocks | `Design.surface` |
| Space between blocks | `Design.density` |
| Colour | `Design.accent` |
