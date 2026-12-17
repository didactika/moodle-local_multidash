# Changelog

All notable changes to this plugin will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

<!--
.github/workflows/release.yml reads this file: when $plugin->release changes
in version.php on `main` OR on any MOODLE_XXX_STABLE branch, it looks for a
"## [<that release>]" heading below and uses everything under it, verbatim,
as the GitHub Release body. If no such heading exists, NOTHING is published.

Keep an "## [Unreleased]" section above the latest release for changes that
have not shipped yet; rename it to "## [x.y.z]" (matching $plugin->release)
when you cut that release, and start a fresh "## [Unreleased]" above it.
-->

## [Unreleased]

### Added

- **Custom colour** in **Design**, for a colour that stays the same whatever the theme.
- **Keep empty columns** in the **Columns** menu of a section: a column with no blocks keeps its room out of edit mode.
- A notice, with a link to **Default Dashboard page**, for whoever edits their own copy of **Moodle dashboard** and may change the default one.

### Changed

- The capabilities have new names: `local/multidash:manage` is now `local/multidash:managesite`, `local/multidash:createown` is `local/multidash:manageown` and `local/multidash:viewall` is `local/multidash:viewothers`. Roles whose permissions were changed by hand have to be set again.
- Deleting the own dashboard of someone else takes both `viewothers` and `managesite`.
- Every list is searched, filtered and paged by the server, 12, 24, 48 or 96 rows at a time, so it stays quick with many dashboards. **All** is gone from **Rows per page**.
- A search finds every word, in any order, in the name or the description, and in **All dashboards** in the name of the owner too.
- The lists filter with chips above the table, each with how many dashboards it holds.
- In **All dashboards** the **Layout** column is gone, and on a narrow screen the owner is under the name.
- The buttons of a row have a soft tint of their colour, and an action a row cannot take is shown disabled.
- **Who can see it** is a choice between **Everyone** and **Only the people I choose**.
- **Change dashboard** groups the dashboards under **From the site** and **Mine**, and the places to manage them under **Manage**.
- **Remember my choice**, which was **Open it next time**, is a check at the foot of **Change dashboard** that saves without leaving the page.
- **Design** offers each colour of the palette of the theme once, with its name in the language of the person, and the page makes room for the panel on a wide screen.
- In edit mode the way out is a button with its name, **Done** or **Next: who can see it**.
- Out of edit mode a column with no blocks gives its room to the others, unless the section keeps its empty columns.
- A link to a dashboard that does not exist, or that the person cannot see, leads to the dashboard they have, with a warning.
- The own dashboards of a person who loses `local/multidash:manageown` are kept, but not shown until they have it again.

### Fixed

- Only the roles a person can hold are offered in **Who can see it**: never *Authenticated user* nor *Guest*.
- A new dashboard and its first blocks are made together, so a failure leaves nothing half made.
- Uninstalling removes the blocks of every dashboard and the preferences of the plugin.
- Toggling or copying a dashboard from **All dashboards** stays in that list.
- **Duplicate** shows only to whoever may copy the dashboard.
- A new order of the dashboards is seen at once, without logging in again.
- **Compact** in **Space between blocks** brings the blocks closer.
- A block kept in a region the theme does not have is shown in the block drawer, when the dashboard has it on.
- The table of a list fits the window and its card, and no page slides sideways on a phone.
- Menus open in their place, and the menu of a row closes when the page scrolls.
- Tooltips show only under the pointer or with the keyboard, and never stay over another button or a menu.
- A button or menu item clicked with the mouse no longer stays marked as if it were chosen, and what is disabled says so under the pointer.
- When the new width of a column cannot be saved, it goes back to the one that is.
- The pages of the plugin keep their navigation and breadcrumb, with a search or a filter in the address too.
- Reading an import with no file asks for the file, and its counts are right.
- The chosen options of **Design** are marked, and its icon is drawn in its colour on Moodle 5.3.
- The review and the result of an import are in a wide dialog, as its first step is.
- The items of **Change dashboard** line up with the names of its groups.

### Security

- The name of a dashboard is escaped in the dialog that chooses who can see it, so a name written as HTML is never run.
- The blocks of the own dashboard of another person are locked while it is previewed, even with edit mode on.
- An import brings only the blocks the person could add by hand.

## [1.0.0-m503] - 2026-12-09

### Added

- Dashboards of the site, made by whoever manages them and given to everyone, to roles held anywhere in the site, to cohorts or to people by name; enabled or disabled and put in order, the first one being where someone who gets several starts.
- Dashboards of one's own for people with the capability to make them, from the blocks of the standard dashboard or as a copy of the dashboard on screen, kept in My dashboards.
- A menu on the dashboard to change between the dashboards a person can see, with the choice kept for the session and, when the site and the person allow it (setting `remembercurrent` and the switch **Open it next time**), for the next sessions.
- Sections that each person can fold, remembered per dashboard, when the setting `collapsiblesections` is on.
- Sections of one to four columns, added, split, dragged into place and removed on the dashboard itself without drawing the page again, with the width of each column changed by dragging; each column a block region where blocks are added, moved and configured with the tools of Moodle, and a welcome text block in every new dashboard.
- The design of each dashboard: whether the name and the description show, the width of the page, Moodle's block drawer, the frame of the blocks, spacing and accent colour, every colour taken from the theme.
- Export of one dashboard or of a whole list to a file, and import in steps: the file is read, each dashboard is shown with what it holds and what will not come across (a block this site lacks, the files of a block, a name already in use), every role, cohort or person this site does not have is replaced or left out, and the dashboards chosen are created, turned on only when asked. Importing has its own capability.
- The dashboard of Moodle itself as one more dashboard of the list, added on install, edited in Moodle, only enabled or disabled, and left as it is when the plugin is uninstalled.
- Opening the Dashboard of Moodle takes each person to the dashboard they use (a setting), and the dashboards can be the start page of the site.
- Lists of the dashboards of the site, of one's own and of every dashboard, with a tile for each part of the list that filters it, search, pager and the actions of each row.
- Clean-up when a role, a cohort or a person is deleted, and the privacy API.
- A report of every dashboard, personal ones included, to preview or delete them, with its own capability.
- A hook, `\local_multidash\hook\audience_types`, for other plugins to add kinds of audience.
- The icon of the plugin, and the documentation in English and Spanish on docs.didactika.org: user guides with annotated screenshots, reference and the technical documentation of the plugin.
- Language packs in English, Spanish, Portuguese, Italian and French.
