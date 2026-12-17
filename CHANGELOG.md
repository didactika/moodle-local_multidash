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

- **Custom colour**, the first of the colours of **Design**: it opens the colour picker of the browser, for a colour that stays the same whatever the theme.
- **Keep empty columns**, at the foot of the **Columns** menu of a section: out of edit mode, a column with no blocks keeps its room instead of giving it to the other columns, so a column in the middle stays in the middle. Its help is in a tooltip. `local_multidash_save_sections` takes `keepgaps` for each section, and an export keeps it.
- Whoever turns edit mode on in **Moodle dashboard** and may change the default Dashboard is told that they are changing a copy of their own, with a link to **Default Dashboard page**.

### Fixed

- A colour of the **Design** panel shows its ring as soon as it is chosen, not once the focus leaves it.
- A tooltip shows under the pointer or where the keyboard brings the focus, and goes with a click or when the pointer leaves. A click left the focus on the button, so its tooltip stayed over the next button the pointer went to, and closing **Design** or a dialog opened the tooltip of its button with the pointer elsewhere.
- The edit button of a row darkens its tint on hover, as the other buttons of a row do, instead of turning solid blue.
- A link button takes only the tint of its colour on hover, with no border: it has no outline at rest, so the border drew a box that was never there. Moodle's help icon takes neither, as in the rest of Moodle.
- The name of a dashboard is escaped in the title of the dialog that chooses who can see it, so a name written as HTML is shown as text and never run.
- Whoever previews the own dashboard of another person from the report finds its blocks locked, even with the editing of Moodle on.
- Toggling or copying a dashboard of the site from the report keeps the report on screen instead of the list of the site.
- Only the roles a person can hold are offered to give a dashboard to: never *Authenticated user*, which is everyone, nor *Guest*.
- An import brings only the blocks the person could add by hand, as **Add a block** decides it, and one of each block a page has only one of.
- A new dashboard and its first blocks are made together, so a failure leaves no dashboard half made.
- Uninstalling removes the blocks of every dashboard and the preferences of the plugin.
- The dashboard on screen in **Change dashboard** is tinted, instead of the check of Moodle drawn over the start of its name.
- The **Duplicate** action shows only to whoever may copy the dashboard, and a dashboard of one's own can no longer be disabled through `local_multidash_set_enabled`, since it is always enabled.
- A menu, such as **Change dashboard** or the columns of a section, opens in its place below its button instead of appearing over it and then jumping down.
- A menu item, button or link clicked with the mouse no longer stays filled or ringed as if it were chosen, nor does a dialog that opens; the ring shows when moving with the keyboard.
- The dialogs of **Site dashboards** and **All dashboards**, such as importing or choosing who sees a dashboard, are drawn like the rest of the plugin.
- The chosen option of each group of the **Design** panel is tinted in the main colour with its name in bold; before, it was a pale grey that was hard to tell apart.
- **Change dashboard** stays grey when it is hovered or open, instead of a blue frame around grey text.
- A wide icon beside a text, such as the one of **Everyone**, keeps its width, and the buttons of the header of a list stay beside its description.
- The table of a list takes the room the window leaves it, as it was meant to: the script set a variable the styles no longer read, so the table was always 34rem high. It leaves under its card the margin Moodle keeps at the foot of the page, so on a computer the page does not scroll and the help button of Moodle stays under the card instead of over its pager. On a phone the page scrolls instead of the table.
- The menu of a row closes when the page scrolls, as it already did when its table scrolled: it floats over the page, so it stayed where it was while its row moved away, on a phone or on a page taller than the window.
- **Site dashboards** and **All dashboards** keep the navigation of **Site administration** and their breadcrumb when the address holds the search, the filter or the page of the list, as it does after reloading.
- A column whose width is changed, by dragging the line between columns or with the arrow keys, goes back to its saved width when saving fails.
- On a phone in edit mode the lines between columns are hidden: the columns are one under the other there, and the lines made the page wider than the screen.
- Reading an import with no file chosen asks for the file instead of saying that it cannot be read as a file of dashboards.
- The review of an import no longer says *1 dashboards*, and the count of roles, cohorts and people found on the site leaves out **Everyone**.
- The page of a new dashboard of the site keeps the navigation of **Site administration**, with its breadcrumb; the page of a new dashboard of one's own marks **Dashboard** in the menu, has **My dashboards** in its breadcrumb and shows its title once.
- The tooltip of a button no longer stays on screen while a row or a section is dragged.
- The check of the chosen colour in the **Design** panel is in the middle of the colour.
- Out of edit mode on a phone, a dashboard is no wider than the screen: the rows of its sections had margins Moodle leaves no room for there, so the page slid sideways.
- The tables of the lists fit their card instead of scrolling sideways at many widths: the column of the names takes what the others leave, down to 7rem; below 992 px a name takes up to two lines before it is cut, and the **Moodle** chip goes under the name when both do not fit side by side. On a phone the first column stays in sight only while a table does scroll sideways.
- The tooltip of the button of a row no longer shows over its menu while the menu is open.
- **Compact** in **Space between blocks** brings the blocks closer, as it was meant to: the spacing Moodle gives every block won over it, so it changed nothing, neither while designing nor once saved.
- With the block drawer on, a block kept in a region the theme does not have, such as the `side-post` of the default Dashboard of Moodle, is shown in the drawer, as on the Dashboard of Moodle, instead of in the first column.
- A menu item held down keeps its weight: it turned bold, and a long one widened its menu while it was held.
- Whoever is sent to **Moodle dashboard** because it is the one they use is sent to the plain Dashboard of Moodle, which looks again at the dashboard they should find each time it is loaded, so a new order of the dashboards is seen at once. Before, the address asked for **Moodle dashboard** itself, and kept it until they logged in again.
- The texts of Moodle the scripts of the plugin use, such as *Help with …*, have their values filled in.
- The chosen tile of each group of the **Design** panel takes the main colour, as meant: the tiles lacked the mark the styles look for. The title of the panel is in the middle of its icon.
- The review and the result of an import are in a wide dialog, as its first step is, instead of a narrow one where the dashboards of the file were squeezed.
- **Design** keeps its brush in the warning colour on Moodle 5.3, which no longer has the icon of Moodle it used and drew it as a grey picture: the plugin brings an icon of its own.
- The items of **Change dashboard** line up with the names of its groups: Moodle 5.3 pushed every item aside to make room for a check this menu does not draw.

