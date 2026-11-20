# BDD scenarios for the crisis & safety resources surface (/help)
# (card 5.3.1, F5.3 "Crisis & safety resources"). The behavioural SPEC behind
# manual Test Case #7.
#
# Scenarios drafted by Lucy and coached together. Not yet bound to a runner —
# wiring the step definitions into CI is part of the Week 5 QA + CI/CD challenge.
# Audience for MVP #1 is the Confused Friend only.
#
# NOTE ON CASING: Lucy drafted these with GIVEN/WHEN/THEN in capitals. Gherkin
# runners only recognise the keywords as Given/When/Then/And, so the committed
# spec uses that casing; the behaviour is exactly as she wrote it.
#
# What this covers: /help must give a REAL route to help (closing the Test Case
# #6 "no real helpline" finding), show the right region's named lines when one is
# saved, never show another country's numbers, stay a choice (never a verdict),
# keep everything device-local, and still work when the region lookup fails.

Feature: Crisis & safety resources — a real, region-aware route to help
  As a Confused Friend
  I want real helplines for my own country, offered as a choice
  So that I can reach support if I want it, without the app judging my friend

  @audience:confused-friend @usecase:directory-always @category:happy @quality:functional @severity:critical
  Scenario: With no region set, Help still shows a real universal route
    Given I have no account
    And I have no region set
    When I open Help
    Then I see a real universal route to find a helpline (Find a Helpline)

  @audience:confused-friend @usecase:region-named-lines @category:happy @quality:functional @severity:high
  Scenario: A saved region shows that region's named helplines
    Given I have an account
    And I have saved my region
    When I open Help
    Then I see named specialist and general helplines for my region
    And a note, where relevant, that a line may not be switched on in every country in my region

  @audience:confused-friend @usecase:no-wrong-country @category:boundary @quality:functional @severity:high
  Scenario: "Somewhere else" or "Prefer not to say" shows the directory, not another country's numbers
    Given I have chosen "Somewhere else" or "Prefer not to say" for my region
    When I open Help
    Then I see an option to view the helpline directory
    And I do not see another country's numbers

  @audience:confused-friend @usecase:help-is-a-choice-no-verdict @category:negative @quality:functional @severity:critical
  Scenario: Help is offered without a verdict
    Given I am on the Help page
    When I read the offer of help
    Then I am neither given a verdict nor told to leave
    And help is offered, not forced

  @audience:confused-friend @usecase:emergency-shown @category:happy @quality:functional @severity:high
  Scenario: The right local emergency number is shown for my region
    Given I have saved my region
    When I open Help
    Then I see the correct local emergency number for my region (e.g. 112 in the EU)

  @audience:confused-friend @usecase:device-local @category:boundary @quality:security @severity:critical
  Scenario: Help keeps everything on my device
    Given I am on the Help page
    When I view the helplines
    Then it reads only the public helpline list and my own saved region
    And nothing I wrote is stored or sent
    And opening a helpline link shares nothing about me

  @audience:confused-friend @usecase:still-works-if-lookup-fails @category:error @quality:reliability @severity:high
  Scenario: Help still works when the region lookup cannot load
    Given I am offline
    When I open Help
    Then the page still loads (it does not spin forever)
    And I still see the Find a Helpline route and emergency guidance
