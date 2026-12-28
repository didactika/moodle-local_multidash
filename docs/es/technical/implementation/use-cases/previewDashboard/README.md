---
id: UC-023
name: previewDashboard
title: Previsualizar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-023 Previsualizar un panel — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/previewDashboard/README.md) | [Análisis](../../../analysis/use-cases/previewDashboard/README.md) | [Diseño](../../../design/use-cases/previewDashboard/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/previewDashboard/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/previewDashboard/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `view.php` | página | `view.php:162` | sí |
| `access::can_preview` | método | `classes/access.php:106` | sí |
| `view_page::set_up_blocks` | método | `classes/output/view_page.php:100` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Los bloques de un panel previsualizado no se pueden cambiar | RN-007 | `tests/output/view_page_test.php:123` | pasa |
| Sin prueba automática | A1 |  | sin ejecutar |
