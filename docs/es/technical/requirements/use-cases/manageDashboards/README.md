---
id: UC-003
name: manageDashboards
title: Crear, cambiar y eliminar un panel del sitio
actor: Administrator
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003
includes:
extends:
---

# UC-003 Crear, cambiar y eliminar un panel del sitio

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/manageDashboards/README.md) | [Diseño](../../../design/use-cases/manageDashboards/README.md) | [Implementación](../../../implementation/use-cases/manageDashboards/README.md) | [Pruebas](../../../implementation/use-cases/manageDashboards/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Administración |
| Objetivo | Preparar los paneles que verán otras personas. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-003 |
| Entidades del dominio | Dashboard, Block |

## Contexto

Un administrador crea un panel desde **Paneles del sitio**, le da un nombre y una descripción, y llega al modo edición con los bloques del Área personal predeterminada. Más adelante lo renombra, lo duplica o lo elimina desde la lista.

## Precondiciones

- El administrador tiene `local/multidash:managesite`.

## Postcondiciones

- Éxito: el panel existe, cambia o se elimina con sus bloques.
- Fallo: no cambia nada y el formulario o la lista indican por qué.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Nuevo panel**. | Muestra el formulario: **Nombre**, **Descripción**, **Estado**. |
| 2 | Lo rellena y selecciona **Crear y añadir bloques**. | Crea el panel al final de la lista, con un bloque **Bienvenida** y copias de los bloques del Área personal predeterminada. |
| 3 |  | Abre el panel en modo edición con un aviso. |
| 4 | Lo organiza ([UC-005](../arrangeSections/README.md)) y elige quién lo ve ([UC-007](../chooseAudience/README.md)). |  |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | El nombre está vacío. | El formulario lo pide. | Paso 2 |
| A2 | 1 | El administrador selecciona **Nombre y descripción** en un panel. | Abre el formulario en un diálogo y lo guarda sin salir de la página. | Fin |
| A3 | 1 | El administrador selecciona **Duplicar** en una fila. | Copia el panel con sus bloques, desactivado y sin audiencia, al final (RN-008). | Fin |
| A4 | 1 | El administrador selecciona **Eliminar** en una fila y confirma. | Elimina el panel, sus bloques, su audiencia y las elecciones que apuntan a él (RN-009). | Fin |
| A5 | 1 | La fila es **Panel de Moodle**. | No ofrece duplicar, exportar ni eliminar; **Editar** abre la página del Área personal predeterminada de Moodle (RN-006). | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-006 | **Panel de Moodle** nunca se elimina, se copia, se exporta, recibe una audiencia ni lo edita el plugin; se ordena, se activa y se desactiva como los demás. |
| RN-008 | Una copia de un panel del sitio va al final de la lista, desactivada y sin audiencia; una copia personal queda activada. |
| RN-009 | Eliminar un panel elimina sus bloques, su audiencia y las elecciones recordadas que apuntan a él. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
