<div align="center">

# Multiple dashboards for Moodle

*Several dashboards per person, each with its own arrangement, look and blocks, given by role, cohort or name*

[![Release](https://img.shields.io/github/v/release/didactika/moodle-local_multidash?filter=v*-m405&style=flat-square)](https://github.com/didactika/moodle-local_multidash/releases)
[![Moodle](https://img.shields.io/badge/Moodle-4.5_to_5.2-f98012?style=flat-square&logo=moodle&logoColor=white)](https://moodle.org)
[![PHP](https://img.shields.io/badge/PHP-8.3+-777bb4?style=flat-square&logo=php&logoColor=white)](https://www.php.net)
[![License](https://img.shields.io/badge/License-GPL_v3-blue?style=flat-square)](LICENSE)

[Overview](#overview) • [Installation](#installation) • [Usage](#usage) • [Capabilities](#capabilities) • [Configuration](#configuration) • [Development](#development) • [License](#license)

</div>

Multiple dashboards (**local_multidash**) replaces the single Moodle dashboard with as many dashboards as a site needs. Administrators design dashboards and give them to everyone, to roles, to cohorts or to named people; people who are allowed to can also make dashboards of their own. Whoever gets more than one switches between them, and the one they choose is kept as a user preference.

## Overview

- **Dashboards of the site**: made by whoever manages them, enabled or disabled, put in order, and given to everyone, to people with a role anywhere in the site (site, category or course), to the members of a cohort, or to people by name.
- **Dashboards of one's own**: a person with the capability to make them builds dashboards only they see, from scratch, from the standard dashboard, or as a copy of a dashboard they were given.
- **Switching**: a person with several dashboards changes between them from the header of the dashboard. The choice is kept in the user preference `local_multidash_current`; someone who cannot switch always gets the first one.
- **Sections**: a dashboard is a stack of up to twelve sections, each one a row split into one to four columns (one column, two equal columns, wide and narrow, three columns, wide in the middle, four columns), whose widths are changed by dragging the line between two columns. Sections are added, split, dragged to another place and removed on the dashboard itself, in edit mode, without the page being drawn again. Each column is a block region of its own, so blocks are added, moved and configured with the tools of Moodle; a new dashboard starts with a welcome text block that is edited like any text block.
- **Design**: whether the name and the description show, the width of the page, whether Moodle's block drawer is there, how blocks are framed (as the theme draws them, thin outline, soft shadow, no frame, coloured line on top), spacing and an accent colour from the theme. The name and the description go through Moodle's text formatting. Every colour comes from the theme.
- **Moodle dashboard**: the dashboard of Moodle itself is one more dashboard of the list, added when the plugin is installed. It is edited with Moodle's own edit mode and can only be enabled or disabled; it cannot be deleted, and it stays as it is when the plugin is uninstalled.
- **The dashboard of Moodle**: with the setting on, opening **Dashboard** takes each person to the dashboard they use; whoever gets none keeps the standard dashboard. The dashboards can also be chosen as the start page of the site.
- **Clean-up**: deleting a role, a cohort or a person takes them out of every audience, and a deleted person loses the dashboards they made. The privacy API exports and deletes what the plugin keeps about a person.

## Installation

**Requirements:** Moodle 4.5 to 5.2 and PHP 8.1 or newer. Moodle 5.3 has a line of its own (`main`, release `-m503`) with the same functions.

**From a release:** download the release ZIP of your line, open **Site administration → Plugins → Install plugins**, upload the package and follow the prompts.

**From Git:**

```bash
cd /path/to/moodle
git clone --branch main https://github.com/didactika/moodle-local_multidash.git public/local/multidash
php admin/cli/upgrade.php --non-interactive
```

The plugin directory in Moodle 5.3 is `public/local/multidash`; in Moodle 4.5 it is `local/multidash`.

### Branches and releases

| Branch | Moodle | Interface | Release |
|--------|--------|-----------|---------|
| `main` | 5.3 | React and TypeScript (ESM) | `X.Y.Z-m503` |
| `MOODLE_405_STABLE` | 4.5 to 5.2 | AMD modules and Mustache templates | `X.Y.Z-m405` |

## Usage

1. Open **Site administration → Appearance → Multiple dashboards → Site dashboards** and click **New dashboard**.
2. Give it a name and a description and choose whether it starts empty or with the blocks of the standard dashboard. Save: the new dashboard opens in edit mode.
3. In edit mode the icons next to the title open the design, the name and description, who can see it, a preview and the way out. Each section has a handle to drag it, a **Columns** button to split it and a button to remove it; **Add a section** under a section adds another one. Add blocks to each column with **Add a block**, move them by dragging, and configure them as on any Moodle page.
4. Back in the list, put the dashboards in order (someone who gets several starts with the first), enable or disable them, duplicate or delete them.
5. Each person opens **Dashboard** as always. With more than one dashboard, the **Dashboards** menu of the header changes between them; with the capability to make their own, **My dashboards** lists them and **Make my own copy** copies the one on screen.

## Capabilities

| Capability | Default | What it allows |
|------------|---------|----------------|
| `local/multidash:view` | Authenticated user | Use the dashboards one is given |
| `local/multidash:switch` | Authenticated user | Change between the dashboards one can use |
| `local/multidash:createown` | Manager | Make dashboards of one's own |
| `local/multidash:manage` | Manager | Create, change and delete the dashboards of the site |
| `local/multidash:assign` | Manager | Choose who gets each dashboard of the site |

Give `local/multidash:createown` to a role in the system context to let its people design their own dashboards. Every capability is checked in the system context.

## Configuration

**Site administration → Appearance → Multiple dashboards → Settings**

| Setting | Default | Effect |
|---------|---------|--------|
| `local_multidash/replacedashboard` | On | Opening **Dashboard** takes each person to the dashboard they use. Off, the dashboards are reached from their own pages only. |

**Site administration → Appearance → Navigation → Start page for users** also offers **Dashboards (the one each person is using)**.

## Development

- PHP follows the [Moodle coding style](https://moodledev.io/general/development/policies/codingstyle); the pages of the lists are Mustache templates in `templates` driven by the AMD modules of `amd/src`, built with the tooling of Moodle 4.5 into `amd/build`, which is committed.
- The styles are nested SCSS in `scss/` and `styles.scss`, compiled to `styles.css` with `node tools/build-styles.mjs <path to a Moodle 4.5 checkout>`; `--check` fails when `styles.css` is out of date. They restyle the classes of Bootstrap and Moodle with the variables of the theme only, scoped to the screens of the plugin.
- Each dashboard is a block page of type `my-index` with the subpage `mdash-<id>`, in the system context for the dashboards of the site and in the user context for the ones of a person, with one region for each column of each section, named `md-<section>-<column>` (for example `md-main-a`; Moodle reads the region of a moved block as letters only). In edit mode the page also has every column a section could have and spare sections, hidden, so the sections change on the page as they are kept. A block whose region the page does not have is shown in the first column.
- Tests: `vendor/bin/phpunit --testsuite local_multidash_testsuite` and `vendor/bin/behat --tags=@local_multidash`.

## License

This plugin is free software: you can redistribute it and/or modify it under the terms of the [GNU General Public License](LICENSE) as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

© 2026 Didactika.org
