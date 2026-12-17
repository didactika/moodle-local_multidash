---
id: UC-001
name: openDashboard
title: Abrir el panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Abrir el panel — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openDashboard/README.md) | **Análisis** | [Diseño](../../../design/use-cases/openDashboard/README.md) | [Implementación](../../../implementation/use-cases/openDashboard/README.md) | [Pruebas](../../../implementation/use-cases/openDashboard/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/openDashboard/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| Página del panel | frontera | Dibuja un panel y su menú. |
| Gancho del panel | control | Envía `/my/` al panel de la persona. |
| Resolvedor | control | Encuentra los paneles que una persona puede ver y el que esta encuentra. |
| Tipos de audiencia | control | Indican qué reglas cumple una persona. |
| Panel | entidad | El panel dibujado. |
| Regla de audiencia | entidad | Quién puede ver un panel. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Cada tipo de audiencia añade una condición a la misma consulta, de modo que los paneles de una persona se leen de una vez, sea cual sea el número de tipos.
