---
id: RSK
status: draft
origin: code
sourceOfTruth: code
---

# Risks

Exposure: high, medium or low. Architecture: yes when the risk can change the structure of the plugin.

| ID | Risk | Exposure | Architecture | Mitigation | Use cases |
| --- | --- | --- | --- | --- | --- |
| R-001 | Moodle changes how the Dashboard page or its blocks work, on which every dashboard is built. | high | yes | Everything about blocks is in one class (`classes/dashboard/block_pages.php:29`); the automatic checks run on the first and last Moodle of the branch. | openDashboard, arrangeSections, createDashboard |
| R-002 | The lines for Moodle 4.5 to 5.2 and for Moodle 5.3 have different interfaces and stop behaving the same. | medium | yes | They share the services, the texts and the eleven scenarios tested in the browser. | orderDashboards, arrangeSections, designDashboard |
| R-003 | An import file from outside holds something harmful or too large. | medium | no | Limits of RN-010, a capability of its own, blocks only if the person may add them, and a review before creating anything. | importDashboards |
| R-004 | An exported file carries personal data out of the site. | medium | no | Only whoever may change the dashboard exports it, and is asked before downloading data of people. | exportDashboards |
| R-005 | The plugin that added a kind of audience is removed. | low | no | Its rules match nobody and the other rules still count (RN-003). | chooseAudience, addAudienceTypes |
