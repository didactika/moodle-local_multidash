---
title: Troubleshooting
summary: What to check when something does not work as expected.
order: 100
---

| Problem | Possible cause |
|---|---|
| People still see the standard Dashboard | **Moodle dashboard** is above the dashboard prepared for them in **Site dashboards**, the dashboard is disabled, they are not in its audience, or **Open these dashboards in place of the standard one** is off |
| Someone does not see a dashboard they should | The dashboard is disabled, or none of the roles, cohorts or people of **Who can see it** matches them. A role counts in any context, but only while it is assigned |
| **Change dashboard** is missing | The person can see only one dashboard, or lacks `local/multidash:switch` |
| **Make my own copy** is missing | The person lacks `local/multidash:manageown`, or is on **Moodle dashboard**, which cannot be copied |
| The chosen dashboard is not kept | **Remember the dashboard chosen** is off, or the person turned off **Remember my choice** |
| Sections cannot be folded | **Sections can be folded** is off |
| The handles of the list are disabled | A search or a filter is applied, or the list has a single dashboard |
| **Add a section** is disabled | The dashboard already has 12 sections |
| A block disappeared after changing the columns | It moved: the blocks of a column that is gone go to the last column left of the section, and those of a removed section to the section above, or to the section below when it was the first one |
| The block drawer is empty or missing | **Block drawer** is off in **Design**; its blocks are shown in the first column |
| An import is refused | The file is not a file of dashboards, is larger than 4 MB, holds more than 50 dashboards, or was exported by a newer version of the plugin |
| Imported dashboards are seen by nobody | They were imported disabled, or without audience. Enable them and choose who can see them |
| A block lost its images after an import | Files do not travel in the file of dashboards; add them again |
| The start page does not offer the dashboards | Choose **Dashboards (the one each person is using)** in **Site administration > Appearance > Navigation > Start page for users** |
