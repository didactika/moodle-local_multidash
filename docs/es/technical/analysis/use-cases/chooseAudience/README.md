---
id: UC-007
name: chooseAudience
title: Elegir quién ve un panel
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Elegir quién ve un panel — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/chooseAudience/README.md) | **Análisis** | [Diseño](../../../design/use-cases/chooseAudience/README.md) | [Implementación](../../../implementation/use-cases/chooseAudience/README.md) | [Pruebas](../../../implementation/use-cases/chooseAudience/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/chooseAudience/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| Diálogo de audiencia | frontera | Un campo por cada tipo de audiencia. |
| Formulario de audiencia | control | Lee las reglas y guarda las elegidas. |
| Tipos de audiencia | control | Dibujan su propio campo y nombran sus destinos. |
| Almacén de asignaciones | control | Escribe las reglas. |
| Regla de audiencia | entidad | Un tipo y un destino. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Las reglas son un conjunto por panel (tipo y destino únicos), de modo que al guardar se sustituyen en bloque.
