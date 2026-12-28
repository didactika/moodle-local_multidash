---
id: UC-006
name: designDashboard
title: Diseñar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Diseñar un panel — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/designDashboard/README.md) | [Análisis](../../../analysis/use-cases/designDashboard/README.md) | [Diseño](../../../design/use-cases/designDashboard/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/designDashboard/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/designDashboard/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `save_design::execute` | servicio web | `classes/external/save_design.php:69` | sí |
| `style::clean` | método | `classes/dashboard/style.php:50` | sí |
| `style::colour` | método | `classes/dashboard/style.php:79` | sí |
| `manager::update` | método | `classes/dashboard/manager.php:108` | sí |
| `EditTools` (`keepDesign`) | componente de React | `js/esm/src/EditTools.tsx:212` | sí |
| `DesignPanel` | componente de React | `js/esm/src/components/edit/DesignPanel.tsx:192` | sí |
| `dashboard_updated` | evento | `classes/event/dashboard_updated.php:26` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Qué colores se aceptan | RN-014, A1 | `tests/dashboard/style_test.php:35` | pasa |
| Cómo se escribe un color en la página | RN-014 | `tests/dashboard/style_test.php:49` | pasa |
| La anchura de la página de un panel | flujo principal | `tests/output/view_page_test.php:147` | pasa |
| El registro del sitio recibe cada cambio | RN-018 | `tests/manager_test.php:238` | pasa |
| Sin prueba automática | A2, A3, A4 |  | sin ejecutar |
