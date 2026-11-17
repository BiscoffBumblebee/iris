# Iris — Week 5: Your Step-by-Step Guide (Enterprise QA + CI/CD)

Hi Lucy — this is your plain-language guide for **Week 5**, rewritten after reading the actual
lecture board so it matches what's really being asked. You're still the **head chef**; Claude
tests things, builds the pipeline, and shows you evidence; **you** decide scope and what's Done.

> **What I corrected:** my first draft treated "use case", "BDD", and "test case" as the same
> thing (they're not), over-complicated the automated-testing part, and **missed one required
> deliverable** — gate-checking your Week 1 Claude Skills. All fixed below.

---

## What Week 5 actually asks for (four things to hand in)

You're adding **quality assurance** to the Iris app you launched in Week 4. Four deliverables:

1. **A CI/CD pipeline on GitHub Actions** — automatic checks that run **every time you push
   code**. The checks come from **your own MVP use cases and BDD scenarios**.
2. **Gate-check your Week 1 Claude Skills** — so if a push breaks one of them, the check fails.
   *(We need to confirm which Week 1 Claude Skills you made for Iris — I'll help you find them.)*
3. **Two test case scenarios, run by hand on your live app**, with the results written down:
   pre-conditions, steps, expected result, and what actually happened.
4. **A filled-out Submission Template**, saved in your repo and emailed to your teacher.

> **Good news — less than it sounds.** You're on GitHub's **free plan, so you do NOT need branch
> protection.** And you only need **two** solid hand-run test cases, not a test for every ticket.
> We keep the pipeline **lean**: enough to show real automatic checks, not a giant enterprise
> setup.

**The deadline and the bar (from the rubric):**
- **Due: Nov 23.**
- **At least 3 new automatic checks** on your repo.
- **The checks have to really work:** part of passing is that you **break something on purpose,
  push it, and confirm the pipeline catches it.** A check that can never fail doesn't count.
- The pipeline **runs on every push**, and your **live app still works** after your changes.
- **You fill out the Submission Template yourself — not with AI.** I can hand you the links to
  paste, but the write-up is yours.

---

## Three words that mean different things (this is the bit I got wrong)

The lecture is strict about these — they are **not** the same:

- **Use case** — the plain story of what the user does. It's the *starting material*. **You don't
  hand this in as a test.**
- **BDD scenario** — the same thing rewritten as **Given / When / Then**. This is what the
  **automatic tests** (your pipeline) are built from.
- **Test case** — a step-by-step script a **person runs by hand**: the scenario, what must be
  true first, the exact steps, the expected result, and a table to record Pass/Fail. **Your two
  hand-run deliverables are Test Cases.**

So: **BDD = for the robots (CI). Test Case = for you (manual).** One more neat distinction from
the lecture: a **BDD says what should happen but doesn't record what *did*** — only a **Test
Case has the results column** where you write Pass/Fail. That's why your two hand-run deliverables
are Test Cases.

## What a Test Case contains (use this for your two hand-run ones)

1. **Scenario** — the situation it covers, and who it's for (e.g. a Confused Friend with no
   account).
2. **Pre-conditions** — what must already be true before you start.
3. **Steps to Follow** — the exact actions, in order, one simple action each.
4. **Expected Results** — what should happen if the app works.
5. **Results Table** — Step · Input · Expected · **Actual** · **Pass/Fail**.
6. **(Optional) Pass %** — e.g. "9 of 10 passed."

## The 6 steps to write any test (the lecture's recipe)

1. **Start with the acceptance criterion** — the plain rule for "done and correct."
2. **List the use cases** — the happy path, then every way it can go wrong.
3. **Write each as a BDD scenario** (Given / When / Then).
4. **Turn each into a test case** — add pre-conditions, exact steps, expected result.
5. **Run it and write down what really happened** — pass or fail.
6. **File a bug ticket for each fail** — steps to reproduce, expected, actual.

---

## What the automatic checks can and can't catch

**The pipeline (robots) is good at:** unit tests, catching regressions (old things that quietly
break), architecture-rule checks, accessibility scans (alt text, contrast, labels), security
scans — **plus the Week 1 skill gate-check.**

**Only a human (your two manual test cases) can judge:** whether it *looks* right, whether the
*flow* is confusing, real speed on a real phone, and whether it truly works end-to-end with live
services. So that's what your hand-run test cases should focus on.

## Who does the testing — robots vs you

The lecture splits testers into three, and it's useful for knowing what to hand me and what only
you can do:

- **Scripts** = the automatic checks in your pipeline. Fast, same every time — but they only
  catch what someone already wrote down.
- **Robots** = me (AI). I draft your test cases, generate lots at once, run them, write up
  results, and spot edge cases you missed — **but I always need you to check my work.**
- **You (human)** = exploring, trying it on real browsers and devices, judging whether it *looks*
  and *feels* right, and the **final sign-off** (moving a card to Done). A script can't do these.

So the plan: **I draft the BDD + Test Cases and build the pipeline; you run the two manual test
cases, check it on a real phone/browser, and give the final Done.** (The lecture's picture: QA
tasters check the food against the recipe — they don't cook. QA reviews; it doesn't build.)

## Which tests are automatic vs by hand

Keep the pipeline **lean** — the lecture's testing pyramid says have *lots* of small fast checks
and *few* slow end-to-end ones, or every push crawls. Rough split:

- **Automatic (in the pipeline):** does each small piece work, did anything old break
  (regressions), security scan, accessibility scan, architecture rules — **plus the Week 1 skill
  gate.**
- **By hand (your two test cases):** does it *look* right, is the *flow* clear, does it work on
  different browsers/devices, is it quick on a real phone, and does it truly work end-to-end.

## Pro tips from the lecture

- Try it on **different browsers** (Chrome, Safari, Edge, Firefox) and **devices** (phone,
  tablet, computer; Apple/Android/Windows).
- **Try to break it on purpose** — bad data, double-taps, blank fields, going backward.
- **Always write the steps to reproduce** a bug — that's what lets it get fixed.

---

## Checking which tickets are Done (Morgan's original ask — still do this)

While you set up QA, keep walking your Kanban. For each ticket, four questions: **(1)** Is it in
MVP #1, or for later? **(2)** Is it built and does it pass its card, on the **live** app?
**(3)** Which column? **(4)** Did we write down why? Columns: Development · **Testing** (built &
passing, waiting your check) · **Blocked** (name what it waits for) · **Done — you set this
yourself** · Roadmapped/later. This is how you *find* what's done; the four things above are what
you *hand in*.

---

## How to run a session with me

1. Say which ticket or feature you want to work on (or "next ticket").
2. I'll test it on the **live** app and tell you plainly what passed, what didn't, and how I
   checked — with evidence, not "looks fine."
3. For the pipeline, I'll build a lean GitHub Actions setup and explain each check before adding
   it. New big setup → I write an ADR.
4. You decide build / defer / move; **you** set Done after your own check.

**Golden rules:** works on the **live** app, not just locally · "for later" is written down, not
forgotten · ask *"how did you check that?"* any time.

---

## When you submit (the rubric's exact steps)

> **Your submission route (confirmed):** this time you're doing **both** — a repo **`SUBMISSION.md`**
> *and* the **Notion template** — and you'll **DM Morgan the links** (he's approved that before).
> I'll create the `SUBMISSION.md` for you to fill in; you still write its contents yourself (not
> with AI).

The rubric's sequence (adjust to your actual process): **1** save the Submission Template as
`Week 5 Coding Challenge/SUBMISSION.md` → **2** I put the changes on a new branch and open a pull
request → **3** merge it into main → **4** open your live app and check it still works → **5**
submit (email or your Notion/DM process) with your GitHub repo link.

**Before you submit, check these (the rubric's own list):**
- [ ] Push a change and watch the checks run on GitHub Actions.
- [ ] **Break something on purpose, push it, and confirm the pipeline catches it.**
- [ ] You have **at least 3** new CI checks.
- [ ] Your **Week 1 Claude Skills** are checked on every push.
- [ ] You ran **both** test case scenarios by hand on the live app and wrote the results.
- [ ] Your **live app still works** after your changes.

## Still to sort (I'll flag as we go)

- **Week 1 Claude Skills — found.** Your 3 skills (accessibility-check, security-check, ux-check)
  are in your **`ai-dev-residency` repo**, not Iris — so we'll bring them into the Iris pipeline so
  they get checked on every Iris push.
- The rubric links a **"How to Create a CI/CD Pipeline on GitHub"** guide and an official **Test
  Case Scenario Template** — I'll pull both so your two test cases use the official format.

One feature, six steps, written down. Then the next.
