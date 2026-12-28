---
id: UC-022
name: foldSection
title: Fold a section
status: draft
origin: code
sourceOfTruth: code
---

# UC-022 Fold a section — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/foldSection/README.md) | [Analysis](../../../analysis/use-cases/foldSection/README.md) | **Design** | [Implementation](../../../implementation/use-cases/foldSection/README.md) | [Tests](../../../implementation/use-cases/foldSection/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/foldSection/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `FoldSections` | React component | `js/esm/src/FoldSections.tsx:29` |
| `preferences::collapsible` | method | `classes/preferences.php:70` |
| `preferences::collapsed` | method | `classes/preferences.php:81` |
| `preferences::clean_collapsed` | method | `classes/preferences.php:143` |
| `report` | function | `js/esm/src/engine/report.ts:24` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| preference `local_multidash_collapsed` | folded sections by dashboard, as JSON | the value as kept | a value that cannot be read is left out; a call that fails is shown to the person |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `user_preferences` | update (`local_multidash_collapsed`) |
