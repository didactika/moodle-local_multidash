---
id: UC-020
name: openOwnDashboards
title: Abrir mis paneles
actor: User
package: Dashboards
status: draft
origin: code
sourceOfTruth: code
requirement: RF-008, RF-017
includes:
extends:
entryPoints:
interface: screens
---

# UC-020 Abrir mis paneles

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/openOwnDashboards/README.md) | [Diseño](../../../design/use-cases/openOwnDashboards/README.md) | [Implementación](../../../implementation/use-cases/openOwnDashboards/README.md) | [Pruebas](../../../implementation/use-cases/openOwnDashboards/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Usuario |
| Paquete | Paneles |
| Objetivo | Ver los paneles que uno ha hecho y elegir qué hacer con ellos. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-008, RF-017 |
| Entidades del dominio | Dashboard |

## Contexto

**Mis paneles**, en el menú de cualquier panel, enumera los que hizo la persona. Solo ella los ve; desde aquí los crea, edita, ordena, duplica, exporta y elimina.

Cómo se hace: [Hacer sus propios paneles](page:guides/your-own-dashboards).

## Precondiciones

- La persona tiene `local/multidash:manageown` y `local/multidash:view`.

## Postcondiciones

- Éxito: la persona ve sus propios paneles y ninguno de otra.
- Fallo: la lista no se muestra.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Mis paneles**. | Muestra los paneles de la persona, en su orden. |
| 2 | Busca por nombre, si lo necesita. | Muestra los que coinciden. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona no ha hecho ninguno. | Lo indica y ofrece **Nuevo panel**. | Fin |
| A2 | 2 | Ninguno coincide. | Lo indica y ofrece borrar la búsqueda. | Paso 2 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-007 | Un panel personal solo lo cambia su dueño. Quien tiene `local/multidash:viewothers` lo ve y lo previsualiza, y solo lo elimina si además tiene `local/multidash:managesite`. |
| RN-017 | Un panel personal está siempre activado: solo los paneles del sitio se activan y se desactivan. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)

| Campo | Va a |
| --- | --- |
| Buscar en sus paneles | `Dashboard.name` |
