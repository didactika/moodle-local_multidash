---
id: LOG
status: draft
origin: code
sourceOfTruth: code
---

# Decisions and discarded ideas

## Decisions

| ID | Date | Decision | Why |
| --- | --- | --- | --- |
| DEC-001 | 2026-12-08 | The blocks of a dashboard are blocks of Moodle, on a page of their own. | Adding, configuring and moving blocks is what Moodle already does, with any block installed. |
| DEC-002 | 2026-12-08 | A region is named after the id of its section and its column. | Moving a section does not move its blocks; Moodle also accepts only letters, digits, hyphens and underscores in the name. |
| DEC-003 | 2026-12-08 | Each kind of audience gives one condition for a single query. | The dashboards of a person are read at once, and other plugins can add kinds. |
| DEC-004 | 2026-12-08 | An import is reviewed before anything is created. | The person sees what the site lacks and decides what replaces it. |
| DEC-005 | 2026-12-11 | An address of a dashboard that is not available leads to the current one, with a warning. | An old bookmark does not end in an error page. |
| DEC-006 | 2026-12-14 | Whoever loses `local/multidash:manageown` stops finding their personal dashboards, which are kept. | Only whoever may manage them has them; they come back with the capability. |
| DEC-007 | 2026-12-14 | A column without blocks gives its room to the others, unless its section keeps empty columns. | With empty columns kept, the section looks the same with or without its blocks; it is a choice and is off by default. |
| DEC-008 | 2026-12-15 | A colour can also be a custom one, which does not follow the theme. | A custom colour stays the same when the theme changes. |
| DEC-009 | 2026-12-16 | The lists are searched, filtered and paged on the server. | They stay quick with many dashboards. |
| DEC-010 | 2026-12-28 | Creating, changing and deleting a dashboard are events of Moodle, all of them in the system context; moving it in its list is not one. | The capabilities of the plugin are of the whole site, and a dashboard outlives the context of its owner. |

## Discarded

| Idea | Why it was discarded |
| --- | --- |
| Asking the server for the list again after each change. | The change already answers with the first page, so the second request added nothing. |
| Sending whoever uses **Moodle dashboard** to a fixed address of it. | The address stayed in the browser, and a new order of the dashboards was not seen until the next login. |
| Offering every colour that the theme declares. | Many are not of a palette; only those of a palette are offered. |
