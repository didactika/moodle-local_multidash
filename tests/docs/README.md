# Documentation captures

One recipe per capture. Each runs in English and in Spanish and writes to `docs/_assets/<language>/`.

## Site

A local Moodle 4.5 to 5.2 with the plugin installed from a checkout of the repository (the release ZIP carries English only), the English and Spanish language packs and the theme Boost. Recipes point at `http://localhost:8405`; pass `--base-url` for another one.

## Environment

- `DOCS_PASSWORD`: password of the example accounts. `seed.php` sets it when it creates them.

## Example data

All names are invented. Create the data, or bring it back to its initial state, from the Moodle root:

```bash
DOCS_PASSWORD='<password>' php local/multidash/tests/docs/seed.php
```

Run it as the web server user. From Moodle 5.1 the path is `public/local/multidash`. `--fold` also turns **Sections can be folded** on, and `--remove` deletes the accounts, roles, cohorts, courses and dashboards.

| Account | Name | Roles |
| --- | --- | --- |
| `mdadmin` | Marta Quiroga | Manager and `mdsiteadmin` (`moodle/site:config`) |
| `mdmanager` | Noelia Serrat | Manager |
| `mdteacher` | Lucas Ferrand | None in the system context |
| `mdstudent` | Iker Valdemoro | `mdauthor` (`local/multidash:manageown`) |

- Cohorts `Northfield programme 2026` and `Northfield alumni`.
- Courses `Sustainable Cities`, with the assignment `Neighborhood survey`, and `Field Research Methods`.
- Dashboards of the site `Study`, `Teaching`, `Scholarships` (disabled) and `Campus`, and the personal dashboard `My week` of `mdstudent`.
- `dashboards-example.json` in the private files of `mdmanager`, for the import captures. It is a copy of `dashboards-example.json.dist`: every `.json` file in this folder is read as a recipe.

The script also moves the Moodle dashboard to the end of the list.

## Recipes that change data

A recipe runs in every language in one go. For these, run the seed first and capture one language at a time with `--lang`:

| Recipe | Before each language |
| --- | --- |
| `own-copy`, `import-result`, `arrange`, `design-preview` | `seed.php` |
| `folded` | `seed.php --fold` |

Run `seed.php` again afterwards, without `--fold`, before capturing anything else.
