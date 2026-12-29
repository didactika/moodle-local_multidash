---
id: UC-017
name: deleteDashboard
title: Eliminar un panel
actor: Editor, Auditor
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003, RF-011
includes:
extends:
entryPoints:
interface: screens
---

# UC-017 Eliminar un panel

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/deleteDashboard/README.md) | [Diseño](../../../design/use-cases/deleteDashboard/README.md) | [Implementación](../../../implementation/use-cases/deleteDashboard/README.md) | [Pruebas](../../../implementation/use-cases/deleteDashboard/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Editor, Auditor |
| Paquete | Administración |
| Objetivo | Quitar un panel que ya no hace falta. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-003, RF-011 |
| Entidades del dominio | Dashboard, Block, AudienceRule, Choice |

## Contexto

**Eliminar** está en las acciones de una fila, en las tres listas. Un auditor que además gestiona el sitio puede eliminar un panel personal que no debería estar.

Cómo se hace: [Gestionar la lista de paneles](page:guides/managers/manage-the-list).

## Precondiciones

- La persona puede eliminar el panel: el suyo, uno del sitio con `local/multidash:managesite`, o uno personal de otra con `local/multidash:viewothers` además (RN-006, RN-007).

## Postcondiciones

- Éxito: el panel ya no existe y quien lo usaba encuentra otro (RN-009).
- Fallo: el panel queda como estaba.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Eliminar**. | Pide confirmación, con el nombre del panel. En un panel personal de otra persona dice además de quién es y ofrece **Avisar a {propietario}**, activado de entrada (RN-020). |
| 2 | Confirma. | Elimina el panel, sus bloques, sus reglas y las elecciones que apuntan a él (RN-009) y, si se pidió el aviso, avisa después al propietario. |
| 3 |  | Dibuja de nuevo la lista. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | La persona cancela. | No elimina nada. | Fin |
| A2 | 2 | El panel no se puede eliminar. | Lo indica y deja la lista como estaba. | Fin |
| A3 | 2 | El aviso no se puede enviar. | Mantiene la eliminación y dice que no se pudo enviar el aviso. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-006 | **Panel de Moodle** nunca se elimina, se copia, se exporta, recibe una audiencia ni lo edita el plugin; se ordena, se activa y se desactiva como los demás. |
| RN-007 | Un panel personal solo lo cambia su dueño. Quien tiene `local/multidash:viewothers` lo ve y lo previsualiza, y solo lo elimina si además tiene `local/multidash:managesite`. |
| RN-009 | Eliminar un panel elimina sus bloques, su audiencia y las elecciones que apuntan a él. |
| RN-018 | Crear, cambiar y eliminar un panel, del sitio o personal, se escribe en el registro del sitio, con quién lo hizo. Moverlo en su lista no. |
| RN-020 | Quien elimina el panel personal de otra persona puede avisarla. No se avisa de un panel del sitio ni de uno propio, ni se avisa a una cuenta eliminada o suspendida. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
