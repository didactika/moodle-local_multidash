---
id: UC-017
name: deleteDashboard
title: Delete a dashboard
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Delete a dashboard — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteDashboard/README.md) | [Analysis](../../../analysis/use-cases/deleteDashboard/README.md) | **Design** | [Implementation](../../../implementation/use-cases/deleteDashboard/README.md) | [Tests](../../../implementation/use-cases/deleteDashboard/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/deleteDashboard/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `delete_dashboard::execute` | web service | `classes/external/delete_dashboard.php:58` |
| `access::require_delete` | method | `classes/access.php:294` |
| `manager::delete` | method | `classes/dashboard/manager.php:211` |
| `block_pages::delete_all` | method | `classes/dashboard/block_pages.php:230` |
| `resolver::forget` | method | `classes/audience/resolver.php:209` |
| `deletion_notice::send` | method | `classes/dashboard/deletion_notice.php:36` |
| `dashboarddeleted` | message provider | `db/messages.php:28` |
| `follow` | AMD module | `amd/src/list.js:263` |
| `remove` | AMD module | `amd/src/list.js:308` |
| `delete_body` | template | `templates/list/delete_body.mustache` |
| `dashboard_deleted` | event | `classes/event/dashboard_deleted.php:26` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_multidash_delete_dashboard` | `id`, `scope`, `notify` (optional, false) | first page of the list asked for, `noticefailed` | no capability; **Moodle dashboard** |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash`, `local_multidash_assign` | delete |
| `block_instances`, `block_positions` | delete |
| `user_preferences` | delete (`local_multidash_current`) |
| Messages of Moodle | create (`dashboarddeleted`, when asked for) |
| Log of the site | create (`dashboard_deleted`) |
