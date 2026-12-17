---
id: UC-010
name: importDashboards
title: Import dashboards
actor: Administrator
package: Exchange
status: draft
origin: code
sourceOfTruth: code
requirement: RF-010
includes:
extends:
---

# UC-010 Import dashboards

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/importDashboards/README.md) | [Design](../../../design/use-cases/importDashboards/README.md) | [Implementation](../../../implementation/use-cases/importDashboards/README.md) | [Tests](../../../implementation/use-cases/importDashboards/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Exchange |
| Goal | Create dashboards from a file after reviewing what this site lacks. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-010 |
| Domain entities | Exchange file, Dashboard, Block, Audience rule |

## Context

**Import** opens a dialog in three steps: **File**, **Review**, **Result**. The review lists the dashboards of the file, the warnings and the targets this site does not have.

## Preconditions

- The administrator holds `local/multidash:import`, and `local/multidash:managesite` for **Site dashboards** or `local/multidash:manageown` for **My dashboards**.

## Postconditions

- Success: the dashboards chosen exist, with their blocks, at the end of the list.
- Failure: nothing is created and the step says why.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Chooses a file and selects **Read the file**. | Checks the file (RN-010) and plans the import. |
| 2 |  | Shows the dashboards, the warnings and **Not found on this site** (RN-011). |
| 3 | Chooses the dashboards, the replacements and **Enable the dashboards now**, and selects **Import**. | Creates the dashboards, their blocks and their rules. |
| 4 |  | Shows the result and draws the list again. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The file is not valid, too big, holds no dashboard or more than 50, or is newer. | Says why and stays on the first step. | Step 1 |
| A2 | 3 | A replacement is not one of the choices of its kind. | Refuses the import. | Step 3 |
| A3 | 3 | The administrator may not choose who sees dashboards, or imports into **My dashboards**. | Creates the dashboards without audience. | Step 4 |
| A4 | 2 | The administrator selects **Choose another file**. | Goes back to the first step. | Step 1 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-010 | An import file holds from 1 to 50 dashboards, up to 4 MB and 100 blocks per dashboard, and a format version that is not newer than the plugin. Nothing is created before the review. |
| RN-011 | On import, roles are found by short name, cohorts by ID or name, people by username. A target that is not found is replaced by one of the choices of its kind or left out. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
