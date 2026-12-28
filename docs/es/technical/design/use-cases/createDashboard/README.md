---
id: UC-014
name: createDashboard
title: Crear un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Crear un panel — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/createDashboard/README.md) | [Análisis](../../../analysis/use-cases/createDashboard/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/createDashboard/README.md) | [Pruebas](../../../implementation/use-cases/createDashboard/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/createDashboard/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `edit.php` | página | `edit.php:71` |
| `dashboard_form` | formulario | `classes/form/dashboard_form.php:41` |
| `manager::create` | método | `classes/dashboard/manager.php:84` |
| `store::create` | método | `classes/dashboard/store.php:208` |
| `block_pages::copy_standard` | método | `classes/dashboard/block_pages.php:50` |
| `block_pages::add_welcome` | método | `classes/dashboard/block_pages.php:75` |
| `dashboard_created` | evento | `classes/event/dashboard_created.php:26` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `edit.php?scope=` | `name`, `description`, `enabled` | redirección al panel en modo edición | falta la capacidad; nombre obligatorio |
| `manager::create(stdClass $data, ?int $ownerid)` | campos y dueño, `null` para el sitio | `dashboard` | no se conserva nada si falla |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | creación |
| `block_instances`, `block_positions` | creación |
| Registro del sitio | creación (`dashboard_created`) |
