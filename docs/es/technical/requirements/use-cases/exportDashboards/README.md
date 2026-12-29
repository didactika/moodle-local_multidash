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
entryPoints:
interface: screens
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
| Entidades del dominio | Dashboard, Block, AudienceRule, ExchangeFile |

## Contexto

**Exportar todos** guarda todos los paneles de una lista; **Exportar**, en una fila, guarda uno. El fichero nombra los destinos de la audiencia por lo que los identifica en cualquier sitio.

Cómo se hace: [Importar y exportar paneles](page:guides/managers/import-and-export).

## Precondiciones

- El editor puede cambiar los paneles que se exportan.

## Postcondiciones

- Éxito: el editor tiene el fichero.
- Fallo: no hay fichero y se muestra el motivo.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Exportar todos** o **Exportar**. | Lee los paneles, sin incluir **Panel de Moodle** (RN-006). |
| 2 |  | Escribe el nombre, la disposición, el diseño, los bloques y la audiencia de cada uno (RN-011). |
| 3 | Guarda el fichero. |  |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | Ninguno de los paneles se puede exportar. | Indica que el panel no está disponible. | Fin |
| A2 | 2 | Un bloque tiene ficheros, como imágenes. | Anota que los tenía; los ficheros no viajan. | Paso 3 |
| A3 | 2 | Un destino no se puede nombrar en otro sitio. | Deja fuera su regla. | Paso 3 |
| A4 | 1 | El fichero llevaría los nombres de usuario y los nombres completos de personas. | Dice qué datos lleva y pide continuar; al cancelar no hay fichero (RN-021). | Paso 2 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-006 | **Panel de Moodle** nunca se elimina, se copia, se exporta, recibe una audiencia ni lo edita el plugin; se ordena, se activa y se desactiva como los demás. |
| RN-011 | Al importar, los roles se buscan por nombre corto, las cohortes por ID o nombre y las personas por nombre de usuario. Un destino que no se encuentra se sustituye por una de las opciones de su tipo o se deja fuera. |
| RN-021 | Un fichero que lleva nombres de usuario y nombres completos de personas solo se descarga tras preguntar. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
