---
id: UC-011
name: reviewAllDashboards
title: Revisar todos los paneles
actor: Auditor
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-011, RF-017
includes:
extends:
entryPoints:
interface: screens
---

# UC-011 Revisar todos los paneles

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/reviewAllDashboards/README.md) | [Diseño](../../../design/use-cases/reviewAllDashboards/README.md) | [Implementación](../../../implementation/use-cases/reviewAllDashboards/README.md) | [Pruebas](../../../implementation/use-cases/reviewAllDashboards/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Auditor |
| Paquete | Administración |
| Objetivo | Saber qué paneles existen en el sitio, incluidos los personales. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-011, RF-017 |
| Entidades del dominio | Dashboard, AudienceRule |

## Contexto

**Todos los paneles** enumera los paneles del sitio y los personales, con su dueño, sus bloques, su audiencia, su estado y su último cambio.

Cómo se hace: [Revisar todos los paneles](page:guides/managers/all-dashboards).

## Precondiciones

- El auditor tiene `local/multidash:viewothers`.

## Postcondiciones

- Éxito: el auditor ve los paneles que busca.
- Fallo: la lista no se muestra.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre **Todos los paneles**. | Muestra la primera página de la lista, con el número de paneles de cada tipo: primero los del sitio, en su orden, y después los personales, del más reciente al más antiguo. |
| 2 | Busca por nombre o dueño, o filtra por **Del sitio** o **Personales**. | Muestra los paneles que coinciden. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | Ningún panel coincide. | Lo indica y ofrece borrar la búsqueda y los filtros. | Paso 2 |
| A2 | 1 | La lista tiene más de una página. | Muestra las páginas, y la página elegida. | Paso 2 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-007 | Un panel personal solo lo cambia su dueño. Quien tiene `local/multidash:viewothers` lo ve y lo previsualiza, y solo lo elimina si además tiene `local/multidash:managesite`. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)

| Campo | Va a |
| --- | --- |
| Buscar por nombre o dueño | `Dashboard.name` |
