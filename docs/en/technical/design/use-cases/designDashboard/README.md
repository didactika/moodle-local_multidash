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
| `save_design::execute` | web service | `classes/external/save_design.php:68` |
| `style` | value checks | `classes/dashboard/style.php` |
| `edit/design.js` | AMD | `amd/src/edit/design.js` |
| `edit/themecolours.js` | AMD | `amd/src/edit/themecolours.js` |
| `design_panel.mustache` | template | `templates/edit/design_panel.mustache` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_save_design(id, showtitle, showdescription, width, drawer, surface, density, accent)` | the design | the design as kept | no capability, Moodle dashboard |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | update (showtitle, showdescription, width, drawer, surface, density, accent) |
