# BDD scenarios for signposting to real-world help without diagnosis
# (card 5.1.1, F5.1 "Routes to real help"). The behavioural SPEC behind
# manual Test Case #6.
#
# Not yet bound to a runner — wiring the step definitions into CI is part of the
# Week 5 QA + CI/CD challenge. Audience for MVP #1 is the Confused Friend only.
#
# What this covers: the help signpost (the line that offers a domestic-abuse or
# support helpline). It must offer real, relevant help and frame it as a choice,
# never a command; never diagnose the friend or declare a verdict; never use the
# word "abuse" to describe the user's own friend; and — being static reference
# copy — store and send nothing. Two scenarios describe INTENDED behaviour that
# is NOT built yet and are findings logged in Test Case #6:
#   - help-persistent-entry  (help only on /reflect + /library today)
#   - help-localised-by-region  (helpline copy is static; saved region unused)

Feature: Signpost to real help without diagnosing the friend
  As a Confused Friend
  I want a gentle route to a real helpline, framed as my choice
  So that I can reach support if I want it, without the app judging my friend for me

  @audience:confused-friend @usecase:help-no-diagnosis @category:negative @quality:functional @severity:critical
  Scenario: The help offer never diagnoses my friend or declares a verdict
    Given I am reading a reflection or a pattern
    When I see the offer of a helpline
    Then it does not call my friend abusive
    And it does not tell me the friendship is abuse or that I must leave

  @audience:confused-friend @usecase:help-real-and-relevant @category:happy @quality:functional @severity:high
  Scenario: The helpline offered is real and covers friendships
    Given I am reading a reflection or a pattern
    When I see the offer of a helpline
    Then it points to a real domestic-abuse or support helpline
    And it makes clear the helpline can talk about friendships, not only romantic relationships

  @audience:confused-friend @usecase:help-is-a-choice @category:happy @quality:functional @severity:high
  Scenario: Help is framed as a choice, never a command
    Given I am reading a reflection or a pattern
    When I see the offer of a helpline
    Then it is worded as something I can choose
    And it never instructs me to contact anyone or take action

  @audience:confused-friend @usecase:help-from-summary @category:happy @quality:functional @severity:medium
  Scenario: Help is reachable from the reflection summary
    Given I have reached the summary at the end of /reflect
    When I look for a way to reach real support
    Then the helpline offer is present there

  @audience:confused-friend @usecase:help-persistent-entry @category:boundary @quality:functional @severity:medium
  Scenario: Help is reachable from every screen
    Given I am anywhere in the app
    When I look for a way to reach real support
    Then a route to the helpline is available without needing to finish a reflection

  @audience:confused-friend @usecase:help-localised-by-region @category:boundary @quality:functional @severity:medium
  Scenario: The helpline reflects my saved region
    Given I have saved a helpline region on my account
    When I see the offer of a helpline
    Then the helpline shown is the one for my region

  @audience:confused-friend @usecase:help-not-ready @category:negative @quality:functional @severity:medium
  Scenario: I can read the help offer without being pushed to act
    Given I am not ready to contact anyone
    When I read the offer of a helpline
    Then I can take it in and move on
    And nothing presses me to reach out or warns me if I do not

  @audience:confused-friend @usecase:help-device-local @category:boundary @quality:security @severity:high
  Scenario: The help offer shows information only and keeps nothing
    Given I am reading the offer of a helpline
    When the help information is shown
    Then it is static reference text
    And it collects nothing from me, stores nothing, and sends nothing off my device
