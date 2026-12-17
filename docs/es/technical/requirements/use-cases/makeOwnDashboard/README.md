---
id: UC-008
name: makeOwnDashboard
title: Hacerse un panel propio
actor: User
package: Dashboards
status: draft
origin: code
sourceOfTruth: code
requirement: RF-008
includes:
extends:
---

# UC-008 Hacerse un panel propio

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/makeOwnDashboard/README.md) | [Diseño](../../../design/use-cases/makeOwnDashboard/README.md) | [Implementación](../../../implementation/use-cases/makeOwnDashboard/README.md) | [Pruebas](../../../implementation/use-cases/makeOwnDashboard/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Usuario |
| Paquete | Paneles |
| Objetivo | Copiar un panel o empezar uno nuevo que solo ve uno mismo. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-008 |
| Entidades del dominio | Dashboard, Block |

## Contexto

Una persona autorizada a hacerse sus propios paneles selecciona **Hacer mi propia copia** en **Cambiar de panel**, o **Nuevo panel** en **Mis paneles**. Sus paneles se enumeran después de los del sitio.

## Precondiciones

- La persona tiene `local/multidash:manageown` y `local/multidash:view`.

## Postcondiciones

- Éxito: existe un panel personal, activado, y es el actual.
- Fallo: no se crea nada.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Hacer mi propia copia** en un panel. | Lo copia con sus bloques como panel personal de la persona (RN-008). |
| 2 |  | Convierte la copia en el panel actual y la abre con un aviso. |
| 3 | La cambia en el modo edición. | Guarda como en [UC-005](../arrangeSections/README.md) y [UC-006](../designDashboard/README.md). |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona selecciona **Nuevo panel** en **Mis paneles**. | Crea un panel personal a partir de los bloques del Área personal predeterminada y lo abre en modo edición. | Paso 3 |
| A2 | 1 | La persona está en **Panel de Moodle**. | No se ofrece **Hacer mi propia copia** (RN-006). | Fin |
| A3 | 3 | La persona ordena, duplica, exporta o elimina en **Mis paneles**. | Lo hace solo sobre sus propios paneles (RN-007). | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-006 | **Panel de Moodle** nunca se elimina, se copia, se exporta, recibe una audiencia ni lo edita el plugin; se ordena, se activa y se desactiva como los demás. |
| RN-007 | Un panel personal solo lo cambia su dueño. Quien tiene `local/multidash:viewothers` lo ve y lo previsualiza, y solo lo elimina si además tiene `local/multidash:managesite`. |
| RN-008 | Una copia de un panel del sitio va al final de la lista, desactivada y sin audiencia; una copia personal queda activada. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
