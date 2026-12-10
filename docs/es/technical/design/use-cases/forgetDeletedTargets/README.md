---
id: UC-012
name: forgetDeletedTargets
title: Olvidar los roles, las cohortes y las personas eliminados
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Olvidar los roles, las cohortes y las personas eliminados — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/forgetDeletedTargets/README.md) | [Análisis](../../../analysis/use-cases/forgetDeletedTargets/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/forgetDeletedTargets/README.md) | [Pruebas](../../../implementation/use-cases/forgetDeletedTargets/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/forgetDeletedTargets/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `observer::role_deleted` | observador | `classes/observer.php:37` |
| `observer::cohort_deleted` | observador | `classes/observer.php:46` |
| `observer::user_deleted` | observador | `classes/observer.php:55` |
| `assignment_store::delete_target` | repositorio | `classes/audience/assignment_store.php:97` |
| `manager::delete_owned_by` | servicio | `classes/dashboard/manager.php:214` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `\core\event\role_deleted`, `cohort_deleted`, `user_deleted` | el id del destino | ninguna | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_assign` | eliminación |
| `local_multidash_dash` | eliminación (personales) |
| `block_instances` | eliminación |
