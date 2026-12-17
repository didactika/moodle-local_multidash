---
id: MAP
status: draft
origin: code
sourceOfTruth: code
---

# Mapa del código

| Ruta | Qué contiene | Casos de uso |
| --- | --- | --- |
| `view.php` | Un panel, su menú, el modo edición y la vista previa. | UC-001, UC-002, UC-005, UC-006 |
| `manage.php`, `mine.php`, `report.php` | Las tres listas. | UC-003, UC-004, UC-008, UC-011 |
| `edit.php` | El formulario de un panel nuevo. | UC-003, UC-008 |
| `copy.php` | Hacer mi propia copia. | UC-008 |
| `export.php` | La descarga de un fichero de paneles. | UC-009 |
| `settings.php` | La categoría, las páginas y los ajustes del plugin. | UC-001 |
| `classes/dashboard/` | `dashboard`, `layout`, `section`, `style`, `store`, `manager`, `block_pages`. | UC-003 a UC-008 |
| `classes/audience/` | `resolver`, `audience`, `assignment_store` y los tipos de `type/`. | UC-001, UC-002, UC-007, UC-013 |
| `classes/exchange/` | `exporter` e `importer`. | UC-009, UC-010 |
| `classes/external/` | Las nueve funciones de servicio web y `list_result`. | UC-004 a UC-006, UC-010, UC-011 |
| `classes/form/` | `dashboard_form`, `details_form`, `audience_form`, `import_form`. | UC-003, UC-007, UC-010 |
| `classes/output/` | `view_page`, `edit_tools`, `manage_page`, `dashboard_list`, `page_text`. | UC-001, UC-004, UC-005, UC-011 |
| `classes/hook/audience_types.php` | El gancho para otros plugins. | UC-013 |
| `classes/hook_callbacks.php` | Las respuestas a los ganchos de Moodle. | UC-001 |
| `classes/observer.php` | Las respuestas a las eliminaciones de Moodle. | UC-012 |
| `classes/access.php`, `classes/preferences.php` | Quién puede hacer qué, y lo que conserva cada persona. | todos |
| `classes/privacy/provider.php` | La API de privacidad. | UC-012 |
| `amd/src/repository.js` | Todas las llamadas a servicios web de las páginas. | todos |
| `amd/src/selectors.js` | Los elementos que buscan los scripts, por página. | todos |
| `amd/src/list.js`, `amd/src/local/list/` | Las listas y el diálogo de importación. | UC-004, UC-010, UC-011 |
| `amd/src/edit.js`, `amd/src/local/edit/` | El modo edición: secciones, columnas y el panel de diseño. | UC-005, UC-006 |
| `amd/src/fold.js`, `amd/src/switcher.js` | El plegado de las secciones y **Recordar mi elección** de **Cambiar de panel**. | UC-001, UC-002 |
| `amd/src/local/common/` | Arrastre y teclas, menús, diálogos, tablas, información emergente, textos. | todos |
| `templates/` | Plantillas Mustache de `view`, `edit` y `list`. | todos |
| `db/` | `install.xml`, `access.php`, `services.php`, `hooks.php`, `events.php`. | todos |
| `tests/` | Pruebas PHPUnit y la característica de Behat. | todos |
