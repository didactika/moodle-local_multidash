---
id: UC-014
name: createDashboard
title: Crear un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Crear un panel — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/createDashboard/README.md) | [Análisis](../../../analysis/use-cases/createDashboard/README.md) | [Diseño](../../../design/use-cases/createDashboard/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/createDashboard/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/createDashboard/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `edit.php` | página | `edit.php:71` | sí |
| `dashboard_form` | formulario | `classes/form/dashboard_form.php:41` | sí |
| `manager::create` | método | `classes/dashboard/manager.php:84` | sí |
| `store::create` | método | `classes/dashboard/store.php:208` | sí |
| `block_pages::copy_standard` | método | `classes/dashboard/block_pages.php:50` | sí |
| `block_pages::add_welcome` | método | `classes/dashboard/block_pages.php:75` | sí |
| `dashboard_created` | evento | `classes/event/dashboard_created.php:26` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| El administrador crea un panel, lo edita y deja que todos lo vean | flujo principal | `tests/behat/dashboards.feature:89` | pasa |
| Un panel nuevo empieza con los bloques estándar | flujo principal | `tests/manager_test.php:54` | pasa |
| Un panel personal está siempre activado | RN-017 | `tests/external/dashboards_test.php:201` | pasa |
| El registro del sitio recibe cada cambio | RN-018 | `tests/manager_test.php:237` | pasa |
| Sin prueba automática | A1, A2, A3 |  | sin ejecutar |
