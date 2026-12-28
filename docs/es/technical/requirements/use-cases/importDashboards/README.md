---
id: UC-010
name: importDashboards
title: Importar paneles
actor: Editor
package: Exchange
status: draft
origin: code
sourceOfTruth: code
requirement: RF-010
includes:
extends:
entryPoints:
interface: screens
---

# UC-010 Importar paneles

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/importDashboards/README.md) | [Diseño](../../../design/use-cases/importDashboards/README.md) | [Implementación](../../../implementation/use-cases/importDashboards/README.md) | [Pruebas](../../../implementation/use-cases/importDashboards/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Editor |
| Paquete | Intercambio |
| Objetivo | Crear paneles a partir de un fichero tras revisar lo que le falta a este sitio. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-010 |
| Entidades del dominio | ExchangeFile, Dashboard, Block, AudienceRule |

## Contexto

**Importar** abre un diálogo con tres pasos: **Fichero**, **Revisión** y **Resultado**. La revisión enumera los paneles del fichero, los avisos y los destinos que este sitio no tiene.

Cómo se hace: [Importar y exportar paneles](page:guides/managers/import-and-export).

## Precondiciones

- El editor tiene `local/multidash:import`, y `local/multidash:managesite` para **Paneles del sitio** o `local/multidash:manageown` y `local/multidash:view` para **Mis paneles**.

## Postcondiciones

- Éxito: los paneles elegidos existen, con sus bloques, al final de la lista.
- Fallo: no se crea nada y se muestra el motivo.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Elige un fichero y selecciona **Leer el fichero**. | Comprueba el fichero (RN-010) y busca sus destinos en este sitio (RN-011). |
| 2 |  | Muestra los paneles, los avisos y **No encontrados en este sitio**. |
| 3 | Elige los paneles, las sustituciones y **Activar los paneles ahora**, y selecciona **Importar**. | Crea los paneles, sus bloques y sus reglas. |
| 4 |  | Muestra el resultado y dibuja de nuevo la lista. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El fichero no es de paneles, es demasiado grande, es más reciente, o contiene ninguno o más de 50. | Indica por qué y se queda en el primer paso. | Paso 1 |
| A2 | 3 | Una sustitución no es una de las opciones de su tipo. | No crea nada y lo indica. | Paso 3 |
| A3 | 3 | El editor no puede elegir quién ve los paneles, o importa en **Mis paneles**. | Crea los paneles sin la audiencia del fichero. | Paso 4 |
| A4 | 2 | El editor selecciona **Elegir otro fichero**. | Vuelve al primer paso. | Paso 1 |
| A5 | 2 | Un bloque no está instalado, o el editor no puede añadirlo. | Avisa de que el bloque se deja fuera. | Paso 3 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-010 | Un fichero de importación contiene de 1 a 50 paneles, hasta 4 MB, y una versión de formato que no es más reciente que el plugin; de cada panel se leen los 100 primeros bloques. No se crea nada antes de la revisión. Un valor del fichero de un tipo erróneo toma su valor por defecto. |
| RN-011 | Al importar, los roles se buscan por nombre corto, las cohortes por ID o nombre y las personas por nombre de usuario. Un destino que no se encuentra se sustituye por una de las opciones de su tipo o se deja fuera. Un destino encontrado se muestra con el nombre que tiene en este sitio. |
| RN-018 | Crear, cambiar y eliminar un panel, del sitio o personal, se escribe en el registro del sitio, con quién lo hizo. Moverlo en su lista no. |
| RN-019 | Una descripción conserva el formato en el que se escribió, también cuando el panel se copia o se importa. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)

| Campo | Va a |
| --- | --- |
| Fichero | `ExchangeFile.dashboards` |
| Activar los paneles ahora | `Dashboard.enabled` |
| Cohorte «Primer curso» | `AudienceRule.targetid` |
