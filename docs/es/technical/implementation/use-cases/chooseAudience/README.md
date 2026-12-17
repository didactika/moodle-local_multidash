---
id: UC-007
name: chooseAudience
title: Elegir quién ve un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Elegir quién ve un panel — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/chooseAudience/README.md) | [Análisis](../../../analysis/use-cases/chooseAudience/README.md) | [Diseño](../../../design/use-cases/chooseAudience/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/chooseAudience/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/chooseAudience/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `audience_form` | formulario dinámico | `classes/form/audience_form.php` | sí |
| `audience` | objeto de valor | `classes/audience/audience.php` | sí |
| `assignment_store` | clase | `classes/audience/assignment_store.php` | sí |
| Tipos de audiencia | clases | `classes/audience/type/` | sí |
| Diálogo | AMD | `amd/src/local/common/modalform.js` | sí |

## Pruebas

| Prueba | Cubre | Ubicación |
| --- | --- | --- |
| Paneles por cada tipo de audiencia | RN-003 | `tests/resolver_test.php` |
| Tipos del núcleo | flujo principal | `tests/audience/registry_test.php` |
| El administrador crea un panel, lo edita y deja que todos lo vean | flujo principal, A1 | `tests/behat/dashboards.feature` |
