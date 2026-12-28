---
id: UC-005
name: arrangeSections
title: Arrange sections and columns
actor: Editor
package: Layout
status: draft
origin: code
sourceOfTruth: code
requirement: RF-005
includes:
extends:
entryPoints:
interface: screens
---

# UC-005 Arrange sections and columns

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/arrangeSections/README.md) | [Design](../../../design/use-cases/arrangeSections/README.md) | [Implementation](../../../implementation/use-cases/arrangeSections/README.md) | [Tests](../../../implementation/use-cases/arrangeSections/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Editor |
| Package | Layout |
| Goal | Lay out the blocks of a dashboard in sections and columns. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-005 |
| Domain entities | Dashboard, Layout, Section, Block |

## Context

In edit mode each section has a handle, a menu **Columns** and a button to remove it. Between two sections there is **Add a section**, and between two columns a line to drag. Every change is saved at once, and the blocks follow the columns.

How it is done: [Arrange sections and columns](page:guides/managers/arrange-sections).

## Preconditions

- The editor may change the dashboard.
- Edit mode is on.

## Postconditions

- Success: the sections are saved and the blocks are where the layout says.
- Failure: the layout stays as it was.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Adds a section, chooses other columns, or drags a line or a section. | Shows the change on the dashboard. |
| 2 |  | Corrects the sections (RN-004) and saves them. |
| 3 |  | Moves the blocks of the columns and sections that are gone (RN-005). |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The dashboard already has 12 sections. | Disables **Add a section**. | End |
| A2 | 1 | The editor removes a section. | Says where its blocks go and asks to confirm when it has any; then removes it. | Step 2 |
| A3 | 1 | The dashboard has one section. | Disables the button to remove it. | End |
| A4 | 2 | The change cannot be saved. | Says so and shows the layout as it was. | Step 1 |
| A5 | 1 | The editor uses the arrow keys on the handle of a section or on the line between two columns. | Moves the section one place or the line one unit of the grid. | Step 2 |
| A6 | 1 | The editor turns **Keep empty columns** on or off. | Keeps the space of the empty columns, or shares it among the others. | Step 2 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-004 | A layout has from 1 to 12 sections; a section has from 1 to 4 columns on a grid of 12, each at least 2 wide. Widths that break this are split evenly among the same number of columns. |
| RN-005 | A change of layout never deletes a block: the blocks of a column that is gone go to the last column left of its section; those of a section that is gone go to the first column of the section above, or of the first section. |
| RN-018 | Creating, changing and deleting a dashboard, of the site or personal, is written to the log of the site, with who did it. Moving it in its list is not. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
