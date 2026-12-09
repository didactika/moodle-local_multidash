---
id: UC-003
name: manageDashboards
title: Crear, cambiar y eliminar un panel del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Crear, cambiar y eliminar un panel del sitio — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/manageDashboards/README.md) | [Análisis](../../../analysis/use-cases/manageDashboards/README.md) | [Diseño](../../../design/use-cases/manageDashboards/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/manageDashboards/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/manageDashboards/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `manager` | clase | `classes/dashboard/manager.php` | sí |
| `store` | clase | `classes/dashboard/store.php` | sí |
| `block_pages` | clase | `classes/dashboard/block_pages.php` | sí |
| `dashboard_form`, `details_form` | formularios | `classes/form/` | sí |
| `duplicate_dashboard`, `delete_dashboard` | servicios web | `classes/external/` | sí |
| Página de panel nuevo | página | `edit.php` | sí |
| Lista | AMD | `amd/src/list/index.js` | sí |

## Pruebas

| Prueba | Cubre | Ubicación |
| --- | --- | --- |
| Crear a partir del panel estándar | flujo principal | `tests/manager_test.php` |
| Duplicar | A3, RN-008 | `tests/manager_test.php` |
| Eliminar | A4, RN-009 | `tests/manager_test.php` |
| El panel estándar | A5, RN-006 | `tests/manager_test.php` |
| El administrador crea un panel, lo edita y deja que todos lo vean | flujo principal | `tests/behat/dashboards.feature` |
| El nombre y la descripción se cambian en un diálogo | A2 | `tests/behat/dashboards.feature` |
