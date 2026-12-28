---
id: UC-015
name: editDashboardDetails
title: Cambiar el nombre y la descripción
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Cambiar el nombre y la descripción — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/editDashboardDetails/README.md) | [Análisis](../../../analysis/use-cases/editDashboardDetails/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/editDashboardDetails/README.md) | [Pruebas](../../../implementation/use-cases/editDashboardDetails/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/editDashboardDetails/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `details_form::process_dynamic_submission` | formulario | `classes/form/details_form.php:93` |
| `details_form::validation` | método | `classes/form/details_form.php:64` |
| `manager::update` | método | `classes/dashboard/manager.php:101` |
| `store::update` | método | `classes/dashboard/store.php:265` |
| `showModalForm` | módulo AMD | `amd/src/local/common/modalform.js:59` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `details_form` | `id`, `name`, `description` | `name`, `description` | falta la capacidad; nombre obligatorio |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | actualización (`name`, `description`) |
