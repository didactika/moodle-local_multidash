---
id: MAP
status: draft
origin: code
sourceOfTruth: code
---

# Code map

| Model element | Kind | Code location | Verified |
| --- | --- | --- | --- |
| Dashboard | entity | `classes/dashboard/dashboard.php:30` | yes |
| Layout | entity | `classes/dashboard/layout.php:30` | yes |
| Section | entity | `classes/dashboard/section.php:29` | yes |
| Design | entity | `classes/dashboard/style.php:29` | yes |
| Block | entity | `classes/dashboard/block_pages.php:29` | yes |
| AudienceRule | entity | `classes/audience/audience.php:29` | yes |
| AudienceType | entity | `classes/audience/type/audience_type.php:35` | yes |
| Choice | entity | `classes/preferences.php:33` | yes |
| ExchangeFile | entity | `classes/exchange/exporter.php:36` | yes |
| Settings | entity | `settings.php:45` | yes |
| DashboardController | class | `classes/dashboard/manager.php:40` | yes |
| ChoiceController | class | `classes/audience/resolver.php:36` | yes |
| LayoutController | class | `classes/dashboard/manager.php:130` | yes |
| BlockController | class | `classes/dashboard/block_pages.php:29` | yes |
| DesignController | class | `classes/dashboard/style.php:50` | yes |
| AudienceRuleController | class | `classes/audience/assignment_store.php:27` | yes |
| AudienceTypeController | class | `classes/audience/type/registry.php:29` | yes |
| ExchangeFileController | class | `classes/exchange/importer.php:44` | yes |
| Permission checks | class | `classes/access.php:28` | yes |
| Events of a dashboard | class | `classes/event/dashboard_event.php:31` | yes |
| Page of a dashboard | class | `classes/output/view_page.php:46` | yes |
| Page of a list | class | `classes/output/manage_page.php:35` | yes |
| Rows of a list | class | `classes/output/dashboard_list.php:35` | yes |
| Tools of edit mode | class | `classes/output/edit_tools.php:33` | yes |
| Personal data | class | `classes/privacy/provider.php:42` | yes |
| `local_multidash_dash` | table | `db/install.xml:7` | yes |
| `local_multidash_assign` | table | `db/install.xml:38` | yes |
| Lists, in the browser | component | `js/esm/src/Dashboards.tsx:43` | yes |
| Edit mode, in the browser | component | `js/esm/src/EditTools.tsx:102` | yes |
| Menu, in the browser | component | `js/esm/src/Switcher.tsx:72` | yes |
| Folding, in the browser | component | `js/esm/src/FoldSections.tsx:29` | yes |
| Calls to the server | component | `js/esm/src/repository.ts:64` | yes |
