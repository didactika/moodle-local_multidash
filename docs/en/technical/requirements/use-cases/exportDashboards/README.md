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
| Goal | Save dashboards, with their blocks and audience, in a file. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-009 |
| Domain entities | Dashboard, Block, Audience rule, Exchange file |

## Context

**Export all** saves every dashboard of a list; **Export** in a row saves one. The file describes the targets of the audience by what identifies them on any site.

## Preconditions

- The editor may change the dashboards exported.

## Postconditions

- Success: a JSON file is downloaded.
- Failure: nothing is downloaded and the error is shown.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Export all** or **Export**. | Reads the dashboards of the list, leaving out **Moodle dashboard** (RN-006). |
| 2 |  | Writes, for each one, its fields, layout, design, blocks and audience. |
| 3 |  | Sends the file, named after the dashboard or *dashboards*, with the date. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | A kind of audience cannot be exported. | Leaves its rules out. | Step 3 |
| A2 | 2 | A block has files. | Marks it with `files: true`; the files are not in the file. | Step 3 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-006 | **Moodle dashboard** is never deleted, copied, exported, given an audience or edited by the plugin; it is ordered, enabled and disabled like the others. |
| RN-011 | On import, roles are found by short name, cohorts by ID or name, people by username. A target that is not found is replaced by one of the choices of its kind or left out. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
