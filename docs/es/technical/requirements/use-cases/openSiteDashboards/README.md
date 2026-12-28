---
id: UC-019
name: openSiteDashboards
title: Abrir los paneles del sitio
actor: Administrator
package: Administration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-017
includes:
extends:
entryPoints:
interface: screens
---

# UC-019 Abrir los paneles del sitio

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/openSiteDashboards/README.md) | [Diseño](../../../design/use-cases/openSiteDashboards/README.md) | [Implementación](../../../implementation/use-cases/openSiteDashboards/README.md) | [Pruebas](../../../implementation/use-cases/openSiteDashboards/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Administración |
| Objetivo | Encontrar un panel del sitio y ver su orden, su estado y su audiencia. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-017 |
| Entidades del dominio | Dashboard, AudienceRule |

## Contexto

**Paneles del sitio** es el punto de partida del administrador: desde ahí crea, ordena, activa, edita, asigna, exporta y elimina los paneles que usan otras personas.

Cómo se hace: [Gestionar la lista de paneles](page:guides/managers/manage-the-list).

## Precondiciones

- El administrador tiene `local/multidash:managesite`.

## Postcondiciones

- Éxito: el administrador ve los paneles que busca.
- Fallo: la lista no se muestra.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre **Paneles del sitio**. | Muestra la primera página de la lista, en su orden. |
| 2 | Busca por nombre, o filtra por **Activados** o **Desactivados**. | Muestra los paneles que coinciden. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | Ningún panel coincide. | Lo indica y ofrece borrar la búsqueda y los filtros. | Paso 2 |
| A2 | 1 | La lista tiene más de una página. | Muestra las páginas, y la página elegida. | Paso 2 |
| A3 | 1 | Todavía no hay paneles del sitio. | Lo indica y ofrece **Nuevo panel**. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-002 | El panel que encuentra una persona es el elegido en esta sesión; si no, el recordado, cuando el sitio y la persona recuerdan la elección y sigue disponible; si no, el primero. Sin `local/multidash:switch` siempre es el primero. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)

| Campo | Va a |
| --- | --- |
| Buscar paneles | `Dashboard.name` |
