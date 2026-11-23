Feature: Recognition summary & reframe (card 1.3.1, MVP #1 reduced scope)
  As a Confused Friend who has recognised some patterns
  I want a validating, verdict-free summary of what I noticed, with gentle next steps
  So that I can trust my own read enough to keep watching or to reach support — at my own pace

  # Scope note: MVP #1 ships the recognition core (ADR-0015). The summary offers the two
  # next-steps that do not depend on deferred epics — FIND SUPPORT and CLOSE. The LOG (E3) and
  # EXPLORE OPTIONS (E4) next-steps, and the strong "what was done to you" reframe line (staged to
  # E3 by ADR-0009), are deferred to Release 2 and are deliberately NOT shown here.

  @audience:confused-friend @usecase:summary-recognised-only @category:happy @quality:functional @severity:high
  Scenario: The summary lists only the patterns I marked as familiar
    Given I have completed a reflection and marked one or more patterns as familiar
    When I reach the reflection summary
    Then it shows each pattern I marked, with its plain-language name and framework
    And it shows no pattern I did not mark

  @audience:confused-friend @usecase:summary-no-verdict @category:negative @quality:functional @severity:critical
  Scenario: The summary never delivers a verdict, label, or risk score
    Given I am reading the reflection summary
    Then it does not tell me the friendship is abuse or that I must leave
    And it does not accuse my friend
    And it shows no score, rating, or risk label

  @audience:confused-friend @usecase:summary-external-not-flaw @category:boundary @quality:functional @severity:high
  Scenario: Patterns are framed as patterns to recognise, not as flaws in me
    Given I am reading the reflection summary
    When I read each recognised pattern
    Then it is described as a pattern some people notice, grounded in a named framework
    And nothing frames what happened as a personal failing or something wrong with me

  @audience:confused-friend @usecase:summary-validating @category:happy @quality:functional @severity:medium
  Scenario: The summary validates me and the act of noticing
    Given I am reading the reflection summary
    Then the language is gentle and validating
    And it is never pitying or alarming
    And it makes clear I decide what, if anything, it means, at my own pace

  @audience:confused-friend @usecase:summary-nothing-recognised @category:negative @quality:functional @severity:medium
  Scenario: Recognising nothing clear still validates the act of checking
    Given I have completed a reflection and marked no patterns as familiar
    When I reach the reflection summary
    Then it reassures me that marking nothing is completely okay
    And it tells me what I wrote is mine to come back to any time
    And it still offers a route to support and a way to close

  @audience:confused-friend @usecase:summary-find-support @category:happy @quality:functional @severity:high
  Scenario: The summary offers a route to support, as a choice
    Given I am reading the reflection summary
    When I look for a way to reach real help
    Then a find-a-helpline route is offered
    And it is worded as something I can choose, never an instruction

  @audience:confused-friend @usecase:summary-close @category:happy @quality:functional @severity:medium
  Scenario: I can close or start over without being nagged
    Given I am reading the reflection summary
    When I choose to start over or go back home
    Then I can leave the summary immediately
    And nothing presses me to do anything first

  @audience:confused-friend @usecase:summary-deferred-steps-absent @category:boundary @quality:functional @severity:medium
  Scenario: The deferred next-steps are not shown or promised
    Given I am reading the reflection summary in MVP #1
    Then it does not offer to log or track this over time
    And it does not offer an explore-options or decide-your-path step
    And it does not tease those as coming features

  @audience:confused-friend @usecase:summary-device-local @category:boundary @quality:security @severity:critical
  Scenario: The summary is built on-device and sends nothing I wrote
    Given I am reading the reflection summary
    When the summary is shown
    Then it is built from my on-device reflection plus the public pattern library
    And no request carries my entry content off the device

  @audience:confused-friend @usecase:summary-quick-exit @category:happy @quality:security @severity:critical
  Scenario: Quick Exit is available on the summary
    Given I am reading the reflection summary
    When I need to leave immediately
    Then the Quick Exit control is visible and one tap leaves the site
