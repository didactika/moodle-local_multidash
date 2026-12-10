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
| Domain entities | Layout, Section, Block |

## Context

In edit mode each section has a handle, a **Columns** menu and a remove button; between sections there is **Add a section**; between two columns there is a line to drag. Every change is saved at once, and the blocks follow the columns.

## Preconditions

- The editor may change the dashboard: `local/multidash:managesite` for a dashboard of the site, or its owner with `local/multidash:manageown`.
- Edit mode is on.

## Postconditions

- Success: the sections are saved and the blocks are where the layout says.
- Failure: the layout stays as it was.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Add a section** and a split, or another split in **Columns**, or drags a line or a section. | Builds the new list of sections. |
| 2 |  | Saves it through the web service, which cleans it (RN-004). |
| 3 |  | Moves the blocks of the columns and sections that are gone (RN-005). |
| 4 |  | Draws the sections again, keeping the focus. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The dashboard already has 12 sections. | **Add a section** is disabled. | End |
| A2 | 1 | The editor removes a section and confirms. | Says where its blocks go and removes it. | Step 2 |
| A3 | 1 | The dashboard has one section. | Remove is disabled. | End |
| A4 | 2 | The server refuses. | Shows the error and draws the layout as it was. | Step 1 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-004 | A layout has from 1 to 12 sections; a section has from 1 to 4 columns on a grid of 12, each at least 2 wide. Widths that break this are split evenly among the same number of columns. |
| RN-005 | A change of layout never deletes a block: the blocks of a column that is gone go to the last column left of its section; those of a section that is gone go to the first column of the section above, or of the first section. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
