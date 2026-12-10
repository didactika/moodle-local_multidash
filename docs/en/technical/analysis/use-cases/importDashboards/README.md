---
id: UC-010
name: importDashboards
title: Import dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Import dashboards — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/importDashboards/README.md) | **Analysis** | [Design](../../../design/use-cases/importDashboards/README.md) | [Implementation](../../../implementation/use-cases/importDashboards/README.md) | [Tests](../../../implementation/use-cases/importDashboards/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/importDashboards/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| Import dialog | boundary | The three steps. |
| Import form | control | Receives the file into a draft area. |
| Importer | control | Checks, plans and creates. |
| Audience types | control | Find targets and offer replacements. |
| Dashboard manager | control | Creates dashboards and blocks. |
| Exchange file | entity | The file read. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The review only reads: everything is created in one transaction once the administrator confirms.
