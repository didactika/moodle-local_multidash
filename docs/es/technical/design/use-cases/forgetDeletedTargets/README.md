---
id: UC-012
name: forgetDeletedTargets
title: Olvidar los roles, cohortes y personas eliminados
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Olvidar los roles, cohortes y personas eliminados — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/forgetDeletedTargets/README.md) | [Análisis](../../../analysis/use-cases/forgetDeletedTargets/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/forgetDeletedTargets/README.md) | [Pruebas](../../../implementation/use-cases/forgetDeletedTargets/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/forgetDeletedTargets/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `observer::role_deleted` | observador | `classes/observer.php:36` |
| `observer::cohort_deleted` | observador | `classes/observer.php:45` |
| `observer::user_deleted` | observador | `classes/observer.php:54` |
| `assignment_store::delete_target` | método | `classes/audience/assignment_store.php:96` |
| `manager::delete_owned_by` | método | `classes/dashboard/manager.php:233` |
| `dashboard_deleted` | evento | `classes/event/dashboard_deleted.php:26` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `observer::user_deleted(user_deleted $event)` | el evento de Moodle | `void` | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_assign` | eliminación |
| `local_multidash_dash` | eliminación, para una persona |
| `user_preferences` | eliminación (`local_multidash_current`) |
| Registro del sitio | creación (`dashboard_deleted`) |
