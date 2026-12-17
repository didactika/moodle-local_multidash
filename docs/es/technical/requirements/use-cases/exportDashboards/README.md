---
id: UC-009
name: exportDashboards
title: Exportar paneles
actor: Editor
package: Exchange
status: draft
origin: code
sourceOfTruth: code
requirement: RF-009
includes:
extends:
---

# UC-009 Exportar paneles

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/exportDashboards/README.md) | [Diseño](../../../design/use-cases/exportDashboards/README.md) | [Implementación](../../../implementation/use-cases/exportDashboards/README.md) | [Pruebas](../../../implementation/use-cases/exportDashboards/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Editor |
| Paquete | Intercambio |
| Objetivo | Guardar paneles, con sus bloques y su audiencia, en un fichero. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-009 |
| Entidades del dominio | Dashboard, Block, Audience rule, Exchange file |

## Contexto

**Exportar todos** guarda todos los paneles de una lista; **Exportar** en una fila guarda uno. El fichero describe los destinos de la audiencia por lo que los identifica en cualquier sitio.

## Precondiciones

- El editor puede cambiar los paneles exportados.

## Postcondiciones

- Éxito: se descarga un fichero JSON.
- Fallo: no se descarga nada y se muestra el error.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Exportar todos** o **Exportar**. | Lee los paneles de la lista, sin incluir **Panel de Moodle** (RN-006). |
| 2 |  | Escribe, para cada uno, sus campos, disposición, diseño, bloques y audiencia. |
| 3 |  | Envía el fichero, con el nombre del panel o *paneles* y la fecha. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | Un tipo de audiencia no se puede exportar. | Omite sus reglas. | Paso 3 |
| A2 | 2 | Un bloque tiene ficheros. | Lo marca con `files: true`; los ficheros no van en el fichero. | Paso 3 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-006 | **Panel de Moodle** nunca se elimina, se copia, se exporta, recibe una audiencia ni lo edita el plugin; se ordena, se activa y se desactiva como los demás. |
| RN-011 | Al importar, los roles se buscan por nombre corto, las cohortes por ID o nombre y las personas por nombre de usuario. Un destino que no se encuentra se sustituye por una de las opciones de su tipo o se omite. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
