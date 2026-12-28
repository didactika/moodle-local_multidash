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
| `export.php` | página | `export.php:57` | sí |
| `access::can_export` | método | `classes/access.php:187` | sí |
| `exporter::export` | método | `classes/exchange/exporter.php:49` | sí |
| `exporter::filename` | método | `classes/exchange/exporter.php:90` | sí |
| `audience_type::export_target` | método | `classes/audience/type/audience_type.php:112` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Los paneles exportados se importan iguales | flujo principal | `tests/exchange/exchange_test.php:86` | pasa |
| El panel estándar está protegido | RN-006 | `tests/manager_test.php:120` | pasa |
| Sin prueba automática | A1, A2, A3 |  | sin ejecutar |
