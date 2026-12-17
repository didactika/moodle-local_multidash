---
id: UC-013
name: addAudienceTypes
title: Add kinds of audience
actor: Integration
package: Audience
status: draft
origin: code
sourceOfTruth: code
requirement: RF-013
includes:
extends:
---

# UC-013 Add kinds of audience

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/addAudienceTypes/README.md) | [Design](../../../design/use-cases/addAudienceTypes/README.md) | [Implementation](../../../implementation/use-cases/addAudienceTypes/README.md) | [Tests](../../../implementation/use-cases/addAudienceTypes/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Integration |
| Package | Audience |
| Goal | Let another plugin offer its own kind of audience. |
| Type | Secondary, real |
| Level | Subfunction |
| Requirement | RF-013 |
| Domain entities | Audience type, Audience rule |

## Context

Another plugin registers a callback for the hook `\local_multidash\hook\audience_types` and adds a subclass of `audience_type`. The new kind appears in **Who can see it**, in the lists and in the files.

## Preconditions

- The other plugin is installed and its callback is registered in `db/hooks.php`.

## Postconditions

- Success: the kind is offered everywhere the core kinds are.
- Failure: the kind is left out and a debugging message says why.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Registers a callback for the hook. |  |
| 2 |  | Dispatches the hook the first time the kinds are needed. |
| 3 | Adds its kind with `add()`. | Checks its name (RN-013) and keeps it after the core kinds. |
| 4 |  | Uses it in the dialog, the resolver, the lists, the export and the import. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 3 | The name is not valid or is taken. | Leaves the kind out with a debugging message. | End |
| A2 | 4 | The plugin is removed later. | Keeps its rules, which match nobody (RN-003). | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-003 | A person matches an audience when they match any of its rules. A role counts wherever it is assigned: system, category or course. A rule of a kind no plugin offers matches nobody. |
| RN-013 | A kind of audience has a unique name of lowercase letters, digits and underscores, at most 40 characters; a kind with an invalid or taken name is left out. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
