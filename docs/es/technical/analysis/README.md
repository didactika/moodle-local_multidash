---
id: ANA
status: draft
origin: code
sourceOfTruth: code
---

# Análisis

## Clases de análisis

![Clases de análisis](./class-diagram.svg)

Estereotipos: `<<boundary>>` interfaz, `<<control>>` coordinación, `<<entity>>` información del dominio.

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| Página del panel, Menú del panel, Herramientas de edición, Panel de diseño | frontera | Lo que una persona ve en un panel y en el modo edición. |
| Lista de paneles, Informe, Mis paneles | frontera | Las tres listas: la del sitio, la de todos los paneles y la de una persona. |
| Formulario del panel, Diálogo de audiencia, Diálogo de importación | frontera | Los formularios y los diálogos. |
| Gancho del panel, Observador | control | Responden a los ganchos y a los eventos de Moodle. |
| Resolvedor | control | Encuentra los paneles de una persona y el que esta encuentra. |
| Gestor de paneles | control | Crea, cambia, ordena, duplica y elimina paneles. |
| Páginas de bloques | control | Copia, mueve y elimina bloques. |
| Exportador, Importador | control | Escriben y leen el fichero de intercambio. |
| Registro, Tipos de audiencia | control | Los tipos de audiencia. |
| Panel, Sección, Regla de audiencia, Bloque, Elección | entidad | La información almacenada. |

## Realizaciones de casos de uso

| ID | Caso de uso | Colaboración |
| --- | --- | --- |
| UC-001 | [Abrir el panel](./use-cases/openDashboard/README.md) | [colaboración](./use-cases/openDashboard/collaboration.svg) |
| UC-002 | [Cambiar de panel](./use-cases/switchDashboard/README.md) | [colaboración](./use-cases/switchDashboard/collaboration.svg) |
| UC-003 | [Crear, cambiar y eliminar un panel del sitio](./use-cases/manageDashboards/README.md) | [colaboración](./use-cases/manageDashboards/collaboration.svg) |
| UC-004 | [Ordenar, activar y desactivar los paneles](./use-cases/orderDashboards/README.md) | [colaboración](./use-cases/orderDashboards/collaboration.svg) |
| UC-005 | [Organizar secciones y columnas](./use-cases/arrangeSections/README.md) | [colaboración](./use-cases/arrangeSections/collaboration.svg) |
| UC-006 | [Diseñar un panel](./use-cases/designDashboard/README.md) | [colaboración](./use-cases/designDashboard/collaboration.svg) |
| UC-007 | [Elegir quién ve un panel](./use-cases/chooseAudience/README.md) | [colaboración](./use-cases/chooseAudience/collaboration.svg) |
| UC-008 | [Hacerse un panel propio](./use-cases/makeOwnDashboard/README.md) | [colaboración](./use-cases/makeOwnDashboard/collaboration.svg) |
| UC-009 | [Exportar paneles](./use-cases/exportDashboards/README.md) | [colaboración](./use-cases/exportDashboards/collaboration.svg) |
| UC-010 | [Importar paneles](./use-cases/importDashboards/README.md) | [colaboración](./use-cases/importDashboards/collaboration.svg) |
| UC-011 | [Revisar todos los paneles](./use-cases/reviewAllDashboards/README.md) | [colaboración](./use-cases/reviewAllDashboards/collaboration.svg) |
| UC-012 | [Olvidar los roles, las cohortes y las personas eliminados](./use-cases/forgetDeletedTargets/README.md) | [colaboración](./use-cases/forgetDeletedTargets/collaboration.svg) |
| UC-013 | [Añadir tipos de audiencia](./use-cases/addAudienceTypes/README.md) | [colaboración](./use-cases/addAudienceTypes/collaboration.svg) |
