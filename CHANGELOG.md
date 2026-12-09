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
