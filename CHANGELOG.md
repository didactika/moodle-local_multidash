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

## [1.2.0-m503] - 2026-12-29

### Added

- When someone deletes the personal dashboard of another person, a switch in the window, on to start with, sends the owner a notification that names the dashboard and who deleted it. People choose how they get it in their notification preferences.
- Before downloading a file of dashboards that holds usernames and full names, a window says so and asks to continue.
- The `local_multidash_delete_dashboard` web service takes an optional `notify` parameter, and its answer says whether the notice could not be sent.

## [1.1.0-m503] - 2026-12-28

### Added

- Events in the log of the site when a dashboard is created, changed or deleted, with who did it: the dashboards of the site and the ones people make for themselves.

### Fixed

- **All dashboards** lists the personal dashboards newest first, as described, whatever place each one has in the list of its owner.
- A description keeps the format it was written in, also when it is copied or imported; it was always stored as HTML.
- In an import, a value of a wrong type in a file takes the default.
- An import no longer shows the name of an unknown kind of audience with its special characters escaped twice.
- The review of an import shows each role, cohort or person found on the site with the name it has there.
- The web service that lists one's own dashboards asks for `local/multidash:view`, as **My dashboards** does.
- When a folded section cannot be saved, the person is told.

## [1.0.0-m503] - 2026-12-17

First public release.

### Added

- Dashboards of the site for everyone, for roles, for cohorts or for people by name, enabled or disabled and put in order: whoever gets several starts in the first one.
- Dashboards of one's own, from the blocks of the standard Dashboard or as a copy of the one on screen, for whoever has the capability.
- **Change dashboard**, a menu on the dashboard to move between the ones a person can see. The choice is kept for the session and, with **Remember my choice**, for the next ones.
- Sections of one to four columns, added, split, resized, dragged and removed on the dashboard itself, with the blocks of Moodle in each column. **Keep empty columns** keeps the room of a column with no blocks.
- **Design**: the name and the description, the width of the page, the block drawer, the frame of the blocks, the space between them and the accent colour, from the colours of the theme or a custom one.
- Sections that each person can fold, when the site allows it.
- Lists of the dashboards of the site and of one's own, with search, filters and pages, so they stay quick with many dashboards.
- **All dashboards**, a report to preview or delete any dashboard, the ones of each person included, with its own capability.
- Export of one dashboard or of a whole list to a file, and import in steps that show what each dashboard holds, what this site lacks and who will see it.
- The Dashboard of Moodle as one more dashboard of the list, left as it is when the plugin is uninstalled. The dashboards can open in its place and be the start page of the site.
- Clean-up when a role, a cohort or a person is deleted, and the privacy API.
- A hook, `\local_multidash\hook\audience_types`, for other plugins to add kinds of audience.
- English, Spanish, Portuguese, Italian and French.
- Documentation in English and Spanish on docs.didactika.org.
