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
| Página de exportación | página | `export.php` | sí |
| `exporter` | clase | `classes/exchange/exporter.php` | sí |
| `export_target` | métodos | `classes/audience/type/` | sí |

## Pruebas

| Prueba | Cubre | Ubicación |
| --- | --- | --- |
| Ida y vuelta | flujo principal | `tests/exchange/exchange_test.php` |
| Los paneles propios no incluyen la audiencia | flujo principal | `tests/exchange/exchange_test.php` |
