Feature: Pattern-match read — library links (card 1.1.2, MVP #1 reduced scope)
  As a Confused Friend who has described what happened and marked what felt familiar
  I want each recognised pattern to link to its full plain-language library entry
  So that I can read more about a pattern I recognised, at my own pace

  # Scope note: the "read" is the MANUAL resonance from ADR-0007 (the user marks what feels
  # familiar) — there is NO automated classifier (deferred to T13). This card's buildable half,
  # unblocked by the /library build (ADR-0010), is the LIBRARY LINK from each recognised pattern
  # to its own library entry. Acceptance #1-#3 (names the marked patterns, "may be a pattern" not a
  # verdict, honest "nothing matched") are already met by the reflection summary (card 1.3.1).

  @audience:confused-friend @usecase:match-library-link-present @category:happy @quality:functional @severity:high
  Scenario: Each recognised pattern offers a link to its library entry
    Given I have completed a reflection and marked one or more patterns as familiar
    When I reach the reflection summary
    Then each recognised pattern shows a "read more in the library" link

  @audience:confused-friend @usecase:match-library-link-target @category:happy @quality:functional @severity:high
  Scenario: The link opens that pattern's own library entry
    Given I am on the reflection summary with a recognised pattern
    When I follow that pattern's "read more in the library" link
    Then the library opens at that same pattern's entry
    And that entry is brought into view so I can tell where I landed

  @audience:confused-friend @usecase:match-direct-deep-link @category:boundary @quality:functional @severity:medium
  Scenario: Visiting a pattern's library address directly lands on that entry
    Given I open the library at a specific pattern's address (/library#<slug>)
    When the library has loaded
    Then that pattern's entry is scrolled into view and briefly highlighted

  # Regression cover for TC#9 BUG-1 (deep link opened in a new/background tab) — the
  # scroll must still happen once the tab is the one being looked at.
  @audience:confused-friend @usecase:match-deep-link-new-tab @category:edge @quality:functional @severity:low
  Scenario: A library link opened in a background tab scrolls once I switch to it
    Given I open a recognised pattern's library link in a new background tab
    And the library has loaded while that tab is hidden
    When I switch to that tab so it becomes visible
    Then that pattern's entry is scrolled into view and briefly highlighted

  # Regression cover for TC#9 BUG-2 (editing the #slug on an already-open page) — a
  # hash change with no reload must re-scroll to the newly addressed entry.
  @audience:confused-friend @usecase:match-deep-link-hash-change @category:edge @quality:functional @severity:low
  Scenario: Changing the address-bar #slug on an open library page moves to that entry
    Given the library is already open and showing one pattern's entry
    When I change the address to a different pattern's address (/library#<other-slug>)
    Then that other pattern's entry is scrolled into view and briefly highlighted
    And the page does not reload

  @audience:confused-friend @usecase:match-no-match-no-link @category:negative @quality:functional @severity:medium
  Scenario: When I marked nothing, no pattern links are shown
    Given I have completed a reflection and marked no patterns as familiar
    When I reach the reflection summary
    Then no recognised-pattern library links are shown
    And I still see the honest "nothing marked is okay" message

  @audience:confused-friend @usecase:match-no-verdict @category:negative @quality:functional @severity:critical
  Scenario: The read never asserts a verdict about my friend
    Given I am reading the recognised patterns and their links
    Then each is framed as a pattern I may recognise, never "you are being abused"
    And no score, rating, or verdict about my friend appears

  @audience:confused-friend @usecase:match-not-automated @category:boundary @quality:functional @severity:high
  Scenario: The app does not auto-select patterns for me
    Given I have described what happened and how I felt
    When I reach the patterns step
    Then no pattern is pre-ticked or chosen for me by the app
    And only the patterns I mark myself appear in my summary

  @audience:confused-friend @usecase:match-device-local @category:boundary @quality:security @severity:critical
  Scenario: Following a library link sends nothing I wrote
    Given I follow a recognised pattern's library link
    When the library entry loads
    Then it reads only the public pattern library
    And no request carries my entry content off the device
