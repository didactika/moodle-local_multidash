---
id: UC-001
name: openDashboard
title: Abrir el panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Abrir el panel — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openDashboard/README.md) | [Análisis](../../../analysis/use-cases/openDashboard/README.md) | [Diseño](../../../design/use-cases/openDashboard/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/openDashboard/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/openDashboard/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `hook_callbacks::after_config` | callback de gancho | `classes/hook_callbacks.php` | sí |
| `hook_callbacks::before_http_headers` | callback de gancho | `classes/hook_callbacks.php` | sí |
| `resolver` | clase | `classes/audience/resolver.php` | sí |
| `view_page` | renderable | `classes/output/view_page.php` | sí |
| Página del panel | página | `view.php` | sí |
| Plegado de las secciones | AMD | `amd/src/view/fold.js` | sí |
| Plantillas del panel | Mustache | `templates/view/page.mustache`, `templates/view/region.mustache` | sí |

## Pruebas

| Prueba | Cubre | Ubicación |
| --- | --- | --- |
| Paneles por cada tipo de audiencia | RN-001, RN-003 | `tests/resolver_test.php` |
| Nada disponible | A1 | `tests/resolver_test.php` |
| Las secciones plegadas siguen el ajuste | A3 | `tests/resolver_test.php` |
| Regiones y anchura | flujo principal | `tests/output/view_page_test.php` |
| Una persona que no recibe ningún panel conserva el estándar | A1 | `tests/behat/dashboards.feature` |
