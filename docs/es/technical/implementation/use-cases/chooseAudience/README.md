---
id: UC-007
name: chooseAudience
title: Elegir quién ve un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Elegir quién ve un panel — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/chooseAudience/README.md) | [Análisis](../../../analysis/use-cases/chooseAudience/README.md) | [Diseño](../../../design/use-cases/chooseAudience/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/chooseAudience/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/chooseAudience/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `audience_form::process_dynamic_submission` | formulario | `classes/form/audience_form.php:109` | sí |
| `manager::assign` | método | `classes/dashboard/manager.php:140` | sí |
| `assignment_store::set` | método | `classes/audience/assignment_store.php:53` | sí |
| `registry::types` | método | `classes/audience/type/registry.php:38` | sí |
| `showModalForm` | módulo AMD | `amd/src/local/common/modalform.js:59` | sí |
| `dashboard_updated` | evento | `classes/event/dashboard_updated.php:26` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| El administrador crea un panel, lo edita y deja que todos lo vean | flujo principal, A1 | `tests/behat/dashboards.feature:89` | pasa |
| Los paneles disponibles con cada tipo de audiencia | RN-003 | `tests/resolver_test.php:45` | pasa |
| El panel estándar está protegido | RN-006 | `tests/manager_test.php:119` | pasa |
| Solo se ofrecen los roles que alguien tiene | flujo principal | `tests/audience/role_test.php:45` | pasa |
| El registro del sitio recibe cada cambio | RN-018 | `tests/manager_test.php:237` | pasa |
| Sin prueba automática | A2, A3 |  | sin ejecutar |
