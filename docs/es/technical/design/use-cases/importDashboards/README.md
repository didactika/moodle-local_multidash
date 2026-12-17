---
id: UC-010
name: importDashboards
title: Importar paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Importar paneles — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/importDashboards/README.md) | [Análisis](../../../analysis/use-cases/importDashboards/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/importDashboards/README.md) | [Pruebas](../../../implementation/use-cases/importDashboards/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/importDashboards/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `import_form` | formulario dinámico | `classes/form/import_form.php:32` |
| `importer::plan` | servicio | `classes/exchange/importer.php:142` |
| `import_dashboards::execute` | servicio web | `classes/external/import_dashboards.php:67` |
| `importer::import` | servicio | `classes/exchange/importer.php:213` |
| `local/list/importer.js` | AMD | `amd/src/local/list/importer.js` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `core_form_dynamic_form(\local_multidash\form\import_form)` | el fichero en un área de borrador | el plan de la importación | fichero no válido, versión más reciente, demasiados paneles |
| `local_multidash_import_dashboards(scope, draftid, include, replacements, enable)` | las elecciones de la revisión | los nombres creados y la primera página de la lista | sin capacidad, sustitución no válida |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | inserción |
| `local_multidash_assign` | inserción |
| `block_instances`, `block_positions` | inserción |
