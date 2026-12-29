---
id: DES
status: draft
origin: code
sourceOfTruth: code
---

# Design

## Architecture

Multiple dashboards is a Moodle local plugin with three layers:

- **Entry points**: the pages (`view.php`, `manage.php`, `mine.php`, `report.php`, `edit.php`, `copy.php`, `export.php`), nine web service functions, three dynamic forms, the callbacks of three hooks, three event observers, one message provider, and the React components of the lists and of edit mode.
- **Services**: `dashboard\manager` changes dashboards; `dashboard\block_pages` handles their blocks; `dashboard\deletion_notice` tells the owner of a deleted dashboard; `audience\resolver` decides who sees what; `exchange\exporter` and `exchange\importer` carry dashboards between sites; `audience\type\*` define the kinds of audience; `access` holds every permission check; `event\dashboard_*` are what is written to the log of the site.
- **Persistence**: two tables, `local_multidash_dash` and `local_multidash_assign`, a session cache, and the block instances and user preferences of Moodle.

Three decisions shape the design: the blocks are those of Moodle (DEC-001), a region is named after its section (DEC-002) and each kind of audience is one condition of a single query (DEC-003). Their reasons are in the [decision log](../quality/decision-log.md).

## Design classes

![Packages](./class-diagram.svg)

### Dashboards

![Classes of the dashboards](./class-diagram-dashboard.svg)

### Audience

![Classes of the audience](./class-diagram-audience.svg)

### Exchange

![Classes of the exchange](./class-diagram-exchange.svg)

## Components

![Components](./components/components.svg)

## Data model

![Data model](./data-model/data-model.svg)

A dashboard has no foreign key to its blocks: they belong to it by the subpage `mdash-<id>` of the page type `my-index`.

## Deployment

![Deployment](./deployment/deployment.svg)

## Use-case realizations

| ID | Use case | Sequence |
| --- | --- | --- |
| UC-001 | [Open the dashboard](./use-cases/openDashboard/README.md) | [sequence](./use-cases/openDashboard/sequence.svg) |
| UC-002 | [Change dashboard](./use-cases/switchDashboard/README.md) | [sequence](./use-cases/switchDashboard/sequence.svg) |
| UC-004 | [Order the dashboards](./use-cases/orderDashboards/README.md) | [sequence](./use-cases/orderDashboards/sequence.svg) |
| UC-005 | [Arrange sections and columns](./use-cases/arrangeSections/README.md) | [sequence](./use-cases/arrangeSections/sequence.svg) |
| UC-006 | [Design a dashboard](./use-cases/designDashboard/README.md) | [sequence](./use-cases/designDashboard/sequence.svg) |
| UC-007 | [Choose who sees a dashboard](./use-cases/chooseAudience/README.md) | [sequence](./use-cases/chooseAudience/sequence.svg) |
| UC-008 | [Make a personal copy of a dashboard](./use-cases/makeOwnDashboard/README.md) | [sequence](./use-cases/makeOwnDashboard/sequence.svg) |
| UC-009 | [Export dashboards](./use-cases/exportDashboards/README.md) | [sequence](./use-cases/exportDashboards/sequence.svg) |
| UC-010 | [Import dashboards](./use-cases/importDashboards/README.md) | [sequence](./use-cases/importDashboards/sequence.svg) |
| UC-011 | [Review all dashboards](./use-cases/reviewAllDashboards/README.md) | [sequence](./use-cases/reviewAllDashboards/sequence.svg) |
| UC-012 | [Forget deleted roles, cohorts and people](./use-cases/forgetDeletedTargets/README.md) | [sequence](./use-cases/forgetDeletedTargets/sequence.svg) |
| UC-013 | [Add kinds of audience](./use-cases/addAudienceTypes/README.md) | [sequence](./use-cases/addAudienceTypes/sequence.svg) |
| UC-014 | [Create a dashboard](./use-cases/createDashboard/README.md) | [sequence](./use-cases/createDashboard/sequence.svg) |
| UC-015 | [Change the name and the description](./use-cases/editDashboardDetails/README.md) | [sequence](./use-cases/editDashboardDetails/sequence.svg) |
| UC-016 | [Duplicate a dashboard](./use-cases/duplicateDashboard/README.md) | [sequence](./use-cases/duplicateDashboard/sequence.svg) |
| UC-017 | [Delete a dashboard](./use-cases/deleteDashboard/README.md) | [sequence](./use-cases/deleteDashboard/sequence.svg) |
| UC-018 | [Enable or disable a dashboard](./use-cases/changeDashboardStatus/README.md) | [sequence](./use-cases/changeDashboardStatus/sequence.svg) |
| UC-019 | [Open the dashboards of the site](./use-cases/openSiteDashboards/README.md) | [sequence](./use-cases/openSiteDashboards/sequence.svg) |
| UC-020 | [Open my dashboards](./use-cases/openOwnDashboards/README.md) | [sequence](./use-cases/openOwnDashboards/sequence.svg) |
| UC-021 | [Remember my choice](./use-cases/rememberChoice/README.md) | [sequence](./use-cases/rememberChoice/sequence.svg) |
| UC-022 | [Fold a section](./use-cases/foldSection/README.md) | [sequence](./use-cases/foldSection/sequence.svg) |
| UC-023 | [Preview a dashboard](./use-cases/previewDashboard/README.md) | [sequence](./use-cases/previewDashboard/sequence.svg) |

## Project configuration

See [project-configuration.md](./project-configuration.md).
