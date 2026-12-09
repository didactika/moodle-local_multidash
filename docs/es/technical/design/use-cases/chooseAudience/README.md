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
| `audience_form` | formulario dinámico | `classes/form/audience_form.php:109` |
| `manager::assign` | servicio | `classes/dashboard/manager.php:128` |
| `assignment_store::set` | repositorio | `classes/audience/assignment_store.php:54` |
| `registry::types` | registro | `classes/audience/type/registry.php:39` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `core_form_dynamic_form(\local_multidash\form\audience_form)` | el id y los destinos de cada tipo | la audiencia | sin capacidad, no es un panel del sitio |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_assign` | eliminación, inserción |
