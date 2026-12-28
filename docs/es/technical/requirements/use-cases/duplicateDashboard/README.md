---
id: UC-016
name: duplicateDashboard
title: Duplicar un panel
actor: Editor
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003
includes:
extends:
entryPoints:
interface: screens
---

# UC-016 Duplicar un panel

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/duplicateDashboard/README.md) | [Diseño](../../../design/use-cases/duplicateDashboard/README.md) | [Implementación](../../../implementation/use-cases/duplicateDashboard/README.md) | [Pruebas](../../../implementation/use-cases/duplicateDashboard/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Editor |
| Paquete | Administración |
| Objetivo | Preparar un panel a partir de otro sin cambiarlo. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-003 |
| Entidades del dominio | Dashboard, Block |

## Contexto

**Duplicar**, en las acciones de una fila, copia el panel en la misma lista, con su disposición, su diseño y sus bloques.

Cómo se hace: [Gestionar la lista de paneles](page:guides/managers/manage-the-list).

## Precondiciones

- El editor puede cambiar el panel (RN-006, RN-007).

## Postcondiciones

- Éxito: la copia está al final de la lista (RN-008).
- Fallo: no se crea nada.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Duplicar**. | Copia el panel y sus bloques (RN-008). |
| 2 |  | Dibuja de nuevo la lista e indica dónde está la copia. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La copia no se puede hacer. | Lo indica y deja la lista como estaba. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-006 | **Panel de Moodle** nunca se elimina, se copia, se exporta, recibe una audiencia ni lo edita el plugin; se ordena, se activa y se desactiva como los demás. |
| RN-007 | Un panel personal solo lo cambia su dueño. Quien tiene `local/multidash:viewothers` lo ve y lo previsualiza, y solo lo elimina si además tiene `local/multidash:managesite`. |
| RN-008 | Una copia de un panel del sitio va al final de la lista, desactivada y sin audiencia; una copia personal queda activada. |
| RN-018 | Crear, cambiar y eliminar un panel, del sitio o personal, se escribe en el registro del sitio, con quién lo hizo. Moverlo en su lista no. |
| RN-019 | Una descripción conserva el formato en el que se escribió, también cuando el panel se copia o se importa. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
