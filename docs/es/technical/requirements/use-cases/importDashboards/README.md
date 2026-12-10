---
id: UC-010
name: importDashboards
title: Importar paneles
actor: Administrator
package: Exchange
status: draft
origin: code
sourceOfTruth: code
requirement: RF-010
includes:
extends:
---

# UC-010 Importar paneles

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/importDashboards/README.md) | [Diseño](../../../design/use-cases/importDashboards/README.md) | [Implementación](../../../implementation/use-cases/importDashboards/README.md) | [Pruebas](../../../implementation/use-cases/importDashboards/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Intercambio |
| Objetivo | Crear paneles a partir de un fichero tras revisar lo que le falta a este sitio. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-010 |
| Entidades del dominio | Exchange file, Dashboard, Block, Audience rule |

## Contexto

**Importar** abre un diálogo en tres pasos: **Fichero**, **Revisión**, **Resultado**. La revisión enumera los paneles del fichero, los avisos y los destinos que este sitio no tiene.

## Precondiciones

- El administrador tiene `local/multidash:import`, y `local/multidash:managesite` para **Paneles del sitio** o `local/multidash:manageown` para **Mis paneles**.

## Postcondiciones

- Éxito: los paneles elegidos existen, con sus bloques, al final de la lista.
- Fallo: no se crea nada y el paso indica por qué.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Elige un fichero y selecciona **Leer el fichero**. | Comprueba el fichero (RN-010) y planifica la importación. |
| 2 |  | Muestra los paneles, los avisos y **No encontrados en este sitio** (RN-011). |
| 3 | Elige los paneles, las sustituciones y **Activar los paneles ahora**, y selecciona **Importar**. | Crea los paneles, sus bloques y sus reglas. |
| 4 |  | Muestra el resultado y dibuja de nuevo la lista. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El fichero no es válido, es demasiado grande, no contiene ningún panel o contiene más de 50, o es más reciente. | Indica por qué y se queda en el primer paso. | Paso 1 |
| A2 | 3 | Una sustitución no es una de las opciones de su tipo. | Rechaza la importación. | Paso 3 |
| A3 | 3 | El administrador no puede elegir quién ve los paneles, o importa en **Mis paneles**. | Crea los paneles sin audiencia. | Paso 4 |
| A4 | 2 | El administrador selecciona **Elegir otro fichero**. | Vuelve al primer paso. | Paso 1 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-010 | Un fichero de importación contiene de 1 a 50 paneles, hasta 4 MB y 100 bloques por panel, y una versión de formato que no es más reciente que el plugin. No se crea nada antes de la revisión. |
| RN-011 | Al importar, los roles se buscan por nombre corto, las cohortes por ID o nombre y las personas por nombre de usuario. Un destino que no se encuentra se sustituye por una de las opciones de su tipo o se omite. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
