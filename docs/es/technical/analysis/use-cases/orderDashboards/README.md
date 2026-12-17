---
id: UC-004
name: orderDashboards
title: Ordenar, activar y desactivar los paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Ordenar, activar y desactivar los paneles — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/orderDashboards/README.md) | **Análisis** | [Diseño](../../../design/use-cases/orderDashboards/README.md) | [Implementación](../../../implementation/use-cases/orderDashboards/README.md) | [Pruebas](../../../implementation/use-cases/orderDashboards/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/orderDashboards/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| Lista de paneles | frontera | Filas con un asa y un menú de acciones. |
| Servicios de la lista | control | Llaman a los servicios web y dibujan la respuesta. |
| Gestor de paneles | control | Mueve y activa paneles. |
| Panel | entidad | Su orden y su estado. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Cada escritura responde con la lista tal como queda después del cambio, de modo que la página nunca pregunta dos veces.
