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
| `save_design` | servicio web | `classes/external/save_design.php` | sí |
| `style` | clase | `classes/dashboard/style.php` | sí |
| Panel de diseño | AMD | `amd/src/local/edit/design.js` | sí |
| Colores del tema | AMD | `amd/src/local/edit/themecolours.js` | sí |
| Estilos del diseño | SCSS | `scss/_dashboard.scss` | sí |

## Pruebas

| Prueba | Cubre | Ubicación |
| --- | --- | --- |
| Clase de anchura | flujo principal | `tests/output/view_page_test.php` |
| Ida y vuelta del diseño en un fichero | RN-014 | `tests/exchange/exchange_test.php` |
| Un color es un color con nombre, `var:--name` o `#rrggbb`, y lo que dibuja la página | RN-014 | `tests/dashboard/style_test.php` |
| El administrador crea un panel, lo edita y deja que todos lo vean | flujo principal | `tests/behat/dashboards.feature` |
