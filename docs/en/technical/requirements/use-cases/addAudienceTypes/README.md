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
entryPoints:
interface: api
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
| Goal | Let another plugin give dashboards to people by its own criterion. |
| Type | Secondary, essential |
| Level | User goal |
| Requirement | RF-013 |
| Domain entities | AudienceType |

## Context

When the plugin gathers the kinds of audience it asks the other plugins for theirs. Each one says who matches, how its targets are chosen and how they travel to another site.

How it is done: [Add kinds of audience](page:guides/developers/add-kinds-of-audience).

## Preconditions

- The other plugin is installed.

## Postconditions

- Success: the kind is offered in **Who can see it** and its rules match people.
- Failure: the kind is left out and the others keep working.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Gives its kind of audience. | Checks its name (RN-013) and adds it to the others. |
| 2 |  | Uses it to choose, match and export the audience. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The name is not valid or is taken. | Leaves the kind out, and tells the developer when the name is not valid. | End |
| A2 | 2 | The other plugin was removed. | Keeps its rules, which match nobody (RN-003). | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-003 | A person matches an audience when they match any of its rules. A role counts wherever it is assigned: system, category or course. A rule of a kind no plugin offers matches nobody. |
| RN-013 | A kind of audience has a unique name of lowercase letters, digits and underscores, at most 40 characters; a kind with an invalid or taken name is left out. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
