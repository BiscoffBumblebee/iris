# Card 1.1.1 — combined intake (the "note what happened / how you felt" screen).
# Audience for MVP #1 is the single persona, the "Confused Friend" (@audience:confused-friend),
# in two states: with no account, and with an optional anonymous account. The device-local
# invariants must hold in BOTH states (CLAUDE.md / ADR-0001: entries never leave the device for
# any user, account or not).
#
# NOTE: these scenarios are the written specification. They are NOT yet bound to a test runner
# or wired into CI — that is a separate, proposed piece of work (see docs + the QA checklist).

Feature: Combined intake — note what happened and/or how you felt
  As a Confused Friend unsettled by something with a friend,
  I want to note what they did and/or how it made me feel in one place,
  so that I can start without first deciding it is "abuse".

  @audience:confused-friend @usecase:intake-both @category:happy @quality:functional @severity:high
  Scenario: Entering both what happened and how I felt lets me continue
    Given I am on the intake screen
    When I enter what happened and how I felt
    And I choose to continue
    Then I am taken to the patterns step

  @audience:confused-friend @usecase:intake-feeling-only @category:boundary @quality:functional @severity:high
  Scenario: Entering only how I felt is enough to continue
    Given I am on the intake screen
    When I enter only how I felt
    Then I can continue to the patterns step

  @audience:confused-friend @usecase:intake-behaviour-only @category:boundary @quality:functional @severity:high
  Scenario: Entering only what happened is enough to continue
    Given I am on the intake screen
    When I enter only what happened
    Then I can continue to the patterns step

  @audience:confused-friend @usecase:intake-empty @category:empty-overflow @quality:functional @severity:high
  Scenario: Entering nothing keeps me on the screen with a gentle prompt
    Given I am on the intake screen
    When I have entered neither what happened nor how I felt
    Then I cannot continue
    And I see a gentle message asking me to add at least one

  @audience:confused-friend @usecase:intake-optional-note @category:edge @quality:functional @severity:medium
  Scenario: An optional extra note is saved with my entry
    Given I am on the intake screen
    When I enter how I felt and add an optional extra note
    And I complete the flow
    Then the extra note is saved with that entry

  @audience:confused-friend @usecase:intake-friendship-framing @category:happy @quality:functional @severity:medium
  Scenario: The prompts and examples are about friendships, not romantic partners
    Given I am on the intake screen
    Then the prompts and examples describe friendships and social life
    And no example uses a romantic-partner framing

  @audience:confused-friend @usecase:intake-no-abuse-word @category:negative @quality:functional @severity:high
  Scenario: The word "abuse" never appears anywhere in the entry flow
    Given I am moving through the entry flow
    When I view the intake, the patterns step, and the reflection
    Then the word "abuse" appears on none of them

  @audience:confused-friend @usecase:intake-linked-pair-stored @category:happy @quality:functional @severity:critical
  Scenario: My entry is saved on the device as a linked behaviour-and-feeling pair
    Given I have entered what happened and how I felt
    When I complete the flow
    Then the behaviour and feeling are stored together as one entry on this device
    And that entry is available to the patterns step

  @audience:confused-friend @usecase:intake-nothing-leaves-device @category:negative @quality:security @severity:critical
  Scenario: Nothing I write is sent off the device while I use the intake
    Given I am entering and submitting an intake
    When I move from intake through to my reflection
    Then no request carrying my entry content is sent to any server
    And the only network read is the pattern library

  @audience:confused-friend @usecase:intake-nothing-leaves-device-with-account @category:negative @quality:security @severity:critical
  Scenario: Nothing I write is sent off the device even when I have an anonymous account
    Given I have an optional anonymous account
    And I am entering and submitting an intake
    When I complete the flow
    Then my entry content is stored only on this device
    And my account holds only non-identifying preferences, never my entry content

  @audience:confused-friend @usecase:intake-quick-exit-present @category:happy @quality:security @severity:critical
  Scenario: A quick exit is reachable on the intake screen
    Given I am on the intake screen
    Then a one-tap quick exit is visible and reachable

  @audience:confused-friend @usecase:intake-quick-exit-midway @category:adverse @quality:security @severity:critical
  Scenario: Quick exit partway through leaves the site immediately with nothing on screen
    Given I have started typing an intake
    When I use the quick exit
    Then the site is left immediately
    And none of what I typed is left visible on screen

  @audience:confused-friend @usecase:intake-patterns-unavailable @category:timeout @quality:reliability @severity:high
  Scenario: I can still write and reach my reflection when the pattern library will not load
    Given the pattern library cannot load
    When I enter what happened and continue
    Then I am told the patterns are unavailable for now
    And I can still see my own reflection

  @audience:confused-friend @usecase:intake-save-fails @category:error @quality:reliability @severity:high
  Scenario: If saving to the device fails I am told gently and nothing is sent anywhere
    Given saving to this device is not possible right now
    When I complete the flow
    Then I see a gentle message that it could not be saved
    And I am reassured that nothing was sent anywhere
