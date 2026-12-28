---
id: MAP
status: draft
origin: code
sourceOfTruth: code
---

# Mapa del código

| Elemento del modelo | Tipo | Ubicación en el código | Verificado |
| --- | --- | --- | --- |
| Dashboard | entidad | `classes/dashboard/dashboard.php:30` | sí |
| Layout | entidad | `classes/dashboard/layout.php:30` | sí |
| Section | entidad | `classes/dashboard/section.php:29` | sí |
| Design | entidad | `classes/dashboard/style.php:29` | sí |
| Block | entidad | `classes/dashboard/block_pages.php:29` | sí |
| AudienceRule | entidad | `classes/audience/audience.php:29` | sí |
| AudienceType | entidad | `classes/audience/type/audience_type.php:35` | sí |
| Choice | entidad | `classes/preferences.php:33` | sí |
| ExchangeFile | entidad | `classes/exchange/exporter.php:36` | sí |
| Settings | entidad | `settings.php:45` | sí |
| DashboardController | clase | `classes/dashboard/manager.php:40` | sí |
| ChoiceController | clase | `classes/audience/resolver.php:36` | sí |
| LayoutController | clase | `classes/dashboard/manager.php:130` | sí |
| BlockController | clase | `classes/dashboard/block_pages.php:29` | sí |
| DesignController | clase | `classes/dashboard/style.php:50` | sí |
| AudienceRuleController | clase | `classes/audience/assignment_store.php:27` | sí |
| AudienceTypeController | clase | `classes/audience/type/registry.php:29` | sí |
| ExchangeFileController | clase | `classes/exchange/importer.php:44` | sí |
| Comprobación de permisos | clase | `classes/access.php:28` | sí |
| Eventos de un panel | class | `classes/event/dashboard_event.php:31` | sí |
| Página de un panel | clase | `classes/output/view_page.php:46` | sí |
| Página de una lista | clase | `classes/output/manage_page.php:35` | sí |
| Filas de una lista | clase | `classes/output/dashboard_list.php:35` | sí |
| Herramientas del modo edición | clase | `classes/output/edit_tools.php:33` | sí |
| Datos personales | clase | `classes/privacy/provider.php:42` | sí |
| `local_multidash_dash` | tabla | `db/install.xml:7` | sí |
| `local_multidash_assign` | tabla | `db/install.xml:38` | sí |
| Listas, en el navegador | componente | `js/esm/src/Dashboards.tsx:43` | sí |
| Modo edición, en el navegador | componente | `js/esm/src/EditTools.tsx:102` | sí |
| Menú, en el navegador | componente | `js/esm/src/Switcher.tsx:72` | sí |
| Plegado, en el navegador | componente | `js/esm/src/FoldSections.tsx:29` | sí |
| Llamadas al servidor | componente | `js/esm/src/repository.ts:60` | sí |
