@local @local_multidash
Feature: Several dashboards for each person
  In order to see what matters to each of them
  As an administrator
  I prepare dashboards, choose who can see them, and people change between the ones they can see

  Background:
    Given the following "users" exist:
      | username | firstname | lastname |
      | student1 | Ana       | Student  |
      | student2 | Bruno     | Scholar  |
    And the following "courses" exist:
      | fullname  | shortname |
      | Algebra I | ALG1      |
    And the following "course enrolments" exist:
      | user     | course | role    |
      | student1 | ALG1   | student |
      | student2 | ALG1   | student |
    And the following "cohorts" exist:
      | name                | idnumber |
      | Scholarship holders | scholars |
    And the following "cohort members" exist:
      | user     | cohort   |
      | student2 | scholars |
    And the following "local_multidash > dashboards" exist:
      | name         | description                 | roles   | cohorts  | blocks |
      | Study        | Your courses and what is due. | student |          | html   |
      | Scholarships | Dates and steps of your grant. |         | scholars | html   |
    And the dashboard of Moodle is disabled

  Scenario: A person goes to the first dashboard they get and keeps the one they choose
    Given I log in as "student2"
    When I am on homepage
    And I follow "Dashboard"
    Then I should see "Study" in the "page-header" "region"
    And I should see "Your courses and what is due."
    When I click on "Scholarships" "link" in the "[data-region='local_multidash-switcher']" "css_element"
    Then I should see "Scholarships" in the "page-header" "region"
    And I follow "Dashboard"
    And I should see "Scholarships" in the "page-header" "region"

  Scenario: A person who gets one dashboard has nothing to change to
    Given I log in as "student1"
    When I follow "Dashboard"
    Then I should see "Study" in the "page-header" "region"
    And "Change dashboard" "button" should not exist

  Scenario: A person who gets no dashboard keeps the standard one
    Given the following "users" exist:
      | username | firstname | lastname |
      | guest1   | Carla     | Visitor  |
    And I log in as "guest1"
    When I follow "Dashboard"
    Then I should not see "Study"
    And I should not see "Scholarships"

  @javascript
  Scenario: The administrator orders, disables and deletes dashboards from the list
    Given I change viewport size to "1366x1200"
    And I log in as "admin"
    When I navigate to "Appearance > Multiple dashboards > Site dashboards" in site administration
    Then I should see "Study" in the "[data-region='dashboards']" "css_element"
    And I should see "Scholarship holders" in the "[data-region='dashboards']" "css_element"
    When I put the focus on the "Drag to change the order: Study" "button"
    And I press the down key
    Then "Scholarships" "link" should appear before "Study" "link"
    And I wait until "[data-region='tablewrap'][aria-busy='false']" "css_element" exists
    When I click on "More actions: Study" "button"
    And I click on "Disable" "button" in the "Study" "table_row"
    Then I should see "Disabled" in the "Study" "table_row"
    When I click on "More actions: Scholarships" "button"
    And I click on "Delete" "button" in the "Scholarships" "table_row"
    And I click on "Delete" "button" in the "Delete dashboard?" "dialogue"
    Then I should not see "Scholarships" in the "[data-region='dashboards']" "css_element"

  @javascript
  Scenario: A person makes their own copy of a dashboard with a text block and opens it
    Given the following "role capability" exists:
      | role                      | user  |
      | local/multidash:manageown | allow |
    And I log in as "student1"
    And I follow "Dashboard"
    When I click on "[data-region='local_multidash-switcher'] button" "css_element"
    And I click on "Make my own copy" "link"
    Then I should see "This is your own copy"
    And I should see "Study (copy)" in the "page-header" "region"

  @javascript
  Scenario: The administrator creates a dashboard, edits it and lets everyone see it
    Given I log in as "admin"
    And I navigate to "Appearance > Multiple dashboards > Site dashboards" in site administration
    When I click on "New dashboard" "link"
    And I set the field "Name" to "Campus"
    And I press "Create and add blocks"
    Then I should see "Campus" in the "page-header" "region"
    And "Design" "button" should exist in the "page-header" "region"
    And I should see "Nobody can see this dashboard yet"
    When I click on "Next: who can see it" "button"
    And I click on "Everyone" "radio" in the "Who can see it" "dialogue"
    And I click on "Save changes" "button" in the "Who can see it" "dialogue"
    Then I should not see "Nobody can see this dashboard yet"
    And I navigate to "Appearance > Multiple dashboards > Site dashboards" in site administration
    And I should see "Everyone" in the "Campus" "table_row"

  @javascript
  Scenario: The name and the description are changed in a dialog on the dashboard
    Given I log in as "admin"
    And I navigate to "Appearance > Multiple dashboards > Site dashboards" in site administration
    And I wait until "a[aria-label='Edit: Study']" "css_element" exists
    And I click on "a[aria-label='Edit: Study']" "css_element"
    When I click on "Name and description" "button" in the "page-header" "region"
    And I set the field "Name" to "Study plan"
    And I click on "Save changes" "button" in the "Name and description" "dialogue"
    Then I should see "Study plan" in the "page-header" "region"

  @javascript
  Scenario: The sections are split and added on the dashboard without leaving it
    Given I log in as "admin"
    And I navigate to "Appearance > Multiple dashboards > Site dashboards" in site administration
    And I wait until "a[aria-label='Edit: Study']" "css_element" exists
    And I click on "a[aria-label='Edit: Study']" "css_element"
    When I click on "Columns of Section 1" "button"
    And I click on "Three equal columns" "button" in the ".dropdown-menu.show" "css_element"
    And I click on "Add a section" "button"
    And I click on "Two equal columns" "button" in the ".dropdown-menu.show" "css_element"
    Then "[data-name='md-main-c']" "css_element" should be visible
    And I should see "Section 2"
    And I reload the page
    And "[data-name='md-main-c']" "css_element" should be visible
    And I should see "Section 2"

  @javascript
  Scenario: Deleting the personal dashboard of someone else offers to tell its owner
    Given I change viewport size to "1366x1200"
    And the following "local_multidash > dashboards" exist:
      | name    | owner    |
      | My week | student1 |
    And I log in as "admin"
    When I navigate to "Appearance > Multiple dashboards > All dashboards" in site administration
    And I click on "Delete: My week" "button"
    Then I should see "a personal dashboard of Ana Student" in the "Delete dashboard?" "dialogue"
    And the field "Notify Ana Student" matches value "1"
    When I click on "Delete" "button" in the "Delete dashboard?" "dialogue"
    Then I should not see "My week" in the "[data-region='dashboards']" "css_element"

  @javascript
  Scenario: Exporting a dashboard given to someone by name asks first
    Given I change viewport size to "1366x1200"
    And the following "local_multidash > dashboards" exist:
      | name     | users    |
      | Tutoring | student1 |
    And I log in as "admin"
    When I navigate to "Appearance > Multiple dashboards > Site dashboards" in site administration
    And I click on "Export all" "link"
    Then I should see "username and full name" in the "Download personal data?" "dialogue"
    And I click on "Cancel" "button" in the "Download personal data?" "dialogue"

  @javascript @_file_upload
  Scenario: The administrator imports dashboards from a file in steps
    Given I log in as "admin"
    And I navigate to "Appearance > Multiple dashboards > Site dashboards" in site administration
    When I click on "Import" "button"
    And I upload "local/multidash/tests/fixtures/example-dashboards.json" file to "File" filemanager
    And I click on "Read the file" "button" in the "Import dashboards" "dialogue"
    Then I should see "Example campus" in the "Import dashboards" "dialogue"
    And I should see "The block example_missing is not installed on this site and is left out." in the "Import dashboards" "dialogue"
    And I should see "Not found on this site" in the "Import dashboards" "dialogue"
    When I set the field "Cohort: Example alumni" to "Replace with Scholarship holders"
    And I click on "Import 1" "button" in the "Import dashboards" "dialogue"
    Then I should see "Dashboards created: 1" in the "Import dashboards" "dialogue"
    And I click on "Close" "button" in the "Import dashboards" "dialogue"
    And I should see "Scholarship holders" in the "Example campus" "table_row"
    And I should see "Disabled" in the "Example campus" "table_row"
