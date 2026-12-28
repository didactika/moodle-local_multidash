---
title: Troubleshooting
summary: What to check when something does not work as expected.
order: 100
---

| Symptom | Cause | Solution |
|---|---|---|
| People still see the standard Dashboard | **Moodle dashboard** is above the prepared dashboard, that dashboard is disabled, they are not in its audience, or **Open these dashboards in place of the standard one** is off | [Order the list](page:guides/managers/manage-the-list), enable the dashboard, [choose its audience](page:guides/managers/choose-who-sees-it) or check the [settings](page:reference/settings) |
| Someone does not see a dashboard they should | It is disabled, or none of the roles, cohorts or people of **Who can see it** matches them | Enable it, or change its audience. A role counts in any context, but only while it is assigned |
| **Change dashboard** is missing | The person can see only one dashboard and may not make their own, or lacks `local/multidash:switch` | Check [Permissions](page:reference/permissions) |
| **Make my own copy** is missing | The person lacks `local/multidash:manageown`, or is on **Moodle dashboard**, which cannot be copied | [Let people make dashboards](page:guides/administrators/let-people-make-dashboards) |
| The chosen dashboard is not kept | **Remember the dashboard chosen** is off, or the person cleared **Remember my choice** | Turn the setting or the check on |
| Sections cannot be folded | **Sections can be folded** is off | Turn it on in the [settings](page:reference/settings) |
| The handles of the list are disabled | A search or a filter is applied, or the list has a single dashboard | Clear the search and the filter |
| **Add a section** is disabled | The dashboard already has 12 sections | Remove a section first |
| A block moved after changing the columns | The blocks of a column that is gone go to the last column left, and those of a removed section to the section above, or below when it was the first | Drag the block where you want it |
| The block drawer is empty or missing | **Block drawer** is off in **Design**, so its blocks are in the first column | Turn it on in [Design](page:guides/managers/design) |
| An import is refused | The file is not a file of dashboards, is larger than 4 MB, holds more than 50 dashboards, or comes from a newer version of the plugin | Export again, split the file, or update the plugin |
| Imported dashboards are seen by nobody | They were imported disabled or without audience | Enable them and choose who sees them |
| A block lost its images after an import | Files do not travel in the file of dashboards | Add them again |
| The start page does not offer the dashboards | The option is not chosen | See [Open the dashboards after login](page:guides/administrators/open-dashboards-at-login) |
