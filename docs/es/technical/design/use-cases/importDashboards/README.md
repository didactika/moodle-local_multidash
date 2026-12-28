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
| `import_form::process_dynamic_submission` | formulario | `classes/form/import_form.php:100` |
| `import_dashboards::execute` | servicio web | `classes/external/import_dashboards.php:67` |
| `importer::plan` | método | `classes/exchange/importer.php:143` |
| `importer::import` | método | `classes/exchange/importer.php:215` |
| `audience_type::find_target` | método | `classes/audience/type/audience_type.php:122` |
| `ImportReview` | componente de React | `js/esm/src/components/dashboards/ImportReview.tsx:51` |
| `dashboard_created` | evento | `classes/event/dashboard_created.php:26` |
| `dashboard_updated` | evento | `classes/event/dashboard_updated.php:26` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `import_form` | `scope`, `draftid` | el plan: paneles, destinos, notas | `import_invalid`, `import_newer`, `import_count` |
| `local_multidash_import_dashboards` | `scope`, `draftid`, `include`, `replacements`, `enable` | paneles creados y la primera página de la lista | falta la capacidad; sustitución que no es una opción |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash`, `local_multidash_assign` | creación |
| `block_instances`, `block_positions` | creación |
| ficheros de borrador de la persona | lectura |
| Registro del sitio | creación (`dashboard_created`, `dashboard_updated`) |
