# BDD scenarios for friendship examples & subtle-behaviour matching
# (card 2.2.1, F2.2 "Examples set in their world"). The behavioural SPEC behind
# manual Test Case #5.
#
# Not yet bound to a runner — wiring the step definitions into CI is part of the
# Week 5 QA + CI/CD challenge. Audience for MVP #1 is the Confused Friend only.
#
# What this covers (distinct from the /library browse test, card 2.1.1): the
# CONTENT QUALITY of each pattern's examples — the "a few things people notice"
# lists. Examples must be concrete, set in friendships / group chats / social
# life, include subtle "normal-seeming" behaviour (not just extreme cases), sit
# under their named tactic (so a user can get from an example to the name), and
# never use romantic-couple framing or the word "abuse".

Feature: Recognise yourself in friendship examples set in your world
  As a Confused Friend
  I want each pattern's examples to sound like my own friendships and group chats
  So that I can match my "normal-seeming" experience to the right name, without it feeling extreme

  @audience:confused-friend @usecase:examples-present @category:happy @quality:functional @severity:high
  Scenario: Every pattern carries a few concrete examples
    Given patterns have been seeded
    When I read a pattern
    Then it shows two or three concrete "things people notice" examples

  @audience:confused-friend @usecase:examples-in-their-world @category:boundary @quality:functional @severity:high
  Scenario: Examples are set in friendships and social life, never romantic
    Given patterns have been seeded
    When I read the examples across the patterns
    Then they are set in friendships, group chats, plans, or shared social life
    And no example uses a romantic-couple framing

  @audience:confused-friend @usecase:examples-subtle @category:boundary @quality:functional @severity:high
  Scenario: Examples include subtle, "normal-seeming" behaviour, not just extreme cases
    Given patterns have been seeded
    When I read the examples for a pattern
    Then at least some describe small, everyday, easy-to-miss behaviour
    And they do not rely only on dramatic or obviously bad cases

  @audience:confused-friend @usecase:example-to-tactic @category:happy @quality:functional @severity:medium
  Scenario: A user can get from an example to the tactic it illustrates
    Given patterns have been seeded
    When I read an example
    Then it sits under its pattern's name and framework
    So that I can tell which named tactic the example belongs to

  @audience:confused-friend @usecase:examples-no-abuse @category:negative @quality:functional @severity:critical
  Scenario: Examples never use the word "abuse" or accuse my friend
    Given patterns have been seeded
    When I read every example
    Then the word "abuse" appears in none of them
    And none tells me my own friend is abusive or gives a verdict

  @audience:confused-friend @usecase:examples-both-surfaces @category:happy @quality:functional @severity:medium
  Scenario: Examples appear wherever patterns are shown
    Given patterns have been seeded
    When I view the library and the in-flow reflect step
    Then each pattern shown carries its examples in both places

  @audience:confused-friend @usecase:examples-none-fit @category:negative @quality:functional @severity:medium
  Scenario: When none of the examples fit, nothing forces a match
    Given I have read the examples and none match my experience
    When I look for what to do next
    Then I can keep browsing other patterns
    And nothing declares a verdict or insists this is my pattern
