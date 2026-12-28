---
id: UC-010
name: importDashboards
title: Import dashboards
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Import dashboards — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/importDashboards/README.md) | [Analysis](../../../analysis/use-cases/importDashboards/README.md) | **Design** | [Implementation](../../../implementation/use-cases/importDashboards/README.md) | [Tests](../../../implementation/use-cases/importDashboards/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/importDashboards/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `import_form::process_dynamic_submission` | form | `classes/form/import_form.php:100` |
| `import_dashboards::execute` | web service | `classes/external/import_dashboards.php:67` |
| `importer::plan` | method | `classes/exchange/importer.php:143` |
| `importer::import` | method | `classes/exchange/importer.php:215` |
| `audience_type::find_target` | method | `classes/audience/type/audience_type.php:122` |
| `ImportReview` | React component | `js/esm/src/components/dashboards/ImportReview.tsx:51` |
| `dashboard_created` | event | `classes/event/dashboard_created.php:26` |
| `dashboard_updated` | event | `classes/event/dashboard_updated.php:26` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `import_form` | `scope`, `draftid` | the plan: dashboards, targets, notes | `import_invalid`, `import_newer`, `import_count` |
| `local_multidash_import_dashboards` | `scope`, `draftid`, `include`, `replacements`, `enable` | created dashboards and the first page of the list | no capability; replacement that is not a choice |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash`, `local_multidash_assign` | create |
| `block_instances`, `block_positions` | create |
| draft files of the person | read |
| Log of the site | create (`dashboard_created`, `dashboard_updated`) |
