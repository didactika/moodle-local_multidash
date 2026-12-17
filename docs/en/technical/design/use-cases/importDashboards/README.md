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
| `import_form` | dynamic form | `classes/form/import_form.php:32` |
| `importer::plan` | service | `classes/exchange/importer.php:142` |
| `import_dashboards::execute` | web service | `classes/external/import_dashboards.php:67` |
| `importer::import` | service | `classes/exchange/importer.php:213` |
| `local/list/importer.js` | AMD | `amd/src/local/list/importer.js` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `core_form_dynamic_form(\local_multidash\form\import_form)` | the file in a draft area | the plan of the import | invalid file, newer version, too many dashboards |
| `local_multidash_import_dashboards(scope, draftid, include, replacements, enable)` | the choices of the review | the names created and the first page of the list | no capability, invalid replacement |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_multidash_dash` | insert |
| `local_multidash_assign` | insert |
| `block_instances`, `block_positions` | insert |
