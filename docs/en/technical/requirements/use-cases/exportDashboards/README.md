---
id: UC-009
name: exportDashboards
title: Export dashboards
actor: Editor
package: Exchange
status: draft
origin: code
sourceOfTruth: code
requirement: RF-009
includes:
extends:
entryPoints:
interface: screens
---

# UC-009 Export dashboards

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/exportDashboards/README.md) | [Design](../../../design/use-cases/exportDashboards/README.md) | [Implementation](../../../implementation/use-cases/exportDashboards/README.md) | [Tests](../../../implementation/use-cases/exportDashboards/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Editor |
| Package | Exchange |
| Goal | Keep dashboards, with their blocks and audience, in a file. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-009 |
| Domain entities | Dashboard, Block, AudienceRule, ExchangeFile |

## Context

**Export all** keeps every dashboard of a list; **Export**, on a row, keeps one. The file names the targets of the audience by what identifies them on any site.

How it is done: [Import and export dashboards](page:guides/managers/import-and-export).

## Preconditions

- The editor may change the dashboards that are exported.

## Postconditions

- Success: the editor has the file.
- Failure: there is no file and the reason is shown.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Export all** or **Export**. | Reads the dashboards, leaving out **Moodle dashboard** (RN-006). |
| 2 |  | Writes the name, the layout, the design, the blocks and the audience of each one (RN-011). |
| 3 | Saves the file. |  |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | None of the dashboards may be exported. | Says that the dashboard is not available. | End |
| A2 | 2 | A block has files, such as images. | Notes that it had them; the files do not travel. | Step 3 |
| A3 | 2 | A target cannot be named on another site. | Leaves its rule out. | Step 3 |
| A4 | 1 | The file would hold the usernames and full names of people. | Says which data it holds and asks to continue; on cancelling there is no file (RN-021). | Step 2 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-006 | **Moodle dashboard** is never deleted, copied, exported, given an audience or edited by the plugin; it is ordered, enabled and disabled like the others. |
| RN-011 | On import, roles are found by short name, cohorts by ID or name, people by username. A target that is not found is replaced by one of the choices of its kind or left out. |
| RN-021 | A file that holds the usernames and full names of people is downloaded only after asking. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
