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
| ImportDashboardsView | boundary | The dialog with its three steps. |
| ExchangeFileController | control | Writes and reads the exchange file. |
| AudienceTypeController | control | Gathers the kinds of audience of Moodle and of other plugins. |
| DashboardController | control | Reads and changes dashboards, after checking who asks. |
| ExchangeFile | entity | The file that carries dashboards between sites. |
| Dashboard | entity | A page of blocks, of the site or personal. |
| Block | entity | A block placed in a column or in the block drawer. |
| AudienceRule | entity | One target that may see a dashboard of the site. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `ExchangeFileController` refuses the file in `reviewFile`; the view stays in the first step. |
| A2 | `importDashboards` compares each replacement with the choices of `AudienceTypeController` and creates nothing. |
| A3 | `ExchangeFileController` does not give rules to `DashboardController`. |
| A4 | The view forgets the file read. |
| A5 | `reviewFile` answers with a warning for each block that is left out. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The file is read twice, for the review and for the import, so what is created is always checked against the site as it is at that moment.
