---
id: UC-010
name: importDashboards
title: Importar paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Importar paneles — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/importDashboards/README.md) | [Análisis](../../../analysis/use-cases/importDashboards/README.md) | [Diseño](../../../design/use-cases/importDashboards/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/importDashboards/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/importDashboards/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `import_form::process_dynamic_submission` | formulario | `classes/form/import_form.php:100` | sí |
| `import_dashboards::execute` | servicio web | `classes/external/import_dashboards.php:67` | sí |
| `importer::plan` | método | `classes/exchange/importer.php:143` | sí |
| `importer::import` | método | `classes/exchange/importer.php:215` | sí |
| `audience_type::find_target` | método | `classes/audience/type/audience_type.php:122` | sí |
| `ImportReview` | componente de React | `js/esm/src/components/dashboards/ImportReview.tsx:51` | sí |
| `dashboard_created` | evento | `classes/event/dashboard_created.php:26` | sí |
| `dashboard_updated` | evento | `classes/event/dashboard_updated.php:26` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| El administrador importa paneles desde un fichero por pasos | flujo principal | `tests/behat/dashboards.feature:133` | pasa |
| Los paneles exportados se importan iguales | flujo principal | `tests/exchange/exchange_test.php:86` | pasa |
| Acepta un fichero de paneles | flujo principal | `tests/form/import_form_test.php:77` | pasa |
| Ficheros que se rechazan | A1, RN-010 | `tests/exchange/exchange_test.php:351` | pasa |
| Pide el fichero cuando no se eligió ninguno | A1 | `tests/form/import_form_test.php:60` | pasa |
| Avisa cuando el fichero no es de paneles | A1 | `tests/form/import_form_test.php:67` | pasa |
| Una sustitución debe ser una de las opciones | A2 | `tests/exchange/exchange_test.php:169` | pasa |
| Los paneles personales dejan fuera la audiencia | A3 | `tests/exchange/exchange_test.php:184` | pasa |
| Los bloques siguen las reglas de Añadir un bloque | A5 | `tests/exchange/exchange_test.php:213` | pasa |
| Los destinos que faltan se sustituyen o se dejan fuera | RN-011 | `tests/exchange/exchange_test.php:131` | pasa |
| Solo se crean los paneles elegidos | flujo principal | `tests/exchange/exchange_test.php:248` | pasa |
| La importación envía lo elegido | flujo principal | `js/esm/tests/repository.test.ts:49` | pasa |
| El formato de una descripción se conserva | RN-019 | `tests/exchange/exchange_test.php:263` | pasa |
| Los valores de un tipo erróneo toman el valor por defecto | RN-010 | `tests/exchange/exchange_test.php:282` | pasa |
| Los destinos encontrados tienen el nombre de este sitio | RN-011 | `tests/exchange/exchange_test.php:324` | pasa |
| Sin prueba automática | A4 |  | sin ejecutar |
