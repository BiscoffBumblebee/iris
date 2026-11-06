# Iris — Week 3: Your Step-by-Step Guide (Code & Launch)

Hi Lucy — this is your plain-language guide for Week 3. By the end of this week, **Iris
will be a real website that anyone can open on the internet.** You've never done this
before, and that's completely fine: you are the **head chef** (the Technical Architect),
and Claude is your line cook (the Developer). You make the decisions; Claude explains
the options and writes the code. You never have to write code yourself.

> **The one rule that makes this work:** go one small step at a time, and after each
> step, save the result as a file. Never leave important work only in a chat window.

---

## What you're making this week

A **three-tier web app**. Think of it as three connected pieces:

1. **The screens** people see and click — built with **Next.js + Material UI**.
2. **The server code** that does the thinking — runs on **Vercel**.
3. **The database** that remembers everything — runs on **Supabase**.

You do **not** build or run any servers yourself. Vercel and Supabase do that for you,
for free, to start.

## What you have to hand in (your checklist)

- [ ] The whole **MVP #1 of Iris**, built and actually working
- [ ] A working **database in Supabase**
- [ ] **Sign up / log in**, where each person only sees **their own** information
- [ ] At least **three ADRs** (decision records) in a `docs/adr` folder
- [ ] A **database diagram**
- [ ] Iris is **live on Vercel** (a real web link)
- [ ] A filled-out **Submission Template**
- [ ] A short **README** in your project

*(Optional "advanced" homework: let 1–2 real people try the live app, write down what you
learn, then build and launch an improved version.)*

The full grading rubric is in Notion:
https://app.notion.com/p/f4b1a3bddce583c1a1ed0161a0078312 — check your details there.

---

## The steps

### Part A — Get set up (Steps 1–3)

**Step 1 — Make your free accounts.**
Go to **Vercel** and **Supabase** and sign up for each, using your **GitHub** account
(you made GitHub in Week 1). Choose the **free plan** on both.

**Step 2 — Open the project and check your computer.**
Open Claude Code in a **new, empty folder** for Iris. Then say to Claude:
> "Check that Node.js is installed on my computer. If it isn't, help me install it, and
> explain what it does like I'm 5."

**Step 3 — Gather your Week 2 documents.**
Put your Iris documents where you can find them — your vision, scope, requirements, and
build order (they're in your `Iris-requirements-bundle` folder). You'll hand these to
Claude at the start of every new chat so it always knows what Iris is.

### Part B — Build Iris on your computer (Steps 4–10)

**Step 4 — Create the project and its GitHub home.**
Ask Claude:
> "Make a new Next.js app that uses Material UI. Put it in a new GitHub repository and
> push the first version."

**Step 5 — Plan the shape of the app (architecture).**
This is **your** big job as the head chef. Before any code, plan the three tiers with
Claude's help:
- **Tier 1 (screens):** what screens will people see and click?
- **Tier 2 (server code):** where will Iris's rules live?
- **Tier 3 (database):** what information does Iris need to remember?

Ask Claude to **write this plan into a document and save it in your project** before
writing any code. Tip: don't jump to the solution. First answer three questions —
*What needs to change? What outcomes do we need? How will we know we succeeded?* — then
decide the how.

**Step 6 — Write your big decisions down as ADRs.**
An **ADR** (Architecture Decision Record) is a short note that says *what you decided and
why.* Ask Claude:
> "Make a folder called `docs/adr`. Add a line to my `CLAUDE.md` that tells you to read
> every ADR before making changes. Then write one ADR for each big choice — using
> Next.js with Material UI, using Vercel, and using Supabase."

Read each ADR, fix anything that's wrong, then commit and push them. (That's already your
three required ADRs.) Every time you make a new big decision later, write a new ADR first.

**Step 7 — Design your database tables.**
Ask Claude:
> "Design the database tables for Iris from my requirements, and explain each table to me
> simply. Save them as a migration file, and turn on access rules (Row Level Security) for
> every table."
The access rules are what guarantee **each person only sees their own data** — don't skip
them.

**Step 8 — Connect Iris to Supabase.**
Ask Claude to connect your app to your Supabase database and walk you through it.

**Step 9 — Build one feature at a time.**
Start with **sign-up and log-in**. Then do the next feature in your build order. For each
feature, build its screen, its server code, and its database part **together**. If a new
big decision comes up, ask Claude to write a new ADR before writing the code.

**Step 10 — Run it and test it on your computer.**
Ask Claude how to start Iris on your computer, then click through **every** screen. Make a
second test account and check that one person **cannot** see the other person's
information.

### Part C — Launch Iris on the internet (Steps 11–14)

**Step 11 — Connect your GitHub repo to Vercel.**
In Vercel, **import** your GitHub repository. Then add your **Supabase keys** in Vercel's
environment variable settings (ask Claude exactly which keys and where — these are secret,
so they go in Vercel, never in your code).

**Step 12 — Push your code; Vercel publishes it.**
Every time you push to the main branch, Vercel puts a new version online automatically. If
a build fails, copy the error log and paste it to Claude to fix.

**Step 13 — Test the live app.**
Open your real Vercel web link. Sign up as a brand-new person and test every feature. Note:
Supabase's free plan pauses projects that sit unused for a while — if it seems "asleep,"
that's why.

**Step 14 — Save what you learned, and fill out the Submission Template.**
Ask Claude to write down what you built and what you decided, and save it in your project.
Fill out the Submission Template. You're done — and that document becomes the starting
point for next time.

---

## How to talk to Claude (your working rhythm)

This is the method the class calls "dogfooding." It's how you get good work every time:

1. Tell Claude your idea or goal in your own words.
2. Give it all your saved documents and say: *"Read these first. Tell me when you have what
   you need. I don't know how to do this, so let's do it together."*
3. Work on **one piece at a time**. You make each choice.
4. If Claude says something you don't understand, say: *"Explain that like I'm 5. What do I
   need to know to decide this?"* Claude gives you the facts; **you** make the call.
5. Check its work — don't just trust it. Ask: *"How did you decide that? What did you use?"*
   The answer should come from **your documents**, not the internet.
6. When a piece is good, ask Claude to save it as a markdown file. Keep every version.

**A few golden rules**
- Save important work as **files in your project**, not just in chat.
- Keep your **secret keys** in Vercel and Supabase — never paste them into your code or
  share them.
- Ask for an **ADR** whenever you make a big decision — future-you (and Claude) will thank
  you, because Claude forgets past chats but can always re-read a saved ADR.
- "Enterprise ready" is the goal: Iris should keep working when it's busy, when something
  breaks, and when you need to change it next month. That's planned from the start, not
  bolted on at the end.

---

## Where to get unstuck

- **Working sessions this week:** Wednesday & Thursday, Morgan leads — ADRs, technical
  architecture, and Vercel / GitHub / Supabase setup. Saturday, students lead the group
  through prototyping, GitHub push, Supabase publish, and Vercel publish. Bring your
  questions there.
- **Fleety** (on the Tech Fleet Platform) knows the whole Skills & Practices framework and
  can teach you about any role or milestone: https://techfleet.network/tal-9000
- **Me (Claude):** ask me to explain anything in plain words, show where an answer came
  from, or teach you what you need to make a decision.

You've got this. One small step, saved as a file, then the next.
