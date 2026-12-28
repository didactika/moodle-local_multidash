---
id: UC-015
name: editDashboardDetails
title: Cambiar el nombre y la descripción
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

# UC-015 Cambiar el nombre y la descripción

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/editDashboardDetails/README.md) | [Diseño](../../../design/use-cases/editDashboardDetails/README.md) | [Implementación](../../../implementation/use-cases/editDashboardDetails/README.md) | [Pruebas](../../../implementation/use-cases/editDashboardDetails/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Editor |
| Paquete | Administración |
| Objetivo | Indicar qué es un panel y para qué sirve. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-003 |
| Entidades del dominio | Dashboard |

## Contexto

En el modo edición, **Nombre y descripción** abre un diálogo sobre el panel, de modo que el editor ve cambiar ambos sin salir de él.

Cómo se hace: [Crear un panel](page:guides/managers/create-a-dashboard).

## Precondiciones

- El editor puede cambiar el panel (RN-006, RN-007).
- El modo edición está activado.

## Postcondiciones

- Éxito: el panel muestra el nombre y la descripción nuevos.
- Fallo: el panel conserva los que tenía.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Nombre y descripción**. | Abre el diálogo con los actuales. |
| 2 | Los cambia y selecciona **Guardar cambios**. | Los guarda y los muestra en el panel. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | El nombre está vacío. | Lo pide y deja abierto el diálogo. | Paso 2 |
| A2 | 2 | El editor cierra el diálogo. | No cambia nada. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-006 | **Panel de Moodle** nunca se elimina, se copia, se exporta, recibe una audiencia ni lo edita el plugin; se ordena, se activa y se desactiva como los demás. |
| RN-007 | Un panel personal solo lo cambia su dueño. Quien tiene `local/multidash:viewothers` lo ve y lo previsualiza, y solo lo elimina si además tiene `local/multidash:managesite`. |
| RN-018 | Crear, cambiar y eliminar un panel, del sitio o personal, se escribe en el registro del sitio, con quién lo hizo. Moverlo en su lista no. |
| RN-019 | Una descripción conserva el formato en el que se escribió, también cuando el panel se copia o se importa. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
