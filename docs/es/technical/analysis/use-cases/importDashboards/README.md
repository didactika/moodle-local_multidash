---
id: UC-010
name: importDashboards
title: Importar paneles
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Importar paneles — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/importDashboards/README.md) | **Análisis** | [Diseño](../../../design/use-cases/importDashboards/README.md) | [Implementación](../../../implementation/use-cases/importDashboards/README.md) | [Pruebas](../../../implementation/use-cases/importDashboards/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/importDashboards/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ImportDashboardsView | frontera | El diálogo con sus tres pasos. |
| ExchangeFileController | control | Escribe y lee el fichero de intercambio. |
| AudienceTypeController | control | Reúne los tipos de audiencia propios y los de otros plugins. |
| DashboardController | control | Lee y cambia los paneles tras comprobar quién lo pide. |
| ExchangeFile | entidad | El fichero que lleva paneles entre sitios. |
| Dashboard | entidad | Una página de bloques, del sitio o personal. |
| Block | entidad | Un bloque colocado en una columna o en el cajón de bloques. |
| AudienceRule | entidad | Un destino que puede ver un panel del sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `ExchangeFileController` rechaza el fichero en `reviewFile`; la vista se queda en el primer paso. |
| A2 | `importDashboards` compara cada sustitución con las opciones de `AudienceTypeController` y no crea nada. |
| A3 | `ExchangeFileController` no da reglas a `DashboardController`. |
| A4 | La vista olvida el fichero leído. |
| A5 | `reviewFile` responde con un aviso por cada bloque que se deja fuera. |

## Colaboración

![Colaboración](./collaboration.svg)

## Notas

El fichero se lee dos veces, para la revisión y para la importación, de modo que lo que se crea se comprueba siempre con el sitio tal como está en ese momento.
