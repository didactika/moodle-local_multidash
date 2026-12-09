---
id: UC-009
name: exportDashboards
title: Exportar paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Exportar paneles — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/exportDashboards/README.md) | **Análisis** | [Diseño](../../../design/use-cases/exportDashboards/README.md) | [Implementación](../../../implementation/use-cases/exportDashboards/README.md) | [Pruebas](../../../implementation/use-cases/exportDashboards/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/exportDashboards/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| Lista de paneles | frontera | Los botones de exportación. |
| Exportador | control | Escribe el fichero. |
| Tipos de audiencia | control | Describen cada destino. |
| Fichero de intercambio | entidad | El fichero JSON. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

El formato lleva una versión, de modo que un plugin más antiguo rechaza un fichero más reciente.
