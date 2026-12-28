---
id: UC-021
name: rememberChoice
title: Remember my choice
actor: User
package: Dashboards
status: draft
origin: code
sourceOfTruth: code
requirement: RF-002
includes:
extends:
entryPoints:
interface: screens
---

# UC-021 Remember my choice

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/rememberChoice/README.md) | [Design](../../../design/use-cases/rememberChoice/README.md) | [Implementation](../../../implementation/use-cases/rememberChoice/README.md) | [Tests](../../../implementation/use-cases/rememberChoice/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | User |
| Package | Dashboards |
| Goal | Decide whether the dashboard in use is found again the next time. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-002 |
| Domain entities | Choice, Settings |

## Context

**Remember my choice** is a check in the menu **Change dashboard**. It is on until the person turns it off, and exists only when the site keeps the choices.

How it is done: [Use your dashboards](page:guides/use-your-dashboards).

## Preconditions

- **Remember the dashboard chosen** is on for the site.
- The person can change between dashboards.

## Postconditions

- Success: the choice is kept for the next time, or forgotten.
- Failure: the check goes back to what it was.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Remember my choice**. | Shows the check changed. |
| 2 |  | Keeps the dashboard in use for the next time (RN-002). |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The check was on. | Turns it off and forgets the kept dashboard; the one of the session does not change. | End |
| A2 | 2 | The change cannot be saved, or the site no longer keeps the choices. | Turns the check back and says why. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-002 | The dashboard a person finds is the one chosen in this session; otherwise the remembered one, when the site and the person remember and it is still available; otherwise the first one. Without `local/multidash:switch` it is always the first one. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)

| Field | Goes to |
| --- | --- |
| Remember my choice | `Choice.remember` |
