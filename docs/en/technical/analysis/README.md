---
id: ANA
status: draft
origin: code
sourceOfTruth: code
---

# Analysis

## Analysis classes

Each use case has a view. Each main concept has a control that is the only one to change it. A view talks to controls, never to the concepts.

![Analysis classes](./class-diagram.svg)

### Dashboards

![Analysis classes of Dashboards](./class-diagram-dashboards.svg)

### Administration

![Analysis classes of Administration](./class-diagram-administration.svg)

### Layout

![Analysis classes of Layout](./class-diagram-layout.svg)

### Audience

![Analysis classes of Audience](./class-diagram-audience.svg)

### Exchange

![Analysis classes of Exchange](./class-diagram-exchange.svg)

## Use-case realizations

| ID | Use case | Collaboration |
| --- | --- | --- |
| UC-001 | [Open the dashboard](./use-cases/openDashboard/README.md) | [collaboration](./use-cases/openDashboard/collaboration.svg) |
| UC-002 | [Change dashboard](./use-cases/switchDashboard/README.md) | [collaboration](./use-cases/switchDashboard/collaboration.svg) |
| UC-004 | [Order the dashboards](./use-cases/orderDashboards/README.md) | [collaboration](./use-cases/orderDashboards/collaboration.svg) |
| UC-005 | [Arrange sections and columns](./use-cases/arrangeSections/README.md) | [collaboration](./use-cases/arrangeSections/collaboration.svg) |
| UC-006 | [Design a dashboard](./use-cases/designDashboard/README.md) | [collaboration](./use-cases/designDashboard/collaboration.svg) |
| UC-007 | [Choose who sees a dashboard](./use-cases/chooseAudience/README.md) | [collaboration](./use-cases/chooseAudience/collaboration.svg) |
| UC-008 | [Make a personal copy of a dashboard](./use-cases/makeOwnDashboard/README.md) | [collaboration](./use-cases/makeOwnDashboard/collaboration.svg) |
| UC-009 | [Export dashboards](./use-cases/exportDashboards/README.md) | [collaboration](./use-cases/exportDashboards/collaboration.svg) |
| UC-010 | [Import dashboards](./use-cases/importDashboards/README.md) | [collaboration](./use-cases/importDashboards/collaboration.svg) |
| UC-011 | [Review all dashboards](./use-cases/reviewAllDashboards/README.md) | [collaboration](./use-cases/reviewAllDashboards/collaboration.svg) |
| UC-012 | [Forget deleted roles, cohorts and people](./use-cases/forgetDeletedTargets/README.md) | [collaboration](./use-cases/forgetDeletedTargets/collaboration.svg) |
| UC-013 | [Add kinds of audience](./use-cases/addAudienceTypes/README.md) | [collaboration](./use-cases/addAudienceTypes/collaboration.svg) |
| UC-014 | [Create a dashboard](./use-cases/createDashboard/README.md) | [collaboration](./use-cases/createDashboard/collaboration.svg) |
| UC-015 | [Change the name and the description](./use-cases/editDashboardDetails/README.md) | [collaboration](./use-cases/editDashboardDetails/collaboration.svg) |
| UC-016 | [Duplicate a dashboard](./use-cases/duplicateDashboard/README.md) | [collaboration](./use-cases/duplicateDashboard/collaboration.svg) |
| UC-017 | [Delete a dashboard](./use-cases/deleteDashboard/README.md) | [collaboration](./use-cases/deleteDashboard/collaboration.svg) |
| UC-018 | [Enable or disable a dashboard](./use-cases/changeDashboardStatus/README.md) | [collaboration](./use-cases/changeDashboardStatus/collaboration.svg) |
| UC-019 | [Open the dashboards of the site](./use-cases/openSiteDashboards/README.md) | [collaboration](./use-cases/openSiteDashboards/collaboration.svg) |
| UC-020 | [Open my dashboards](./use-cases/openOwnDashboards/README.md) | [collaboration](./use-cases/openOwnDashboards/collaboration.svg) |
| UC-021 | [Remember my choice](./use-cases/rememberChoice/README.md) | [collaboration](./use-cases/rememberChoice/collaboration.svg) |
| UC-022 | [Fold a section](./use-cases/foldSection/README.md) | [collaboration](./use-cases/foldSection/collaboration.svg) |
| UC-023 | [Preview a dashboard](./use-cases/previewDashboard/README.md) | [collaboration](./use-cases/previewDashboard/collaboration.svg) |
