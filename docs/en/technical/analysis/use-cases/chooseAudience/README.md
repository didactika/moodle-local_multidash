---
id: UC-007
name: chooseAudience
title: Choose who sees a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Choose who sees a dashboard — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/chooseAudience/README.md) | **Analysis** | [Design](../../../design/use-cases/chooseAudience/README.md) | [Implementation](../../../implementation/use-cases/chooseAudience/README.md) | [Tests](../../../implementation/use-cases/chooseAudience/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/chooseAudience/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| Audience dialog | boundary | One field per kind of audience. |
| Audience form | control | Reads the rules and saves the ones chosen. |
| Audience types | control | Draw their own field and name their targets. |
| Assignment store | control | Writes the rules. |
| Audience rule | entity | A kind and a target. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The rules are a set per dashboard (unique kind and target), so saving replaces them as a whole.
