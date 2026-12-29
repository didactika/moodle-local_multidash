---
id: UC-017
name: deleteDashboard
title: Eliminar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Eliminar un panel — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteDashboard/README.md) | [Análisis](../../../analysis/use-cases/deleteDashboard/README.md) | [Diseño](../../../design/use-cases/deleteDashboard/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/deleteDashboard/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/deleteDashboard/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `delete_dashboard::execute` | servicio web | `classes/external/delete_dashboard.php:58` | sí |
| `access::require_delete` | método | `classes/access.php:294` | sí |
| `manager::delete` | método | `classes/dashboard/manager.php:211` | sí |
| `block_pages::delete_all` | método | `classes/dashboard/block_pages.php:230` | sí |
| `resolver::forget` | método | `classes/audience/resolver.php:209` | sí |
| `deletion_notice::send` | método | `classes/dashboard/deletion_notice.php:36` | sí |
| `dashboarddeleted` | proveedor de mensajes | `db/messages.php:28` | sí |
| `Dashboards` | componente de React | `js/esm/src/Dashboards.tsx:43` | sí |
| `dashboard_deleted` | evento | `classes/event/dashboard_deleted.php:26` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| El administrador ordena, desactiva y elimina paneles desde la lista | flujo principal | `tests/behat/dashboards.feature:58` | pasa |
| Eliminar quita bloques, reglas y elecciones | RN-009 | `tests/manager_test.php:197` | pasa |
| Una persona no puede cambiar los paneles de otras | RN-007 | `tests/external/dashboards_test.php:106` | pasa |
| Ver los paneles de otras personas no permite eliminarlos | RN-007 | `tests/external/dashboards_test.php:139` | pasa |
| El panel estándar está protegido | RN-006 | `tests/manager_test.php:120` | pasa |
| Cada cambio responde con la lista a la que pertenece | flujo principal | `tests/external/dashboards_test.php:225` | pasa |
| Un cambio que falla se avisa y la lista queda como estaba | A2 | `js/esm/tests/Dashboards.test.tsx:224` | pasa |
| El registro del sitio recibe cada cambio | RN-018 | `tests/manager_test.php:238` | pasa |
| Se avisa al propietario | RN-020 | `tests/dashboard/deletion_notice_test.php:63` | pasa |
| Un aviso que no se puede enviar se indica y la eliminación se mantiene | A3 | `tests/dashboard/deletion_notice_test.php:89` | pasa |
| No hay a quién avisar | RN-020 | `tests/dashboard/deletion_notice_test.php:110` | pasa |
| Pedir el aviso exige la capacidad de eliminar | RN-007 | `tests/dashboard/deletion_notice_test.php:140` | pasa |
| La lista dice a quién se puede avisar | flujo principal | `tests/dashboard/deletion_notice_test.php:158` | pasa |
| Eliminar el panel personal de otra persona ofrece avisarla | flujo principal | `tests/behat/dashboards.feature:133` | pasa |
| Se avisa al propietario salvo que se apague el interruptor | RN-020 | `js/esm/tests/Dashboards.test.tsx:195` | pasa |
| Sin prueba automática | A1 |  | sin ejecutar |
