---
id: UC-016
name: duplicateDashboard
title: Duplicar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Duplicar un panel — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/duplicateDashboard/README.md) | [Análisis](../../../analysis/use-cases/duplicateDashboard/README.md) | [Diseño](../../../design/use-cases/duplicateDashboard/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/duplicateDashboard/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/duplicateDashboard/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `duplicate_dashboard::execute` | servicio web | `classes/external/duplicate_dashboard.php:52` | sí |
| `manager::duplicate` | método | `classes/dashboard/manager.php:178` | sí |
| `block_pages::copy` | método | `classes/dashboard/block_pages.php:40` | sí |
| `follow` | módulo AMD | `amd/src/list.js:260` | sí |
| `dashboard_created` | evento | `classes/event/dashboard_created.php:26` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Duplicar copia el diseño, la disposición y los bloques | flujo principal | `tests/manager_test.php:157` | pasa |
| Quien gestiona cambia la lista del sitio | flujo principal | `tests/external/dashboards_test.php:52` | pasa |
| Una persona cambia solo los suyos | RN-007 | `tests/external/dashboards_test.php:82` | pasa |
| El panel estándar está protegido | RN-006 | `tests/manager_test.php:119` | pasa |
| El registro del sitio recibe cada cambio | RN-018 | `tests/manager_test.php:237` | pasa |
| Sin prueba automática | A1 |  | sin ejecutar |
