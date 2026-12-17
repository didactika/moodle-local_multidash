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
| `importer` | clase | `classes/exchange/importer.php` | sí |
| `import_form` | formulario dinámico | `classes/form/import_form.php` | sí |
| `import_dashboards` | servicio web | `classes/external/import_dashboards.php` | sí |
| Diálogo de importación | AMD | `amd/src/local/list/importer.js` | sí |
| Plantillas | Mustache | `templates/list/import_*.mustache` | sí |

## Pruebas

| Prueba | Cubre | Ubicación |
| --- | --- | --- |
| Ida y vuelta | flujo principal | `tests/exchange/exchange_test.php` |
| Lo que falta se sustituye o se omite | RN-011 | `tests/exchange/exchange_test.php` |
| Una sustitución debe ser una de las opciones | A2 | `tests/exchange/exchange_test.php` |
| Solo se crean los paneles elegidos | flujo principal | `tests/exchange/exchange_test.php` |
| Ficheros rechazados | A1, RN-010 | `tests/exchange/exchange_test.php` |
| El administrador importa paneles desde un fichero por pasos | flujo principal | `tests/behat/dashboards.feature` |
