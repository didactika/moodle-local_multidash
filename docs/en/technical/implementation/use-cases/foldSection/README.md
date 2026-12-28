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
| `FoldSections` | React component | `js/esm/src/FoldSections.tsx:28` | yes |
| `preferences::collapsible` | method | `classes/preferences.php:70` | yes |
| `preferences::collapsed` | method | `classes/preferences.php:81` | yes |
| `preferences::clean_collapsed` | method | `classes/preferences.php:143` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The folded sections follow the setting | main flow | `tests/resolver_test.php:151` | passing |
| Only the chosen section is folded | main flow | `js/esm/tests/FoldSections.test.tsx:29` | passing |
| It is opened again and forgotten | A1 | `js/esm/tests/FoldSections.test.tsx:40` | passing |
