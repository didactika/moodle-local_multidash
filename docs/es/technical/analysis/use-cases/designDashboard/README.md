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
| Panel de diseño | frontera | Las opciones y su vista previa. |
| Colores del tema | control | Enumera los colores que define el tema y calcula lo que dibuja un color, para el color personalizado y su check. |
| Estilo | control | Comprueba cada valor. |
| Panel | entidad | Conserva el diseño. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Los colores se leen de las propiedades personalizadas del tema en la página, de modo que el diseño sigue al tema. Un color personalizado, elegido con el selector de color del navegador, no cambia con el tema.
