---
id: UC-018
name: changeDashboardStatus
title: Activar o desactivar un panel
actor: Administrator
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-004
includes:
extends:
entryPoints:
interface: screens
---

# UC-018 Activar o desactivar un panel

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/changeDashboardStatus/README.md) | [Diseño](../../../design/use-cases/changeDashboardStatus/README.md) | [Implementación](../../../implementation/use-cases/changeDashboardStatus/README.md) | [Pruebas](../../../implementation/use-cases/changeDashboardStatus/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Administración |
| Objetivo | Decidir cuándo se puede usar un panel del sitio. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-004 |
| Entidades del dominio | Dashboard |

## Contexto

Un panel desactivado conserva sus bloques, su diseño y su audiencia, y nadie lo encuentra. Se puede preparar mientras está desactivado.

Cómo se hace: [Gestionar la lista de paneles](page:guides/managers/manage-the-list).

## Precondiciones

- El administrador tiene `local/multidash:managesite`.
- El panel es del sitio (RN-017).

## Postcondiciones

- Éxito: el panel tiene el otro estado y la lista lo muestra.
- Fallo: el estado queda como estaba.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Desactivar** o **Activar** en una fila. | Cambia el estado. |
| 2 |  | Dibuja de nuevo la lista e indica el nuevo estado. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El panel es **Panel de Moodle**. | No lo ofrece a nadie, o lo ofrece de nuevo a todos (RN-006). | Paso 2 |
| A2 | 1 | El cambio no se puede guardar. | Lo indica y deja el estado como estaba. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-001 | Una persona ve los paneles del sitio que están activados y a cuya audiencia pertenece, **Panel de Moodle** mientras esté activado, y sus propios paneles mientras pueda gestionarlos: primero los del sitio, en el orden de la lista, y después los suyos. |
| RN-006 | **Panel de Moodle** nunca se elimina, se copia, se exporta, recibe una audiencia ni lo edita el plugin; se ordena, se activa y se desactiva como los demás. |
| RN-017 | Un panel personal está siempre activado: solo los paneles del sitio se activan y se desactivan. |
| RN-018 | Crear, cambiar y eliminar un panel, del sitio o personal, se escribe en el registro del sitio, con quién lo hizo. Moverlo en su lista no. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