### Changed

- Behat waits for the search, the changes of a list and the dialogs until the page shows them, and the components have tests in Jest.
- **Site dashboards** and **My dashboards** are searched, filtered and paged by the server, a page at a time, as **All dashboards** already was, so they stay quick however many dashboards there are. They show 12, 24, 48 or 96 rows a page; **All** is gone from **Rows per page**. A search finds every word, in any order, in the name or the description, and in **All dashboards** in the name of the owner too; it no longer looks in who can see a dashboard or in its layout. `local_multidash_get_dashboards` takes `search`, `filter`, `page` and `perpage` for every list and answers with `exportable` and `scope`, and the changes of a list answer with its first page, which the list draws without asking for it again when it shows that page.
- The number of blocks of each row is counted by the database, which reads only the blocks of the dashboards of the page.
- When the toolbar of a list does not fit in one row, its chips start at the start of the second row, under the search, with the button that clears them at the end; before, they were pushed to the end.
- The capabilities are named for what they allow: `local/multidash:manage` is now `local/multidash:managesite`, `local/multidash:createown` is now `local/multidash:manageown`, and `local/multidash:viewall` is now `local/multidash:viewothers`. Seeing the dashboards of others no longer deletes anything: deleting the personal dashboard of someone else takes `viewothers` and `managesite` together. `managesite` carries the risks of configuration, XSS, personal data and data loss, and `viewothers` is a capability to read.
- The steps of an import are the steps of the Didactika design system, drawn with Bootstrap classes: a filled badge with a check for each step done, the current one ringed, and a line between them; the plugin's own `lmd-steps` classes are gone.
- **Who can see it** is a choice between **Everyone** and **Only the people I choose**, instead of a box **Everyone** above a sentence that spoke of the fields under it; the fields of roles, cohorts and people, and of any other kind of audience, show only under **Only the people I choose**.
- **Remember my choice**, which was **Open it next time**, is a check at the foot of **Change dashboard**, with its help in a tooltip. It turns over where it is and saves in the background, through the new web service `local_multidash_set_remember`; the menu stays open and the page does not load again. When saving fails, the check turns back and says why. Without JavaScript it is still a link that saves and comes back.
- The buttons of a row are tonal, as the design system draws them: a soft tint of the colour of their role behind their icon (edit in the main colour, preview in the information colour, who can see it in green, delete in red, the neutral ones in grey), 4 px apart. The buttons of a dashboard in edit mode are their icon in its colour, with no tint behind it; the neutral ones are grey.
- In the lists every column is aligned to the start, **Blocks** too, and **Layout** is in the size of the rest of the row.
- What cannot act says so under the pointer, as the design system asks: a disabled button, field, check, menu item or arrow of the pager shows the not-allowed cursor and keeps its colours on hover. Bootstrap let the pointer pass through them, so the cursor never showed.
- The drawings of the tiles of **Design** sit on a darker grey, which their white page stands out from.
- The colours of **Design** are one group, with no search: the custom colour, the colours of Bootstrap and then the rest of the theme, all squares of one size, with a check on the one chosen. The name of each colour is in its tooltip.
- The lists filter with chips beside the search, each with how many dashboards it holds, instead of the tiles over the list. The search and the chips sit in a bar above the card of the table, which holds only the table and its pager, as the design system draws a working list with its toolbar outside the card. The texts under the tiles (`tile_hint_*`) are gone.
- Only colours and shadows change on hover, as the design system asks of a plugin: the icon boxes have no gradient, and the tiles and icon buttons no longer rise or grow. Those touches belong to the Didactika theme.
- The report of every dashboard is searched, filtered and paged by the server, a page of 12, 24, 48 or 96 rows at a time; `local_multidash_get_dashboards` takes `search`, `filter`, `page` and `perpage` for it, and every list answers with `total`, `page` and `counts`.
- The dashboard a person chose for their session is kept in a cache of the session (`cachedef_current`) instead of the session itself.
- The dashboard of Moodle reads the dashboards of the person once per visit, and no longer checks whether the site needs upgrading.
- The permissions changed on the blocks of a dashboard are copied in one read per block.
- The release package leaves out the sources of the styles and the script that compiles them.
- Out of edit mode, a column with no blocks is left out and the other columns of its section share its room, in the proportion they had, unless the section keeps its empty columns. In edit mode every column keeps its width.
- **All the colours of the theme** in the **Design** panel offers each colour once, and leaves out the colours of the first row and the ones too light to show on the page, such as white; the colour chosen is always offered. Every colour has a fine edge.
- **All the colours of the theme** offers only the colours of a palette: those of Bootstrap and the ones a theme adds to them, and on Moodle 5 the palette of Moodle, such as **Teal 400**. It leaves out the colours a theme keeps for a state or a part of the page, such as the border of a warning or a button under the pointer, those of other plugins and those of the kinds of activity, which made the list long on Moodle 5. A shade is named with its colour in the language of the person and its number.
- **All dashboards** no longer has the **Layout** column, so its actions fit a narrower screen; the layout is in **Site dashboards** and **My dashboards**. On a screen narrower than 992 px it shows the owner under the name instead of in a column of its own.
- The first step of an import has the title with its icon and the steps, as the other two, with what to do across the dialog under them, and keeps the steps when the server sends the form back with an error.
- In edit mode, **Design** is a brush and **Name and description** a pencil, and the way out is a button with its name, **Done** or **Next: who can see it**, instead of a check alone.
- While the **Design** panel is open on a screen of 992 px or more, the page makes room for it as it does for the drawers of Moodle, so the whole dashboard stays in sight next to it.
- A link to a dashboard that does not exist or is not one the person can see, such as an old bookmark, leads to the dashboard they have, with a warning, instead of an error page. Choosing such a dashboard in **Change dashboard** does the same.
- **Change dashboard** puts the dashboards of the site under **From the site** and the person's own under **Mine** when they have both, instead of a **Mine** chip on each; then what can be done with the dashboard on screen; then the places where dashboards are managed, under **Manage**, with **My dashboards** shown by a person instead of the icon of the dashboard; and **Remember my choice** at its foot, quieter than the rest.
- The **Design** panel has more room: as much above the line under its head as below it, more between its sections, and its choices a little farther from the name of their section than its hint is. Its switches stand at the end of their line, after what they do.
- The colours of the first row of the **Design** panel are named for their part in the theme, with the name Bootstrap gives them, such as **Information (info)**, since each theme gives them its own shade. **All the colours of the theme** names the colours every Bootstrap theme has, such as grey or teal, in the language of the person, and the others with a capital; the search finds them by that name too, with or without accents.
- **Design** is drawn in the warning colour of the theme, in edit mode and at the head of its panel.
- The own dashboards of a person who may no longer have dashboards of their own (`local/multidash:manageown`) are kept, but neither offered nor opened, until they may again.
- An action a row of a list cannot take is shown disabled in its place, instead of leaving a gap.
- **Only its owner** and **Nobody yet** are chips in **Who can see it**, like **Everyone**: **Nobody yet** in amber, with a warning sign, since nobody sees that dashboard. An icon in a chip takes the colour of its text.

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
