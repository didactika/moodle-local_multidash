---
id: UC-013
name: addAudienceTypes
title: Add kinds of audience
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Add kinds of audience — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/addAudienceTypes/README.md) | **Analysis** | [Design](../../../design/use-cases/addAudienceTypes/README.md) | [Implementation](../../../implementation/use-cases/addAudienceTypes/README.md) | [Tests](../../../implementation/use-cases/addAudienceTypes/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/addAudienceTypes/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| Hook | boundary | The point where other plugins add kinds. |
| Registry | control | Collects the core kinds and the added ones. |
| Audience type | entity | A kind: its name, label, picker, match and exchange. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The core kinds go first, so another plugin cannot take their names.
