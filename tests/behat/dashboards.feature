@local @local_multidash
Feature: Several dashboards for each person
  In order to see what matters to each of them
  As an administrator
  I give dashboards to roles, cohorts and people, and they change between the ones they get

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

  Scenario: A person goes to the first dashboard they get and keeps the one they choose
    Given I log in as "student2"
    When I am on homepage
    And I follow "Dashboard"
    Then I should see "Study" in the "page-header" "region"
    And I should see "Your courses and what is due."
    When I click on "Dashboards" "button"
    And I click on "Scholarships" "link" in the "[data-region='local_multidash-dashboard']" "css_element"
    Then I should see "Scholarships" in the "page-header" "region"
    And I follow "Dashboard"
    And I should see "Scholarships" in the "page-header" "region"

  Scenario: A person who gets one dashboard has nothing to change to
    Given I log in as "student1"
    When I follow "Dashboard"
    Then I should see "Study" in the "page-header" "region"
    And "Dashboards" "button" should not exist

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
    Given I log in as "admin"
    When I navigate to "Appearance > Multiple dashboards > Site dashboards" in site administration
    Then I should see "Study" in the "[data-region='dashboards']" "css_element"
    And I should see "Scholarship holders" in the "[data-region='dashboards']" "css_element"
    When I click on "Move down: Study" "button"
    Then "Scholarships" "link" should appear before "Study" "link"
    When I click on "More actions: Study" "button"
    And I click on "Disable" "button" in the "[data-region='dashboards']" "css_element"
    Then I should see "Disabled" in the "[data-id] + [data-id]" "css_element"
    When I click on "More actions: Scholarships" "button"
    And I click on "Delete" "button" in the "[data-region='dashboards']" "css_element"
    And I click on "Delete" "button" in the "[role='dialog']" "css_element"
    Then I should not see "Scholarships" in the "[data-region='dashboards']" "css_element"

  @javascript
  Scenario: The administrator creates a dashboard and gives it to everyone
    Given I log in as "admin"
    And I navigate to "Appearance > Multiple dashboards > Site dashboards" in site administration
    When I click on "New dashboard" "link"
    And I set the field "Name" to "Campus"
    And I click on "Three equal columns" "text"
    And I set the field "Give it to everyone" to "1"
    And I press "Create dashboard"
    Then I should see "Campus" in the "page-header" "region"
    And I should see "Third column"
