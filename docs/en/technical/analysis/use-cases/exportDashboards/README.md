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
| ExportDashboardsView | boundary | The list, with **Export all** and **Export**. |
| ExchangeFileController | control | Writes and reads the exchange file. |
| AudienceTypeController | control | Gathers the kinds of audience of Moodle and of other plugins. |
| Dashboard | entity | A page of blocks, of the site or personal. |
| Block | entity | A block placed in a column or in the block drawer. |
| AudienceRule | entity | One target that may see a dashboard of the site. |
| ExchangeFile | entity | The file that carries dashboards between sites. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `ExchangeFileController` finds nothing to write and the view says so. |
| A2 | `readSettings` says that the block has files; `ExchangeFile` notes it. |
| A3 | `nameTarget` answers nothing and the rule is not written. |
| A4 | `ExchangeFileController` finds people in the audience; the view asks before the file is written. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

Each kind of audience decides how its targets are named outside the site, so a kind added by another plugin also travels.
