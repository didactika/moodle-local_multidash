---
id: UC-006
name: designDashboard
title: Diseñar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Diseñar un panel — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/designDashboard/README.md) | **Análisis** | [Diseño](../../../design/use-cases/designDashboard/README.md) | [Implementación](../../../implementation/use-cases/designDashboard/README.md) | [Pruebas](../../../implementation/use-cases/designDashboard/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/designDashboard/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| DesignDashboardView | frontera | El panel lateral con las opciones y el panel que las muestra. |
| DesignController | control | Comprueba cada valor del diseño. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |
| Design | entidad | Título, marco, espaciado y color de un panel. |
| Layout | entidad | Secciones, anchura de la página y cajón de bloques de un panel. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | La vista da a `Design` un color que se mantiene igual. |
| A2 | La vista vuelve a dibujar el diseño guardado; no se envía nada. |
| A3 | La vista conserva lo elegido para intentarlo de nuevo. |
| A4 | La vista vuelve a cargar el panel con el diseño guardado. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

El título y el cajón de bloques pertenecen a la página que rodea al panel; por eso no se muestran hasta que se guardan.
