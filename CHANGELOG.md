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

## [1.0.0-m405] - 2026-12-08

### Added

- Dashboards of the site, made by whoever manages them and given to everyone, to roles held anywhere in the site, to cohorts or to people by name; enabled or disabled and put in order, the first one being where someone who gets several starts.
- Dashboards of one's own for people with the capability to make them, from scratch, from the standard dashboard or as a copy of a dashboard they were given.
- A menu in the header of the dashboard to change between the dashboards a person can use, with the choice kept as a user preference.
- Ten arrangements of rows and columns, each column a block region where blocks are added, moved and configured with the tools of Moodle.
- The look of each dashboard: header, frame of the blocks, spacing, accent colour and width, every colour taken from the theme.
- Opening the Dashboard of Moodle takes each person to the dashboard they use (a setting), and the dashboards can be the start page of the site.
- Lists of the dashboards of the site and of one's own, with search, status filter, pager and the actions of each row, following the Didactika design system.
- Clean-up when a role, a cohort or a person is deleted, and the privacy API.
- Language packs in English, Spanish, Portuguese, Italian and French.
