# Iris — Week 4: Your Step-by-Step Guide (Code & Launch, finish and ship)

Hi Lucy — this is your plain-language guide for Week 4. Week 4 isn't a fresh start: it's
the **same app, same repo, same stack** as Week 3. The job this week is to **finish Iris,
put it live on the internet, and hand it in.** You're still the **head chef** (the Technical
Architect); Claude is your line cook (the Developer). You make the decisions; Claude explains
the options and writes the code.

> **The one rule that makes this work (still true):** go one small step at a time, and after
> each step, save the result as a file. Never leave important work only in a chat window.

- **Due:** **Nov 16.**
- **Hand in by:** emailing **mdenner@techfleet.org** with your Submission Template.
- The lecture is on the FigJam board (it says "Week 5" because Week 2 ran long — it's this
  week's material, **21 sections**).

---

## Where you already are (good news)

You did a lot of this in Week 3. Already built: the Next.js + Material UI app, Supabase
connected with your tables and access rules, the Quick Exit button, the welcome screen, the
start of the account and reflect screens, and **four decision records (ADRs)**. So Week 4 is
mostly: **finish the features, go live on Vercel, and submit.**

## What you have to hand in (your Week 4 checklist)

- [ ] The whole **MVP #1 of Iris**, built and **actually working on the live site**
- [ ] **Every** screen, button, link, and form works — nothing fake, empty, or "coming soon"
- [ ] A working **Supabase database**: add something live, log out, log back in — it's still there
- [ ] Every MVP #1 ticket on your **Kanban board is in Done**
- [ ] **Sign up / log in**, where each person only sees **their own** information
- [ ] At least **three ADRs** (Next.js+Material UI, Vercel, Supabase) — plus one for any other big choice
- [ ] A **database diagram**, saved in your **`docs/` folder**
- [ ] Iris is **live on Vercel** (a real `your-app.vercel.app` link)
- [ ] A filled-out **Submission Template**, saved as **`Week 4 Coding Challenge/SUBMISSION.md`**

*(Optional "advanced" homework: let 1–2 real people try the live app, write up what you learn,
then build and launch an improved version. See the last section.)*

> **Iris is special here.** The rubric asks for "sign up / log in" and "each person sees only
> their own data." For Iris that's your **optional, anonymous account** — a nickname, no email,
> no real name — that remembers only **preferences** (like your helpline region). Your actual
> **entries stay on your own device and never go to the cloud.** That's not you cutting a
> corner; it's Iris's whole promise, and it's written down in your decision records. When Claude
> builds anything that saves data, ask: *"Does this keep my entries on the device, like ADR-0001
> says?"*

---

## The steps (what's left this week)

Most of the 14-step checklist you already did in Week 3. Here's what actually needs your
attention now.

**Step 9 — Finish the features, one at a time.**
Sign-up/log-in is in. Keep going down your Build Plan order (safety rails → the recognition
part → the usable screens → trust & accessibility). For each feature, build its screen, its
server code, and its database part **together**. If a new big decision comes up, ask Claude to
**write a new ADR first.** Say:
> "What's the next feature in my Build Plan? Build its screen, server code, and database part
> together, and tell me if this needs a new decision record first."

**Step 10 — Test it on your computer.**
Click through **every** screen. Make a **second** test account and check that person **cannot**
see the first account's information.

**Step 11 — Connect your repo to Vercel, and write the Vercel decision record.**
In Vercel, **import** your GitHub repo. Add your **Supabase keys** in Vercel's environment
variable settings (ask Claude exactly which keys — they're secret, so they go in Vercel,
**never** in your code). This is also where your **third required ADR (Vercel)** gets written.
Say:
> "Walk me through connecting my repo to Vercel and adding my Supabase keys as environment
> variables. Then write the ADR for choosing Vercel."

**Step 12 — Push your code; Vercel publishes it.**
Every push to your main branch puts a new version online automatically. **If a build fails,**
copy the whole error log, paste it to Claude, and say:
> "The Vercel build failed. **Explain the problem to me first**, then fix it."
(Ask for the explanation first — that's how you learn, and the class asks for it.)

**Step 13 — Test the LIVE app.**
Open your real Vercel link in a **private/incognito window**. Sign up as a brand-new person and
test every feature. Add something, log out, log back in, and check it's still there — then find
that same row in Supabase's Table Editor. (If the app seems "asleep," Supabase pauses free
projects after about 7 days — open Supabase and click **"Resume project."**)

**Step 14 — Make your database diagram and fill out the Submission Template.**
Ask Claude:
> "Make a database diagram of my Supabase tables and save it in my `docs` folder."
Then fill out the Submission Template (see the next section).

---

## How to hand it in (the exact order)

1. Save the Submission Template in your repo as **`Week 4 Coding Challenge/SUBMISSION.md`**
   (keep it separate from your code).
2. Ask Claude to **put your changes on a new branch and open a pull request** on GitHub.
3. **Merge the pull request into `main`** — Vercel publishes the new version automatically.
4. Open your live app and check it still works.
5. **Email mdenner@techfleet.org** with your Submission Template, including:
   - your GitHub repository link,
   - your live Vercel app link,
   - your database-diagram link.

> **Write the "What I Did" and "What I Learned" parts yourself — NOT with AI.** The syllabus
> says so and the teacher checks. Claude can set up the template and drop in your links, but the
> two write-up sections (at least two paragraphs each, full technical detail) are yours. Tip:
> keep a few notes as you go this week so writing them at the end is easy.

## Before you submit — the quick check

- [ ] Open your Vercel link in a **private window**. It works, and you can sign up as a new person.
- [ ] Every MVP #1 feature works on the **live** app (check each against your Week 2 epics & features).
- [ ] Click **every** screen, button, link, and form — nothing broken, fake, or "coming soon."
- [ ] Add something live, log out, log back in — it's still there — and find the row in Supabase.
- [ ] **No secret keys** anywhere in your GitHub repo.

---

## Advanced homework (optional — if you have time)

If you want to go further:
1. Watch **1–2 real people** use your live app and **think aloud.** Use the **Usability Test
   Plan and Script Template.** Capture their reactions.
2. Write up the confusion / problems / what worked in a **research report** (Usability Test
   Results and Analysis Template).
3. Turn what you learned into **new user and technical requirements.**
4. **Feed those requirements back to Claude.**
5. **Build a new version** of the app.
6. **Relaunch** it on GitHub, Vercel, and Supabase.

*(For Iris, be careful who you test with and what you ask — this is sensitive subject matter.
Use made-up scenarios, not anyone's real situation, and never record personal details.)*

---

## About the lecture board (the 21 sections)

The FigJam board's **Week 4 row** ("Hosting Three-Tier Architecture Websites") has about 21
sections. Six of them are the step-by-step "how to do this homework" sections — those are the
ones this guide is built from, and I've read them in full:

- **In This Class, This Is How You Launch** (the 14 steps), **Architectural Decision Records**,
  **Design Systems** (Material UI), **Web Servers and Database Servers** (Vercel + Supabase),
  **Platforms for Apps** (app types), and **Dogfooding Claude** (the working method).

The other sections are background on *how to think like an architect* (Layers of Software,
Software Patterns, Business Logic Design, Technical Architecture, "How to Be a 0-to-1
Enterprise Shipper," the cake-and-head-chef framing). You already did that thinking in Weeks 2–3
— it's baked into your `CLAUDE.md` and your four decision records — so you don't need to redo it.
If you'd like, I can read any of those theory sections word-for-word and pull out anything new.

**One idea worth a decision:** the board mentions **Progressive Web Apps** — a web app you can
"Add to Home Screen" that **works offline**. Because Iris keeps your entries **on your own
device**, a PWA fits it really well (your entries could work with no internet at all). It's
optional and would need its own ADR — tell me if you want to look at it.

## How to talk to Claude (same working rhythm as Week 3)

1. Tell Claude your goal in your own words.
2. Give it your saved documents and say: *"Read these first. Tell me when you have what you
   need."*
3. Work on **one piece at a time.** You make each choice.
4. If something's unclear, say: *"Explain that like I'm 5. What do I need to know to decide?"*
5. Check its work — ask: *"How did you decide that? What did you use?"* The answer should come
   from **your documents**, not the internet.
6. When a piece is good, ask Claude to save it as a file and commit it. Keep every version.

**A few golden rules (still true):**
- Save important work as **files in your project**, not just in chat.
- Keep your **secret keys** in Vercel and Supabase — never in your code.
- Ask for an **ADR** whenever you make a big decision — Claude forgets past chats but can always
  re-read a saved ADR.
- A ticket is only **Done** when it works on the **live** app, not just on your computer.

---

## Where to get unstuck

- **Working sessions this week** — bring your questions (ADRs, Vercel/GitHub/Supabase, launch).
- **Fleety** (Tech Fleet Helper Bot) — knows the whole framework: https://techfleet.network/tal-9000
- **If the Vercel build fails** — copy the build log, give it to Claude, and ask it to **explain
  the problem before it fixes it.**
- **Me (Claude)** — ask me to explain anything in plain words, show where an answer came from, or
  teach you what you need to make a decision.

You've got this. You've already built most of it — now finish it, put it online, and hand it in.
One small step, saved as a file, then the next.
