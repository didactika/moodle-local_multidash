---
id: UC-009
name: exportDashboards
title: Exportar paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Exportar paneles — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/exportDashboards/README.md) | [Análisis](../../../analysis/use-cases/exportDashboards/README.md) | [Diseño](../../../design/use-cases/exportDashboards/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/exportDashboards/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/exportDashboards/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `export.php` | página | `export.php:83` | sí |
| `access::can_export` | método | `classes/access.php:202` | sí |
| `assignment_store::with_people` | método | `classes/audience/assignment_store.php:108` | sí |
| `assignment_store::site_has_people` | método | `classes/audience/assignment_store.php:127` | sí |
| `guardExport` | módulo AMD | `amd/src/list.js:339` | sí |
| `exporter::export` | método | `classes/exchange/exporter.php:49` | sí |
| `exporter::filename` | método | `classes/exchange/exporter.php:90` | sí |
| `audience_type::export_target` | método | `classes/audience/type/audience_type.php:112` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Los paneles exportados se importan iguales | flujo principal | `tests/exchange/exchange_test.php:85` | pasa |
| Solo las personas asignadas por nombre cuentan como datos de personas | RN-021 | `tests/exchange/personal_data_test.php:35` | pasa |
| Exportar un panel asignado a alguien por nombre pregunta antes | A4 | `tests/behat/dashboards.feature:147` | pasa |
| El panel estándar está protegido | RN-006 | `tests/manager_test.php:119` | pasa |
| Sin prueba automática | A1, A2, A3 |  | sin ejecutar |
