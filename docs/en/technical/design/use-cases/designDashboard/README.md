---
id: UC-006
name: designDashboard
title: Design a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Design a dashboard — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/designDashboard/README.md) | [Analysis](../../../analysis/use-cases/designDashboard/README.md) | **Design** | [Implementation](../../../implementation/use-cases/designDashboard/README.md) | [Tests](../../../implementation/use-cases/designDashboard/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/designDashboard/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `save_design::execute` | web service | `classes/external/save_design.php:69` |
| `style::clean` | method | `classes/dashboard/style.php:50` |
| `style::colour` | method | `classes/dashboard/style.php:79` |
| `manager::update` | method | `classes/dashboard/manager.php:108` |
| `EditTools` (`keepDesign`) | React component | `js/esm/src/EditTools.tsx:212` |
| `DesignPanel` | React component | `js/esm/src/components/edit/DesignPanel.tsx:192` |
| `dashboard_updated` | event | `classes/event/dashboard_updated.php:26` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_save_design` | `id`, `design` | the design as kept | no capability; **Moodle dashboard** |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | update (`showtitle`, `showdescription`, `surface`, `density`, `accent`, `width`, `drawer`) |
| Log of the site | create (`dashboard_updated`) |
