---
id: UC-009
name: exportDashboards
title: Export dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Export dashboards — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/exportDashboards/README.md) | **Analysis** | [Design](../../../design/use-cases/exportDashboards/README.md) | [Implementation](../../../implementation/use-cases/exportDashboards/README.md) | [Tests](../../../implementation/use-cases/exportDashboards/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/exportDashboards/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| List of dashboards | boundary | The export buttons. |
| Exporter | control | Writes the file. |
| Audience types | control | Describe each target. |
| Exchange file | entity | The JSON file. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The format carries a version, so a newer file is refused by an older plugin.
