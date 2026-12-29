<div align="center">

<img src="pix/icon.svg" width="96" alt="Multiple dashboards icon">

# Multiple dashboards for Moodle

*Multiple dashboards per person, each with its own sections, design and blocks, given by role, cohort or user*

[![Release](https://img.shields.io/github/v/release/didactika/moodle-local_multidash?filter=v*-m405&style=flat-square)](https://github.com/didactika/moodle-local_multidash/releases)
[![Moodle](https://img.shields.io/badge/Moodle-4.5_to_5.2-f98012?style=flat-square&logo=moodle&logoColor=white)](https://moodle.org)
[![PHP](https://img.shields.io/badge/PHP-8.1+-777bb4?style=flat-square&logo=php&logoColor=white)](https://www.php.net)
[![License](https://img.shields.io/badge/License-GPL_v3-blue?style=flat-square)](LICENSE)

[Documentation](https://docs.didactika.org/en/plugins/local-multidash/) • [Overview](#overview) • [Installation](#installation) • [Usage](#usage) • [Capabilities](#capabilities) • [Configuration](#configuration) • [Development](#development) • [Troubleshooting](#troubleshooting)

</div>

Multiple dashboards (`local_multidash`) replaces the single Moodle dashboard with as many dashboards as a site needs. Administrators design dashboards and give them to everyone, to roles, to cohorts or to individual users; people who are allowed to can also make dashboards of their own. Whoever gets more than one changes between them, and the one they choose can be kept for the next time.

![The dashboard Study, with two sections of blocks and the Change dashboard button](https://raw.githubusercontent.com/didactika/moodle-local_multidash/MOODLE_405_STABLE/docs/_assets/en/view.png)

The full documentation, in English and Spanish, with annotated screenshots and the technical documentation, is at **[docs.didactika.org](https://docs.didactika.org/en/plugins/local-multidash/)**.

> [!NOTE]
> The dashboard of Moodle is never changed by the plugin. It stays one more choice in the list, and when the plugin is uninstalled every person finds it as it was.

## Overview

- **Dashboards of the site**: made by whoever manages them, enabled or disabled, put in order, and given to everyone, to people with a role anywhere in the site (site, category or course), to the members of a cohort, or to individual users. Other plugins can add more kinds of audience through the hook `\local_multidash\hook\audience_types`.
- **Dashboards of one's own**: a person with the capability to make them builds dashboards only they see, from the blocks of the standard dashboard or as a copy of the dashboard on screen, and keeps them in **My dashboards**.
- **Changing dashboard**: a person with several dashboards changes between them with **Change dashboard** on the dashboard. The choice holds for the session and, when the site and the person allow it, for the next ones; someone who cannot change always gets the first one.
- **Sections**: a dashboard is a stack of up to twelve sections, each one a row split into one to four columns, whose widths are changed by dragging the line between two columns or with the arrow keys. Sections are added, split, moved and removed on the dashboard itself, in edit mode. Each column is a block region, so blocks are added, moved and configured with the tools of Moodle; no block is lost when the layout changes. Out of edit mode an empty column gives its room to the others, unless its section keeps empty columns. Sections can be folded by each person when the site allows it.
- **Design**: whether the name and the description show, the width of the page (whole, narrower or a custom share), Moodle's block drawer, how blocks are framed, spacing and a colour, one of the theme or a custom one.
- **Moodle dashboard**: the dashboard of Moodle itself is one more row of the list. It is edited in Moodle, can be ordered, enabled and disabled, and is never deleted.
- **Import and export**: one dashboard or a whole list goes to a JSON file with its blocks, design and audience, and comes back in steps, reviewing what the site lacks.
- **All dashboards**: a report of every dashboard, personal ones included, to preview or delete them. Whoever deletes the personal dashboard of someone else can send the owner a notification.
- **Start page**: opening **Dashboard** takes each person to the dashboard they use, and the dashboards can be the start page of the site.
- **Clean-up**: deleting a role, a cohort or a person takes them out of every audience, and a deleted person loses the dashboards they made.

## Installation

**Requirements:** Moodle 4.5 to 5.2 and PHP 8.1 or newer. Moodle 5.3 has a line of its own (`main`, release `-m503`) with the same features.

**From a release:** download the release ZIP of your line, open **Site administration → Plugins → Install plugins**, upload the package and follow the prompts.

**From Git:**

```bash
cd /path/to/moodle
# Moodle 4.5 and 5.0
git clone --branch MOODLE_405_STABLE https://github.com/didactika/moodle-local_multidash.git local/multidash
# Moodle 5.1 and 5.2
git clone --branch MOODLE_405_STABLE https://github.com/didactika/moodle-local_multidash.git public/local/multidash
php admin/cli/upgrade.php --non-interactive
```

### Branches and releases

| Branch | Moodle | Interface | Release |
|--------|--------|-----------|---------|
| `main` | 5.3 | React and TypeScript (ESM) | `X.Y.Z-m503` |
| `MOODLE_405_STABLE` | 4.5 to 5.2 | AMD modules and Mustache templates | `X.Y.Z-m405` |

## Usage

1. Open **Site administration → Appearance → Multiple dashboards → Site dashboards** and select **New dashboard**.
2. Give it a name and a description and select **Create and add blocks**: the new dashboard opens in edit mode with a welcome block and the blocks of the default Dashboard.
3. In edit mode the bar next to the title opens **Design**, **Name and description** and **Who can see it**, and leaves edit mode. Each section has a handle to move it, a **Columns** menu to split it and a button to remove it; **Add a section** adds another one. Add blocks to each column with **Add a block**.
4. Back in the list, put the dashboards in order (someone who gets several starts with the first; **Moodle dashboard** is first after installing), enable or disable them, duplicate, export or delete them.
5. Each person opens **Dashboard** as always. With more than one dashboard, **Change dashboard** changes between them; with the capability to make their own, **Make my own copy** copies the one on screen and **My dashboards** lists them.

See the [guides](https://docs.didactika.org/en/plugins/local-multidash/) for every screen, step by step.

## Capabilities

| Capability | Default | What it allows |
|------------|---------|----------------|
| `local/multidash:view` | Authenticated user | Use the dashboards one is given |
| `local/multidash:switch` | Authenticated user | Change between the dashboards one can see |
| `local/multidash:manageown` | Manager | Create, change and delete dashboards of one's own |
| `local/multidash:managesite` | Manager | Create, change, order and delete the dashboards of the site; with `viewothers`, also delete the personal dashboards of others |
| `local/multidash:assign` | Manager | Choose who sees each dashboard of the site |
| `local/multidash:import` | Manager | Import dashboards from a file into the lists one manages |
| `local/multidash:viewothers` | Manager | See and preview the personal dashboards of others, in All dashboards; it changes nothing by itself |

Every capability is checked in the system context.

> [!TIP]
> Give `local/multidash:manageown` to a role to let its people make their own dashboards.

## Configuration

**Site administration → Appearance → Multiple dashboards → Settings**

| Setting | Default | Effect |
|---------|---------|--------|
| `local_multidash/replacedashboard` | On | Opening **Dashboard** takes each person to the dashboard they use. Off, the dashboards are reached from their own pages or the start page only. |
| `local_multidash/remembercurrent` | On | The dashboard a person changes to is the one they find next time; each person can turn it off with **Remember my choice**. Off, a choice lasts until the person logs out. |
| `local_multidash/collapsiblesections` | Off | Each section gets a line that folds it, and each person's dashboards stay as they left them. |

**Site administration → Appearance → Navigation → Start page for users** also offers **Dashboards (the one each person is using)**.

### Privacy and backup

- **Privacy:** the plugin stores the dashboards each person made, the dashboards a person was given by name, who last changed each dashboard, and each person's choices: the dashboard they use, whether it is remembered and the sections they folded. The Privacy API exports and deletes this data. Creating, changing and deleting a dashboard is also written to the log of the site, with who did it. A person whose personal dashboard someone else deletes can be sent a notification. An export file holds the username and full name of the people given a dashboard by name, and the person downloading it is asked to confirm first.
- **Backup:** dashboards belong to the site or to a person, not to a course, so they are not part of course backups. Use **Export** and **Import** to copy them to another site.

## Development

- PHP follows the [Moodle coding style](https://moodledev.io/general/development/policies/codingstyle); the lists and edit mode are Mustache templates in `templates` driven by the AMD modules of `amd/src`, built with the tooling of Moodle 4.5 into `amd/build`, which is committed.
- The styles are nested SCSS in `scss/` and `styles.scss`, compiled to `styles.css` with `node tools/build-styles.mjs <path to a Moodle 4.5 checkout>`; `--check` fails when `styles.css` is out of date. They restyle the classes of Bootstrap and Moodle with the variables of the theme only, scoped to the screens of the plugin.
- Each dashboard is a block page of type `my-index` with the subpage `mdash-<id>`, in the system context for the dashboards of the site and in the user context for the ones of a person, with one region for each column of each section, named `md-<section>-<column>` (for example `md-main-a`). A block whose region the page does not have is shown in the block drawer when the drawer is on, and in the first column otherwise.
- The documentation lives in `docs/` (English and Spanish user guides, annotated screenshots in `docs/_assets`, and the technical documentation in `docs/<lang>/technical`, configured in `rup.config.json`); it is published on [docs.didactika.org](https://docs.didactika.org/en/plugins/local-multidash/) and left out of the release ZIP.
- Tests: `vendor/bin/phpunit --testsuite local_multidash_testsuite` and `vendor/bin/behat --tags=@local_multidash`.

## Troubleshooting

| Problem | Check |
|---|---|
| People still see the standard Dashboard | **Moodle dashboard** is above their dashboard in **Site dashboards**, their dashboard is disabled or not given to them, or **Open these dashboards in place of the standard one** is off. |
| Someone does not see a dashboard they should | The dashboard is disabled, or none of the roles, cohorts or users of **Who can see it** matches them. A role counts in any context, but only while it is assigned. |
| **Change dashboard** is missing | The person can see only one dashboard, or lacks `local/multidash:switch`. |
| The chosen dashboard is not kept | **Remember the dashboard chosen** is off, or the person turned off **Remember my choice**. |
| A block disappeared after changing the columns | It moved: the blocks of a column that is gone go to the last column left in the section, and those of a removed section to the section above, or to the section below when it was the first one. |
| An import is refused | The file is not a file of dashboards, is larger than 4 MB, holds more than 50 dashboards, or was exported by a newer version of the plugin. |

More in the [troubleshooting guide](https://docs.didactika.org/en/plugins/local-multidash/guides/troubleshooting/).

## Getting help

Open an [issue](https://github.com/didactika/moodle-local_multidash/issues) with your Moodle and PHP versions, what you did and what you expected, and a screenshot of the dashboard when it helps.
