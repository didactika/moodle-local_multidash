---
id: UC-012
name: forgetDeletedTargets
title: Olvidar los roles, cohortes y personas eliminados
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Olvidar los roles, cohortes y personas eliminados — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/forgetDeletedTargets/README.md) | [Análisis](../../../analysis/use-cases/forgetDeletedTargets/README.md) | [Diseño](../../../design/use-cases/forgetDeletedTargets/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/forgetDeletedTargets/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/forgetDeletedTargets/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `observer::role_deleted` | observador | `classes/observer.php:36` | sí |
| `observer::cohort_deleted` | observador | `classes/observer.php:45` | sí |
| `observer::user_deleted` | observador | `classes/observer.php:54` | sí |
| `assignment_store::delete_target` | método | `classes/audience/assignment_store.php:96` | sí |
| `manager::delete_owned_by` | método | `classes/dashboard/manager.php:233` | sí |
| `dashboard_deleted` | evento | `classes/event/dashboard_deleted.php:26` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Los roles, cohortes y personas eliminados se olvidan | flujo principal, A1 | `tests/manager_test.php:296` | pasa |
| El registro del sitio recibe cada cambio | RN-018 | `tests/manager_test.php:238` | pasa |
