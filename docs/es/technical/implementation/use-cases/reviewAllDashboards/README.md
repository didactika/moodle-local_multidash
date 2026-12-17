---
id: UC-011
name: reviewAllDashboards
title: Revisar todos los paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Revisar todos los paneles — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/reviewAllDashboards/README.md) | [Análisis](../../../analysis/use-cases/reviewAllDashboards/README.md) | [Diseño](../../../design/use-cases/reviewAllDashboards/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/reviewAllDashboards/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/reviewAllDashboards/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| Página del informe | página | `report.php` | sí |
| `dashboard_list` | clase | `classes/output/dashboard_list.php` | sí |
| `get_dashboards`, `delete_dashboard` | servicios web | `classes/external/` | sí |
| Lista | AMD | `amd/src/list.js`, `amd/src/local/list/` | sí |

## Pruebas

| Prueba | Cubre | Ubicación |
| --- | --- | --- |
| Un gestor cambia la lista del sitio | flujo principal | `tests/external/dashboards_test.php` |
| Eliminar | A1 | `tests/manager_test.php` |
| Ver los de otros no elimina nada sin gestionar el sitio | A1, RN-007 | `tests/external/dashboards_test.php` |
