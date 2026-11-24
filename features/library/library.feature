# BDD scenarios for the tactic library (card 2.1.1, ADR-0010).
# These are the behavioural SPEC for /library and the /reflect scoping rule.
# Not yet bound to a runner — wiring the step definitions into CI is part of the
# Week 5 QA + CI/CD challenge. Audience for MVP #1 is the Confused Friend only.

Feature: Browse the recognition pattern library
  As a Confused Friend
  I want a calm place to read the full set of friendship patterns at my own pace
  So that I can recognise what I'm experiencing without a test, a verdict, or pressure

  @audience:confused-friend @usecase:library-browse @category:happy @quality:functional @severity:high
  Scenario: The library shows every pattern as read-only reference
    Given patterns have been seeded
    When I open the library
    Then I see every pattern, the gentle starters and the browse-only tactics
    And each one shows its name, the framework it is grounded in, what it is, and a reflection to sit with
    And nothing on the page asks me to decide, score, or judge my friend

  @audience:confused-friend @usecase:library-scope @category:boundary @quality:functional @severity:high
  Scenario: The heavier tactics are browse-only, not surfaced in the in-flow reflect step
    Given patterns have been seeded
    When I reach the resonance step of the reflect flow
    Then I only see the patterns flagged for the reflect flow (the gentle starters)
    And the browse-only tactics do not appear as familiar-or-not checkboxes there
    But they are all readable in the library

  @audience:confused-friend @usecase:library-wording @category:negative @quality:functional @severity:critical
  Scenario: The word "abuse" never appears in the library
    Given patterns have been seeded
    When I read every pattern in the library
    Then the word "abuse" appears nowhere in the pattern content

  @audience:confused-friend @usecase:library-device-local @category:boundary @quality:security @severity:critical
  Scenario: Browsing the library sends no entry content and stores nothing
    Given I am reading the library
    When the page loads its content
    Then only the public pattern reference is fetched over the network
    And no entry content is sent, because the library involves none
    And nothing about me is written to a server

  @audience:confused-friend @usecase:library-load-failure @category:error @quality:reliability @severity:medium
  Scenario: The library fails gently when patterns cannot load
    Given the pattern reference cannot be loaded right now
    When I open the library
    Then I see a calm message that it could not load and to try again shortly
    And the page does not error or break

  @audience:confused-friend @usecase:library-quick-exit @category:happy @quality:functional @severity:critical
  Scenario: Quick Exit is available while browsing the library
    Given I am reading the library
    When I need to leave immediately
    Then the Quick Exit control is visible and one tap leaves the site

  # --- Added 2026-11-23 to fully mirror manual Test Case #4 (docs/Iris-qa-testcases-4-tactic-library.md) ---

  @audience:confused-friend @usecase:library-entry @category:happy @quality:functional @severity:medium
  Scenario: The library is reachable from the home screen
    Given I am on the home screen
    When I choose "Explore the patterns"
    Then the library opens

  @audience:confused-friend @usecase:library-card-detail @category:happy @quality:functional @severity:medium
  Scenario: Each pattern shows its examples and the framework element it traces to
    Given patterns have been seeded
    When I read a pattern in the library
    Then it shows the specific framework element it is grounded in
    And it shows a few concrete "things people notice" examples
    And it shows a short "what it is" summary written for friendships

  @audience:confused-friend @usecase:library-help-signpost @category:happy @quality:functional @severity:medium
  Scenario: A calm helpline signpost is present in the library
    Given I am reading the library
    Then a quiet "if you'd like to talk to someone" helpline signpost is shown
    And it is offered as a choice, never a command

  @audience:confused-friend @usecase:library-next-steps @category:happy @quality:functional @severity:low
  Scenario: The library offers onward routes without forcing one
    Given I am reading the library
    When I look at the actions at the end of the page
    Then I can choose to think something through, which goes to the reflect flow
    And I can choose to go back home
    And neither route is forced on me
