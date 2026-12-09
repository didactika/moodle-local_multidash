---
id: UC-013
name: addAudienceTypes
title: Add kinds of audience
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Add kinds of audience — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/addAudienceTypes/README.md) | [Analysis](../../../analysis/use-cases/addAudienceTypes/README.md) | [Design](../../../design/use-cases/addAudienceTypes/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/addAudienceTypes/README.md#tests) |

Design: [README](../../../design/use-cases/addAudienceTypes/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `audience_types` | hook | `classes/hook/audience_types.php` | yes |
| `registry` | class | `classes/audience/type/registry.php` | yes |
| `audience_type` | abstract class | `classes/audience/type/audience_type.php` | yes |

## Tests

| Test | Covers | Location |
| --- | --- | --- |
| Type from another plugin | main flow | `tests/audience/registry_test.php` |
| Invalid name | A1, RN-013 | `tests/audience/registry_test.php` |
