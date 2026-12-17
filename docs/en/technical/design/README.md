---
id: DES
status: draft
origin: code
sourceOfTruth: code
---

# Design

## Architecture

Multiple dashboards is a Moodle local plugin with three layers:

- **Entry points**: the pages (`view.php`, `manage.php`, `mine.php`, `report.php`, `edit.php`, `copy.php`, `export.php`), eight web service functions, three dynamic forms, the hooks `after_config`, `before_http_headers` and `extend_default_homepage`, three event observers, and the AMD modules of the lists and of edit mode.
- **Services**: `dashboard\manager` changes dashboards; `dashboard\block_pages` handles their blocks; `audience\resolver` decides who sees what; `exchange\exporter` and `exchange\importer` carry dashboards between sites; `audience\type\*` define the kinds of audience.
- **Persistence**: two tables, `local_multidash_dash` and `local_multidash_assign`, plus the block instances and the user preferences of Moodle.

Three decisions shape the design. First, **the blocks are blocks of Moodle**: each dashboard is the subpage `mdash-<id>` of the page type `my-index`, in the system context or in the user context of its owner, so adding, configuring and moving blocks is what Moodle already does. Second, **the layout names its regions after stable section ids** (`md-<section>-<column>`), so moving a section never moves its blocks, and only regions that disappear relocate blocks. Third, **every kind of audience contributes one SQL condition**, so the dashboards of a person are read in a single query and other plugins can add kinds through a hook.

## Design classes

![Design classes](./class-diagram.svg)

## Components

![Components](./components/components.svg)

## Data model

![Data model](./data-model/data-model.svg)

## Use-case realizations

| ID | Use case | Sequence |
| --- | --- | --- |
| UC-001 | [Open the dashboard](./use-cases/openDashboard/README.md) | [sequence](./use-cases/openDashboard/sequence.svg) |
| UC-002 | [Change dashboard](./use-cases/switchDashboard/README.md) | [sequence](./use-cases/switchDashboard/sequence.svg) |
| UC-003 | [Create, change and delete a dashboard of the site](./use-cases/manageDashboards/README.md) | [sequence](./use-cases/manageDashboards/sequence.svg) |
| UC-004 | [Order, enable and disable the dashboards](./use-cases/orderDashboards/README.md) | [sequence](./use-cases/orderDashboards/sequence.svg) |
| UC-005 | [Arrange sections and columns](./use-cases/arrangeSections/README.md) | [sequence](./use-cases/arrangeSections/sequence.svg) |
| UC-006 | [Design a dashboard](./use-cases/designDashboard/README.md) | [sequence](./use-cases/designDashboard/sequence.svg) |
| UC-007 | [Choose who sees a dashboard](./use-cases/chooseAudience/README.md) | [sequence](./use-cases/chooseAudience/sequence.svg) |
| UC-008 | [Make a dashboard of one's own](./use-cases/makeOwnDashboard/README.md) | [sequence](./use-cases/makeOwnDashboard/sequence.svg) |
| UC-009 | [Export dashboards](./use-cases/exportDashboards/README.md) | [sequence](./use-cases/exportDashboards/sequence.svg) |
| UC-010 | [Import dashboards](./use-cases/importDashboards/README.md) | [sequence](./use-cases/importDashboards/sequence.svg) |
| UC-011 | [Review every dashboard](./use-cases/reviewAllDashboards/README.md) | [sequence](./use-cases/reviewAllDashboards/sequence.svg) |
| UC-012 | [Forget deleted roles, cohorts and people](./use-cases/forgetDeletedTargets/README.md) | [sequence](./use-cases/forgetDeletedTargets/sequence.svg) |
| UC-013 | [Add kinds of audience](./use-cases/addAudienceTypes/README.md) | [sequence](./use-cases/addAudienceTypes/sequence.svg) |
