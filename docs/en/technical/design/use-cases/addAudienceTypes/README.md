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
| `audience_types::add` | hook | `classes/hook/audience_types.php:40` |
| `registry::types` | method | `classes/audience/type/registry.php:38` |
| `audience_type` | class | `classes/audience/type/audience_type.php:35` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `audience_types::add(audience_type $type)` | a kind of audience | `void` | none; developer message when the name is not valid |
| `audience_type::match_sql(string $targetfield, int $userid)` | field of the target and person | SQL condition and parameters | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_assign` | read (`targettype`) |
