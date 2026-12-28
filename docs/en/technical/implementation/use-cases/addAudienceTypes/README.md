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
| `audience_types::add` | hook | `classes/hook/audience_types.php:40` | yes |
| `registry::types` | method | `classes/audience/type/registry.php:38` | yes |
| `audience_type` | class | `classes/audience/type/audience_type.php:35` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| A kind added by another plugin | main flow | `tests/audience/registry_test.php:54` | passing |
| The four kinds the plugin brings | main flow | `tests/audience/registry_test.php:45` | passing |
| A kind with an invalid name | A1, RN-013 | `tests/audience/registry_test.php:80` | passing |
| No automated test | A2 |  | not run |
