---
id: UC-004
name: orderDashboards
title: Ordenar los paneles
actor: Editor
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

# UC-004 Ordenar los paneles

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/orderDashboards/README.md) | [Diseño](../../../design/use-cases/orderDashboards/README.md) | [Implementación](../../../implementation/use-cases/orderDashboards/README.md) | [Pruebas](../../../implementation/use-cases/orderDashboards/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Editor |
| Paquete | Administración |
| Objetivo | Decidir qué panel encuentra primero cada persona. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-004 |
| Entidades del dominio | Dashboard |

## Contexto

El orden de **Paneles del sitio** decide qué panel encuentra una persona antes de elegir uno. En **Mis paneles** decide el orden en que el dueño ve los suyos.

Cómo se hace: [Gestionar la lista de paneles](page:guides/managers/manage-the-list).

## Precondiciones

- El editor puede cambiar el panel; **Panel de Moodle** se ordena con `local/multidash:managesite`.
- La lista no está acotada por una búsqueda ni por un filtro.

## Postcondiciones

- Éxito: el panel está en su nuevo lugar.
- Fallo: el orden queda como estaba.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Arrastra el asa de una fila a otro lugar. | Muestra la fila en su nuevo lugar. |
| 2 |  | Guarda el orden y dibuja de nuevo la lista. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El editor usa las flechas arriba y abajo sobre el asa. | Mueve la fila un lugar. | Paso 2 |
| A2 | 1 | La lista está buscada o filtrada. | Desactiva las asas. | Fin |
| A3 | 2 | El cambio no se puede guardar. | Lo indica y dibuja la lista como estaba. | Paso 1 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-002 | El panel que encuentra una persona es el elegido en esta sesión; si no, el recordado, cuando el sitio y la persona recuerdan la elección y sigue disponible; si no, el primero. Sin `local/multidash:switch` siempre es el primero. |
| RN-006 | **Panel de Moodle** nunca se elimina, se copia, se exporta, recibe una audiencia ni lo edita el plugin; se ordena, se activa y se desactiva como los demás. |
| RN-007 | Un panel personal solo lo cambia su dueño. Quien tiene `local/multidash:viewothers` lo ve y lo previsualiza, y solo lo elimina si además tiene `local/multidash:managesite`. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
