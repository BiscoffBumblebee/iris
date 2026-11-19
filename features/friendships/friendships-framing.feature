# BDD scenarios for the /friendships framing screen (card 1.2.1, ADR-0008).
# The behavioural SPEC behind manual Test Case #3.
#
# Not yet bound to a runner — wiring the step definitions into CI is part of the
# Week 5 QA + CI/CD challenge. Audience for MVP #1 is the Confused Friend only.
#
# The design truth these scenarios encode (so copy can never drift):
#   * Recognition BEFORE naming: the screen says a friend can hurt you, but the
#     word "abuse"/"abusive" never appears — the user reaches any label in their
#     own time (ADR-0001 no-verdict).
#   * Non-accusatory: examples are "some people" / "a friend", never "your friend".
#   * Non-directive and skippable: it offers, never pushes; static content only,
#     nothing stored or sent.

Feature: Frame that a friend can hurt you, gently and without a verdict
  As a Confused Friend
  I want to be told, kindly, that a friend can hurt me and that wondering is okay
  So that the guilt that blocks recognition eases, without anyone labelling my friendship

  @audience:confused-friend @usecase:friendships-framing @category:happy @quality:functional @severity:high
  Scenario: The screen names the harm plainly without the word "abuse"
    Given I open the friendships framing screen
    Then I read that a friend can hurt me and that it is not always loud or obvious
    And the harm is described as small things repeated over time
    And the word "abuse" or "abusive" appears nowhere on the screen

  @audience:confused-friend @usecase:friendships-examples @category:boundary @quality:functional @severity:high
  Scenario: The examples are about people in general, never my friend
    Given I open the friendships framing screen
    When I read the "some things people notice" examples
    Then each is phrased as something some people see, not a claim about my friend
    And the screen says plainly it is not about any one friend

  @audience:confused-friend @usecase:friendships-permission @category:happy @quality:functional @severity:medium
  Scenario: Wondering about a friendship is framed as reasonable, not betrayal
    Given I open the friendships framing screen
    Then I read that questioning a friendship is fair and reasonable
    And that it is not betrayal or disloyalty, and I can care and still feel unsure

  @audience:confused-friend @usecase:friendships-non-directive @category:boundary @quality:functional @severity:medium
  Scenario: The screen offers next steps but never pushes one or judges my situation
    Given I open the friendships framing screen
    Then it never tells me my own friendship is one of these
    And it offers, without pressure, to think something through or go back home
    And it tells me there is no rush and I can return any time

  @audience:confused-friend @usecase:friendships-reachable @category:happy @quality:usability @severity:medium
  Scenario: The framing is skippable and reachable again later
    Given I am on the home screen
    Then "Begin" goes straight to the reflect flow, not through this screen
    And this framing is offered as a secondary link I can choose
    And I can also reach it again from the reflect flow

  @audience:confused-friend @usecase:friendships-device-local @category:boundary @quality:security @severity:critical
  Scenario: The screen stores and sends nothing
    Given I am reading the friendships framing screen
    When the page loads and I read it
    Then it is static content
    And nothing about me is stored or sent, because the screen collects nothing

  @audience:confused-friend @usecase:friendships-quick-exit @category:happy @quality:security @severity:critical
  Scenario: Quick Exit is available on the framing screen
    Given I am reading the friendships framing screen
    When I need to leave immediately
    Then the Quick Exit control is visible and one tap leaves the site
