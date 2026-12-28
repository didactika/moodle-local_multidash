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
| AudienceTypesApi | boundary | The place where other plugins give their kinds. |
| AudienceTypeController | control | Gathers the kinds of audience of Moodle and of other plugins. |
| AudienceType | entity | A kind of audience and the way it matches people. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `checkName` refuses it and `AudienceTypeController` does not add it. |
| A2 | `AudienceTypeController` no longer has the kind, so nobody matches its rules. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The four kinds of the plugin are added in the same way as those of others, so they have no advantage over them.
