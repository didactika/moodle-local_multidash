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
| ExportDashboardsView | frontera | La lista, con **Exportar todos** y **Exportar**. |
| ExchangeFileController | control | Escribe y lee el fichero de intercambio. |
| AudienceTypeController | control | Reúne los tipos de audiencia propios y los de otros plugins. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |
| Block | entidad | Un bloque colocado en una columna o en el cajón de bloques. |
| AudienceRule | entidad | Un destino que puede ver un panel del sitio. |
| ExchangeFile | entidad | El fichero que lleva paneles entre sitios. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `ExchangeFileController` no encuentra nada que escribir y la vista lo indica. |
| A2 | `readSettings` indica que el bloque tiene ficheros; `ExchangeFile` lo anota. |
| A3 | `nameTarget` no responde nada y la regla no se escribe. |
| A4 | `ExchangeFileController` encuentra personas en la audiencia; la vista pregunta antes de escribir el fichero. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

Cada tipo de audiencia decide cómo se nombran sus destinos fuera del sitio, de modo que un tipo añadido por otro plugin también viaja.
