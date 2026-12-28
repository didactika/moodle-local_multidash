---
id: UC-022
name: foldSection
title: Fold a section
actor: User
package: Dashboards
status: draft
origin: code
sourceOfTruth: code
requirement: RF-015
includes:
extends: openDashboard
entryPoints:
interface: screens
---

# UC-022 Fold a section

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/foldSection/README.md) | [Design](../../../design/use-cases/foldSection/README.md) | [Implementation](../../../implementation/use-cases/foldSection/README.md) | [Tests](../../../implementation/use-cases/foldSection/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | User |
| Package | Dashboards |
| Goal | Hide the part of a dashboard one does not need now. |
| Type | Secondary, essential |
| Level | Subfunction |
| Requirement | RF-015 |
| Domain entities | Section, Choice |

## Context

When the site allows it, each section of an open dashboard has a line that folds it. Each section stays as the person left it, on each dashboard.

How it is done: [Use your dashboards](page:guides/use-your-dashboards).

## Preconditions

- **Sections can be folded** is on for the site.
- The dashboard is open and edit mode is off.

## Postconditions

- Success: the section is folded and stays so the next time.
- Failure: the section folds and the person is told; the next time it is as it was.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects the line of a section. | Hides its blocks and leaves the line. |
| 2 |  | Keeps the section as folded for the person. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The section was folded. | Shows its blocks and forgets that it was folded. | End |
| A2 | 2 | The section cannot be kept. | Tells the person; the section stays as they left it. | End |

## Business rules

None: what is folded is only a preference of the person.

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
