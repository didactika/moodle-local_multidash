---
id: UC-020
name: openOwnDashboards
title: Abrir mis paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Abrir mis paneles — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openOwnDashboards/README.md) | [Análisis](../../../analysis/use-cases/openOwnDashboards/README.md) | [Diseño](../../../design/use-cases/openOwnDashboards/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/openOwnDashboards/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/openOwnDashboards/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `mine.php` | página | `mine.php:43` | sí |
| `get_dashboards::execute` | servicio web | `classes/external/get_dashboards.php:62` | sí |
| `store::matching` | método | `classes/dashboard/store.php:109` | sí |
| `Dashboards` | componente de React | `js/esm/src/Dashboards.tsx:43` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| La lista personal se busca y se pagina | flujo principal | `tests/external/dashboards_test.php:346` | pasa |
| Una persona no puede cambiar los paneles de otras | RN-007 | `tests/external/dashboards_test.php:106` | pasa |
| Enumerarlos exige la capacidad de ver | flujo principal | `tests/external/dashboards_test.php:435` | pasa |
| Sin prueba automática | A1, A2 |  | sin ejecutar |
