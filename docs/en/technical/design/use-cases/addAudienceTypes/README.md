---
id: UC-013
name: addAudienceTypes
title: Add kinds of audience
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Add kinds of audience — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/addAudienceTypes/README.md) | [Analysis](../../../analysis/use-cases/addAudienceTypes/README.md) | **Design** | [Implementation](../../../implementation/use-cases/addAudienceTypes/README.md) | [Tests](../../../implementation/use-cases/addAudienceTypes/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/addAudienceTypes/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `audience_types` | hook | `classes/hook/audience_types.php` |
| `registry::types` | registry | `classes/audience/type/registry.php:39` |
| `audience_type` | abstract class | `classes/audience/type/audience_type.php` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `\local_multidash\hook\audience_types::add(audience_type)` | a kind of audience | none | invalid or taken name (left out) |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_assign` | read and write rules of the new kind (`targettype`) |
