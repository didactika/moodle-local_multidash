---
id: UC-002
name: switchDashboard
title: Cambiar de panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Cambiar de panel — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/switchDashboard/README.md) | **Análisis** | [Diseño](../../../design/use-cases/switchDashboard/README.md) | [Implementación](../../../implementation/use-cases/switchDashboard/README.md) | [Pruebas](../../../implementation/use-cases/switchDashboard/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/switchDashboard/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| Menú del panel | frontera | Enumera los paneles y el interruptor **Abrirlo la próxima vez**. |
| Resolvedor | control | Comprueba la elección y la conserva. |
| Preferencias | control | Indica si el sitio y la persona recuerdan la elección. |
| Elección | entidad | El panel elegido, en la sesión y en las preferencias. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

La sesión conserva la elección aunque no se recuerde nada, de modo que una persona puede cambiar de panel libremente durante una visita.
