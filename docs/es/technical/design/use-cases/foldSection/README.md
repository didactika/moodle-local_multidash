---
id: UC-022
name: foldSection
title: Plegar una sección
status: draft
origin: code
sourceOfTruth: code
---

# UC-022 Plegar una sección — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/foldSection/README.md) | [Análisis](../../../analysis/use-cases/foldSection/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/foldSection/README.md) | [Pruebas](../../../implementation/use-cases/foldSection/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/foldSection/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `FoldSections` | componente de React | `js/esm/src/FoldSections.tsx:29` |
| `preferences::collapsible` | método | `classes/preferences.php:70` |
| `preferences::collapsed` | método | `classes/preferences.php:81` |
| `preferences::clean_collapsed` | método | `classes/preferences.php:143` |
| `report` | función | `js/esm/src/engine/report.ts:24` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| preferencia `local_multidash_collapsed` | secciones plegadas por panel, en JSON | el valor tal como queda | un valor que no se puede leer se deja fuera; una llamada que falla se muestra a la persona |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `user_preferences` | actualización (`local_multidash_collapsed`) |
