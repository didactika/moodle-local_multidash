---
id: UC-007
name: chooseAudience
title: Elegir quién ve un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Elegir quién ve un panel — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/chooseAudience/README.md) | [Análisis](../../../analysis/use-cases/chooseAudience/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/chooseAudience/README.md) | [Pruebas](../../../implementation/use-cases/chooseAudience/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/chooseAudience/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `audience_form::process_dynamic_submission` | formulario | `classes/form/audience_form.php:109` |
| `manager::assign` | método | `classes/dashboard/manager.php:140` |
| `assignment_store::set` | método | `classes/audience/assignment_store.php:53` |
| `registry::types` | método | `classes/audience/type/registry.php:38` |
| `showModalForm` | módulo AMD | `amd/src/local/common/modalform.js:59` |
| `dashboard_updated` | evento | `classes/event/dashboard_updated.php:26` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `audience_form` | `id`, `everyone`, destinos de cada tipo | `nobody` | falta `local/multidash:assign`; no es un panel del sitio |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_assign` | eliminación y creación |
| Registro del sitio | creación (`dashboard_updated`) |
