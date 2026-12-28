---
id: UC-022
name: foldSection
title: Fold a section
status: draft
origin: code
sourceOfTruth: code
---

# UC-022 Fold a section — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/foldSection/README.md) | [Analysis](../../../analysis/use-cases/foldSection/README.md) | [Design](../../../design/use-cases/foldSection/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/foldSection/README.md#tests) |

Design: [README](../../../design/use-cases/foldSection/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `fold::init` | AMD module | `amd/src/fold.js:39` | yes |
| `preferences::collapsible` | method | `classes/preferences.php:70` | yes |
| `preferences::collapsed` | method | `classes/preferences.php:81` | yes |
| `preferences::clean_collapsed` | method | `classes/preferences.php:143` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The folded sections follow the setting | main flow | `tests/resolver_test.php:150` | passing |
| No automated test | A1, A2 |  | not run |
