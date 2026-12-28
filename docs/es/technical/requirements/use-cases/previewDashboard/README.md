---
id: UC-023
name: previewDashboard
title: Previsualizar un panel
actor: Auditor
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-011
includes:
extends:
entryPoints:
interface: screens
---

# UC-023 Previsualizar un panel

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/previewDashboard/README.md) | [Diseño](../../../design/use-cases/previewDashboard/README.md) | [Implementación](../../../implementation/use-cases/previewDashboard/README.md) | [Pruebas](../../../implementation/use-cases/previewDashboard/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Auditor |
| Paquete | Administración |
| Objetivo | Ver un panel como lo ven sus destinatarios, sin convertirlo en uno propio. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-011 |
| Entidades del dominio | Dashboard, Layout, Block |

## Contexto

**Vista previa**, en una fila de **Todos los paneles**, abre un panel que el auditor no usa, con un aviso que lo indica.

Cómo se hace: [Revisar todos los paneles](page:guides/managers/all-dashboards).

## Precondiciones

- El auditor tiene `local/multidash:viewothers`, o puede cambiar el panel.
- El panel no es **Panel de Moodle**.

## Postcondiciones

- Éxito: el auditor ve el panel; el que usa no cambia.
- Fallo: el auditor va a su propio panel, con un aviso.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Vista previa**. | Dibuja el panel con un aviso, y sus bloques no se pueden cambiar (RN-007). |
| 2 | Vuelve a la lista. |  |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El panel se eliminó, o la persona no puede previsualizarlo. | Lleva a la persona a su panel, con un aviso. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-007 | Un panel personal solo lo cambia su dueño. Quien tiene `local/multidash:viewothers` lo ve y lo previsualiza, y solo lo elimina si además tiene `local/multidash:managesite`. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
