---
id: UC-015
name: editDashboardDetails
title: Cambiar el nombre y la descripción
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Cambiar el nombre y la descripción — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/editDashboardDetails/README.md) | [Análisis](../../../analysis/use-cases/editDashboardDetails/README.md) | [Diseño](../../../design/use-cases/editDashboardDetails/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/editDashboardDetails/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/editDashboardDetails/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `details_form::process_dynamic_submission` | formulario | `classes/form/details_form.php:93` | sí |
| `details_form::validation` | método | `classes/form/details_form.php:64` | sí |
| `manager::update` | método | `classes/dashboard/manager.php:101` | sí |
| `store::update` | método | `classes/dashboard/store.php:265` | sí |
| `showModalForm` | módulo AMD | `amd/src/local/common/modalform.js:59` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| El nombre y la descripción se cambian en un diálogo sobre el panel | flujo principal | `tests/behat/dashboards.feature:106` | pasa |
| Sin prueba automática | A1, A2 |  | sin ejecutar |
