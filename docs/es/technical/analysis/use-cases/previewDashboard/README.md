---
id: UC-023
name: previewDashboard
title: Previsualizar un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-023 Previsualizar un panel — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/previewDashboard/README.md) | **Análisis** | [Diseño](../../../design/use-cases/previewDashboard/README.md) | [Implementación](../../../implementation/use-cases/previewDashboard/README.md) | [Pruebas](../../../implementation/use-cases/previewDashboard/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/previewDashboard/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| PreviewDashboardView | frontera | El panel con el aviso de la vista previa. |
| DashboardController | control | Lee y cambia los paneles tras comprobar quién lo pide. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |
| Layout | entidad | Secciones, anchura de la página y cajón de bloques de un panel. |
| Block | entidad | Un bloque colocado en una columna o en el cajón de bloques. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `checkPreview` responde que no y la vista abre el panel de la persona. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Una vista previa es la misma página que un panel abierto, sin elegirlo: la disposición y el diseño son los que ven los demás.
