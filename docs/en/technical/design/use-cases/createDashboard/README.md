---
id: UC-014
name: createDashboard
title: Create a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Create a dashboard — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/createDashboard/README.md) | [Analysis](../../../analysis/use-cases/createDashboard/README.md) | **Design** | [Implementation](../../../implementation/use-cases/createDashboard/README.md) | [Tests](../../../implementation/use-cases/createDashboard/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/createDashboard/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `edit.php` | page | `edit.php:71` |
| `dashboard_form` | form | `classes/form/dashboard_form.php:41` |
| `manager::create` | method | `classes/dashboard/manager.php:84` |
| `store::create` | method | `classes/dashboard/store.php:208` |
| `block_pages::copy_standard` | method | `classes/dashboard/block_pages.php:50` |
| `block_pages::add_welcome` | method | `classes/dashboard/block_pages.php:75` |
| `dashboard_created` | event | `classes/event/dashboard_created.php:26` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `edit.php?scope=` | `name`, `description`, `enabled` | redirect to the dashboard in edit mode | no capability; name required |
| `manager::create(stdClass $data, ?int $ownerid)` | fields and owner, `null` for the site | `dashboard` | nothing is kept when it fails |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | create |
| `block_instances`, `block_positions` | create |
| Log of the site | create (`dashboard_created`) |
