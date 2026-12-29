---
id: UC-017
name: deleteDashboard
title: Eliminar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Eliminar un panel — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteDashboard/README.md) | [Análisis](../../../analysis/use-cases/deleteDashboard/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/deleteDashboard/README.md) | [Pruebas](../../../implementation/use-cases/deleteDashboard/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/deleteDashboard/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `delete_dashboard::execute` | servicio web | `classes/external/delete_dashboard.php:58` |
| `access::require_delete` | método | `classes/access.php:294` |
| `manager::delete` | método | `classes/dashboard/manager.php:211` |
| `block_pages::delete_all` | método | `classes/dashboard/block_pages.php:230` |
| `resolver::forget` | método | `classes/audience/resolver.php:209` |
| `deletion_notice::send` | método | `classes/dashboard/deletion_notice.php:36` |
| `dashboarddeleted` | proveedor de mensajes | `db/messages.php:28` |
| `follow` | módulo AMD | `amd/src/list.js:263` |
| `remove` | módulo AMD | `amd/src/list.js:308` |
| `delete_body` | plantilla | `templates/list/delete_body.mustache` |
| `dashboard_deleted` | evento | `classes/event/dashboard_deleted.php:26` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_delete_dashboard` | `id`, `scope`, `notify` (opcional, false) | primera página de la lista pedida, `noticefailed` | falta la capacidad; **Panel de Moodle** |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash`, `local_multidash_assign` | eliminación |
| `block_instances`, `block_positions` | eliminación |
| `user_preferences` | eliminación (`local_multidash_current`) |
| Mensajes de Moodle | creación (`dashboarddeleted`, si se pide) |
| Registro del sitio | creación (`dashboard_deleted`) |
