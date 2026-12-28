---
id: UC-022
name: foldSection
title: Plegar una sección
status: draft
origin: code
sourceOfTruth: code
---

# UC-022 Plegar una sección — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/foldSection/README.md) | [Análisis](../../../analysis/use-cases/foldSection/README.md) | [Diseño](../../../design/use-cases/foldSection/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/foldSection/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/foldSection/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `FoldSections` | componente de React | `js/esm/src/FoldSections.tsx:28` | sí |
| `preferences::collapsible` | método | `classes/preferences.php:70` | sí |
| `preferences::collapsed` | método | `classes/preferences.php:81` | sí |
| `preferences::clean_collapsed` | método | `classes/preferences.php:143` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Las secciones plegadas siguen el ajuste | flujo principal | `tests/resolver_test.php:151` | pasa |
| Solo se pliega la sección elegida | flujo principal | `js/esm/tests/FoldSections.test.tsx:29` | pasa |
| Se vuelve a abrir y se olvida | A1 | `js/esm/tests/FoldSections.test.tsx:40` | pasa |
