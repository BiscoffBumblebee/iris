# BDD scenarios for the optional anonymous account & preferences persistence
# (ADR-0004 / ADR-0001 / ADR-0003). This is the behavioural SPEC behind manual
# Test Case #2 and the Week 4 "Before You Submit → your database works" check.
#
# Not yet bound to a runner — wiring the step definitions into CI is part of the
# Week 5 QA + CI/CD challenge. Audience for MVP #1 is the Confused Friend only.
#
# The key design truth these scenarios encode (so they never drift):
#   * Preferences (nickname, helpline region) are NON-identifying and DO persist
#     to Supabase under Row Level Security — that is the database-persistence proof.
#   * ENTRIES never leave the device (ADR-0001); the account never stores them.
#   * An anonymous account has no credential to log back INTO. "Come back" means
#     the persisted session, not a sign-out / sign-in cycle. Signing out is final
#     by design — which is why a signed-out account is "not recognised" on return.

Feature: Remember an optional anonymous account's preferences
  As a Confused Friend
  I want Iris to optionally remember a few non-identifying preferences
  So that returning feels personal, without ever storing anything sensitive about me

  @audience:confused-friend @usecase:no-account-required @category:happy @quality:functional @severity:high
  Scenario: The whole app works with no account at all
    Given I have never created a private space
    When I use the reflect flow and the library
    Then everything works without being asked to sign up or log in
    And no account is required at any point

  @audience:confused-friend @usecase:create-space @category:happy @quality:functional @severity:high
  Scenario: Creating a private space needs no form and no password
    Given I am on the account screen with no session
    When I choose "Create a private space"
    Then an anonymous account is created for me with one tap
    And I am never asked for an email, a real name, or a password

  @audience:confused-friend @usecase:save-preferences @category:happy @quality:functional @severity:high
  Scenario: Saving preferences writes a row to the database
    Given I have a private, anonymous space
    When I set a nickname and a helpline region and save
    Then my preferences are stored in the Supabase preferences table under my account
    And I see a calm confirmation that they are saved

  @audience:confused-friend @usecase:preferences-persist @category:happy @quality:reliability @severity:high
  Scenario: Returning in the same browser remembers me from the database
    Given I saved a nickname and region earlier in this browser
    When I come back to the account screen
    Then my persisted anonymous session is recognised
    And my nickname and region are read back from the database and shown
    And this proves the data survived, because the nickname is never kept on the device

  @audience:confused-friend @usecase:preferences-isolation @category:boundary @quality:security @severity:critical
  Scenario: One account can never read another account's preferences
    Given two different anonymous accounts have each saved preferences
    When one account reads its preferences
    Then it sees only its own row
    And Row Level Security prevents it from reading the other account's row

  @audience:confused-friend @usecase:account-device-local @category:boundary @quality:security @severity:critical
  Scenario: Using the account never sends anything I have written
    Given I am using my private space
    When I create the space, save preferences, and return
    Then only my non-identifying preferences and auth calls go to the server
    And no entry content is ever sent, because entries live only on the device

  @audience:confused-friend @usecase:sign-out-is-final @category:negative @quality:functional @severity:medium
  Scenario: Signing out intentionally leaves no way back into that anonymous account
    Given I have a private, anonymous space with saved preferences
    When I sign out
    Then my local session is cleared and the create-space screen returns
    And creating a new space starts a fresh account, not my old one
    And this is by design: an anonymous account has no credential to log back in

  @audience:confused-friend @usecase:account-quick-exit @category:happy @quality:security @severity:critical
  Scenario: Quick Exit clears the session and leaves immediately
    Given I am signed in to my private space
    When I use Quick Exit
    Then my local sign-in session is cleared
    And the browser leaves for a neutral site in one tap

  @audience:confused-friend @usecase:save-failure @category:error @quality:reliability @severity:medium
  Scenario: A failed save is handled gently
    Given I am signed in and the preferences save cannot reach the database
    When I try to save my preferences
    Then I see a calm "couldn't save, please try again" message
    And the page does not crash or lose what I typed

  @audience:confused-friend @usecase:load-failure @category:error @quality:reliability @severity:low
  Scenario: A failed preferences read still lets me use my space
    Given I return and the preferences read fails
    When the account screen loads
    Then I am still recognised as signed in
    And the screen does not error; I can set my preferences again
