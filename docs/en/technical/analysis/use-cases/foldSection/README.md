---
id: UC-022
name: foldSection
title: Fold a section
status: draft
origin: code
sourceOfTruth: code
---

# UC-022 Fold a section — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/foldSection/README.md) | **Analysis** | [Design](../../../design/use-cases/foldSection/README.md) | [Implementation](../../../implementation/use-cases/foldSection/README.md) | [Tests](../../../implementation/use-cases/foldSection/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/foldSection/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| FoldSectionView | boundary | The dashboard, with a line on each section. |
| ChoiceController | control | Finds the dashboards of a person and keeps what they choose. |
| Section | entity | A row of 1 to 4 columns. |
| Choice | entity | What a person chose: the dashboard in use, whether it is kept and the folded sections. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `updateCollapsed` takes the section out of the folded ones. |
| A2 | `updateCollapsed` fails and the view shows the error; the section stays as it is. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

Folding is of the person, not of the dashboard: it changes nothing for the others.
