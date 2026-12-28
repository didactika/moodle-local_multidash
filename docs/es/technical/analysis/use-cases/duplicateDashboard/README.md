---
id: UC-016
name: duplicateDashboard
title: Duplicar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Duplicar un panel — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/duplicateDashboard/README.md) | **Análisis** | [Diseño](../../../design/use-cases/duplicateDashboard/README.md) | [Implementación](../../../implementation/use-cases/duplicateDashboard/README.md) | [Pruebas](../../../implementation/use-cases/duplicateDashboard/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/duplicateDashboard/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| DuplicateDashboardView | frontera | La lista y las acciones de cada fila. |
| DashboardController | control | Lee y cambia los paneles tras comprobar quién lo pide. |
| BlockController | control | Copia, mueve y elimina los bloques de un panel. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |
| Block | entidad | Un bloque colocado en una columna o en el cajón de bloques. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `DashboardController` no conserva nada y la vista lo indica. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

La audiencia no se copia, de modo que una copia nunca muestra por sorpresa lo que aún se está preparando.
