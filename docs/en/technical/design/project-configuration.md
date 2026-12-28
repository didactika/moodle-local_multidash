---
id: CFG
status: draft
origin: code
sourceOfTruth: code
---

# Project configuration

| Item | Value |
| --- | --- |
| Language | PHP 8.3 or later, TypeScript, SCSS |
| Framework | Moodle 5.3, React (`version.php:32`) |
| Persistence | Moodle database, tables in `db/install.xml` |
| Testing | PHPUnit, Behat, Jest |
| Build and run | Styles: `node tools/build-styles.mjs`; components: the build of Moodle |
| Continuous integration | `.github/workflows/ci.yml` |

## Settings of the site

| Setting | Default | What it does | Location |
| --- | --- | --- | --- |
| `replacedashboard` | On | Opens the dashboards in place of the standard Dashboard. | `settings.php:49` |
| `remembercurrent` | On | Keeps the dashboard chosen for the next time. | `settings.php:55` |
| `collapsiblesections` | Off | Lets each person fold the sections. | `settings.php:61` |

They are explained in [Settings](page:reference/settings).

## Environment variables

None: the plugin reads only the configuration of Moodle.
