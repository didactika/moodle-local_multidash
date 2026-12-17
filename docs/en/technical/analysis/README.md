---
id: ANA
status: draft
origin: code
sourceOfTruth: code
---

# Analysis

## Analysis classes

![Analysis classes](./class-diagram.svg)

Stereotypes: `<<boundary>>` interface, `<<control>>` coordination, `<<entity>>` domain information.

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| Dashboard page, Dashboard menu, Edit tools, Design panel | boundary | What a person sees on a dashboard and in edit mode. |
| List of dashboards, Report, My dashboards | boundary | The three lists: of the site, of every dashboard and of one person. |
| Dashboard form, Audience dialog, Import dialog | boundary | The forms and dialogs. |
| Dashboard hook, Observer | control | Answer the hooks and events of Moodle. |
| Resolver | control | Finds the dashboards of a person and the one they find. |
| Dashboard manager | control | Creates, changes, orders, duplicates and deletes dashboards. |
| Block pages | control | Copies, moves and deletes blocks. |
| Exporter, Importer | control | Write and read the exchange file. |
| Registry, Audience types | control | The kinds of audience. |
| Dashboard, Section, Audience rule, Block, Choice | entity | The stored information. |

## Use-case realizations

| ID | Use case | Collaboration |
| --- | --- | --- |
| UC-001 | [Open the dashboard](./use-cases/openDashboard/README.md) | [collaboration](./use-cases/openDashboard/collaboration.svg) |
| UC-002 | [Change dashboard](./use-cases/switchDashboard/README.md) | [collaboration](./use-cases/switchDashboard/collaboration.svg) |
| UC-003 | [Create, change and delete a dashboard of the site](./use-cases/manageDashboards/README.md) | [collaboration](./use-cases/manageDashboards/collaboration.svg) |
| UC-004 | [Order, enable and disable the dashboards](./use-cases/orderDashboards/README.md) | [collaboration](./use-cases/orderDashboards/collaboration.svg) |
| UC-005 | [Arrange sections and columns](./use-cases/arrangeSections/README.md) | [collaboration](./use-cases/arrangeSections/collaboration.svg) |
| UC-006 | [Design a dashboard](./use-cases/designDashboard/README.md) | [collaboration](./use-cases/designDashboard/collaboration.svg) |
| UC-007 | [Choose who sees a dashboard](./use-cases/chooseAudience/README.md) | [collaboration](./use-cases/chooseAudience/collaboration.svg) |
| UC-008 | [Make a dashboard of one's own](./use-cases/makeOwnDashboard/README.md) | [collaboration](./use-cases/makeOwnDashboard/collaboration.svg) |
| UC-009 | [Export dashboards](./use-cases/exportDashboards/README.md) | [collaboration](./use-cases/exportDashboards/collaboration.svg) |
| UC-010 | [Import dashboards](./use-cases/importDashboards/README.md) | [collaboration](./use-cases/importDashboards/collaboration.svg) |
| UC-011 | [Review every dashboard](./use-cases/reviewAllDashboards/README.md) | [collaboration](./use-cases/reviewAllDashboards/collaboration.svg) |
| UC-012 | [Forget deleted roles, cohorts and people](./use-cases/forgetDeletedTargets/README.md) | [collaboration](./use-cases/forgetDeletedTargets/collaboration.svg) |
| UC-013 | [Add kinds of audience](./use-cases/addAudienceTypes/README.md) | [collaboration](./use-cases/addAudienceTypes/collaboration.svg) |
