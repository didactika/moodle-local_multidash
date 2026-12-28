---
id: UC-006
name: designDashboard
title: Diseñar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Diseñar un panel — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/designDashboard/README.md) | [Análisis](../../../analysis/use-cases/designDashboard/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/designDashboard/README.md) | [Pruebas](../../../implementation/use-cases/designDashboard/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/designDashboard/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `save_design::execute` | servicio web | `classes/external/save_design.php:69` |
| `style::clean` | método | `classes/dashboard/style.php:50` |
| `style::colour` | método | `classes/dashboard/style.php:79` |
| `manager::update` | método | `classes/dashboard/manager.php:108` |
| `EditTools` (`keepDesign`) | componente de React | `js/esm/src/EditTools.tsx:212` |
| `DesignPanel` | componente de React | `js/esm/src/components/edit/DesignPanel.tsx:192` |
| `dashboard_updated` | evento | `classes/event/dashboard_updated.php:26` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_multidash_save_design` | `id`, `design` | el diseño tal como queda | falta la capacidad; **Panel de Moodle** |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_multidash_dash` | actualización (`showtitle`, `showdescription`, `surface`, `density`, `accent`, `width`, `drawer`) |
| Registro del sitio | creación (`dashboard_updated`) |
