---
id: UC-004
name: orderDashboards
title: Ordenar, activar y desactivar los paneles
actor: Administrator
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-004
includes:
extends:
---

# UC-004 Ordenar, activar y desactivar los paneles

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/orderDashboards/README.md) | [Diseño](../../../design/use-cases/orderDashboards/README.md) | [Implementación](../../../implementation/use-cases/orderDashboards/README.md) | [Pruebas](../../../implementation/use-cases/orderDashboards/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Administración |
| Objetivo | Decidir qué panel se encuentra primero y cuáles se ven. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-004 |
| Entidades del dominio | Dashboard |

## Contexto

El orden de **Paneles del sitio** es el orden de **Cambiar de panel**, y una persona que puede ver varios empieza por el primero. Un administrador arrastra filas, o las mueve con las teclas de flecha, y las activa o desactiva.

## Precondiciones

- El administrador tiene `local/multidash:managesite`.
- Para ordenar, no hay ninguna búsqueda ni ningún filtro aplicados.

## Postcondiciones

- Éxito: el nuevo orden o estado queda guardado y la lista se dibuja de nuevo.
- Fallo: la lista queda como estaba y se muestra un error.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Arrastra una fila por su asa, o pulsa sobre ella la tecla de flecha arriba o abajo. | Calcula cuántos lugares se mueve. |
| 2 |  | Guarda el movimiento mediante el servicio web. |
| 3 |  | Responde con la lista en su nuevo orden y la dibuja. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | Hay una búsqueda o un filtro aplicados. | Las asas están desactivadas. | Fin |
| A2 | 1 | El administrador selecciona **Desactivar** o **Activar** en **Más acciones**. | Guarda el estado; un panel desactivado no lo ve nadie (RN-001). | Fin |
| A3 | 2 | El servidor lo rechaza. | Muestra el error y conserva la lista. | Paso 1 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-001 | Una persona ve los paneles del sitio que están activados y a cuya audiencia pertenece, **Panel de Moodle** mientras esté activado, y sus propios paneles: primero los del sitio, en el orden de la lista, y después los suyos. |
| RN-006 | **Panel de Moodle** nunca se elimina, se copia, se exporta, recibe una audiencia ni lo edita el plugin; se ordena, se activa y se desactiva como los demás. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
