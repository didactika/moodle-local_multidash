---
id: UC-010
name: importDashboards
title: Import dashboards
actor: Editor
package: Exchange
status: draft
origin: code
sourceOfTruth: code
requirement: RF-010
includes:
extends:
entryPoints:
interface: screens
---

# UC-010 Import dashboards

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/importDashboards/README.md) | [Design](../../../design/use-cases/importDashboards/README.md) | [Implementation](../../../implementation/use-cases/importDashboards/README.md) | [Tests](../../../implementation/use-cases/importDashboards/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Editor |
| Package | Exchange |
| Goal | Create dashboards from a file after reviewing what this site lacks. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-010 |
| Domain entities | ExchangeFile, Dashboard, Block, AudienceRule |

## Context

**Import** opens a dialog with three steps: **File**, **Review** and **Result**. The review lists the dashboards of the file, the warnings and the targets that this site does not have.

How it is done: [Import and export dashboards](page:guides/managers/import-and-export).

## Preconditions

- The editor has `local/multidash:import`, and `local/multidash:managesite` for **Site dashboards** or `local/multidash:manageown` and `local/multidash:view` for **My dashboards**.

## Postconditions

- Success: the chosen dashboards exist, with their blocks, at the end of the list.
- Failure: nothing is created and the reason is shown.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Chooses a file and selects **Read the file**. | Checks the file (RN-010) and looks for its targets on this site (RN-011). |
| 2 |  | Shows the dashboards, the warnings and **Not found on this site**. |
| 3 | Chooses the dashboards, the replacements and **Enable the dashboards now**, and selects **Import**. | Creates the dashboards, their blocks and their rules. |
| 4 |  | Shows the result and draws the list again. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The file is not one of dashboards, is too large, is newer, or holds none or more than 50. | Says why and stays in the first step. | Step 1 |
| A2 | 3 | A replacement is not one of the choices of its kind. | Creates nothing and says so. | Step 3 |
| A3 | 3 | The editor may not choose who sees dashboards, or imports into **My dashboards**. | Creates the dashboards without the audience of the file. | Step 4 |
| A4 | 2 | The editor selects **Choose another file**. | Goes back to the first step. | Step 1 |
| A5 | 2 | A block is not installed, or the editor may not add it. | Warns that the block is left out. | Step 3 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-010 | An import file holds from 1 to 50 dashboards, up to 4 MB, and a format version that is not newer than the plugin; the first 100 blocks of each dashboard are read. Nothing is created before the review. A value of the file that has a wrong type takes its default. |
| RN-011 | On import, roles are found by short name, cohorts by ID or name, people by username. A target that is not found is replaced by one of the choices of its kind or left out. A target that is found is shown with the name it has on this site. |
| RN-018 | Creating, changing and deleting a dashboard, of the site or personal, is written to the log of the site, with who did it. Moving it in its list is not. |
| RN-019 | A description keeps the format it was written in, also when the dashboard is copied or imported. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)

| Field | Goes to |
| --- | --- |
| File | `ExchangeFile.dashboards` |
| Enable the dashboards now | `Dashboard.enabled` |
| Cohort "First year" | `AudienceRule.targetid` |
