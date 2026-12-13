# Copy changes: live site vs PR #4

"Current (live)" is `main` today, served at speakfolio.kentrologia.com (tag `site-before-4`). "New" is this branch. Text is quoted exactly as it appears in the HTML; headings are written in the case they have in the HTML (the page shows them in capitals).

Only `index.html` and `support.html` change. Privacy, Terms and Delete account read the same as live.

Screenshots, full page in light mode: [live desktop](review/live-desktop.png) · [new desktop](review/new-desktop.png) · [live mobile](review/live-mobile.png) · [new mobile](review/new-mobile.png).

To undo after merging, see [REVERT.md](REVERT.md). The undo button is in GitHub Actions, not on the public page.

## Summary

| Group | What | Why |
|---|---|---|
| Changed because it was false | Waitlist forms, "Beta Access Open", the waitlist count | The app is live on both stores. |
| | Founding 100 offer, "51 of 100 spots claimed" | No such offer in the app; the count was not real. |
| | "143 documented wins", "Most users capture 2-3 wins per week", "100+ entries by review season" | Invented numbers; twice a week for six months is about 50, not 100+. |
| | "$10,000. That's what you left on the table", "One raise negotiation pays for a decade" | Cannot be backed up. |
| | "Runs quietly in the background", "Every shipped project is captured" | The app saves only what you record. |
| | "Situation, Task, Action, Result", "STAR structuring" | Entries are title, summary, context, action, result, impact and skills. |
| | "Done in 12 minutes, not 12 hours", "Self-Eval in 10 Minutes", "State-of-the-art" | Never measured; cannot be checked. |
| | Free plan "5 voice captures per month", "30-day history", "30 days free", "No auto-billing" | Recording is unlimited on Free; the limit is 5 AI outputs a month; there is no trial; Pro renews until cancelled. |
| | The before/after "after" text ("Led", "Q2", "critical") | It added things the speaker never said. |
| New claims | Google Play badge and "Is SpeakFolio on Android?" | The app is on Google Play. |
| | "What you can generate": six outputs, named as in the app | `OUTPUT_TYPE_INFO` in the app. |
| | Pro: "PDF and Word export" and "Career goal and weekly coach brief" | All Pro-only in the app (`ExportSheet.tsx`, `career-goal.tsx`, `use-coach-insight.ts`). The wording is the app's own "Career goal and coach brief" (cancel screen); in Settings they are the "Career Goal" and "Career Assistant" rows. |
| | "Not used to train AI models", "We never sell your data", "encrypted connections" | Same statements as privacy.html on this branch. |
| | "US prices. The App Store or Google Play shows your local price." | Store pricing works this way. |
| For Ero to decide | The six outputs | You asked for "over six"; the app has exactly six. If you mean more, the app's list comes first. |
| | "Career goal and weekly coach brief" in the Pro list | The brief comes on Sundays, once you have 3 entries, and is built from that week's recordings, so a new Pro user does not see it on day one. Keep, reword or drop. |
| | Free plan "5 AI-generated outputs a month" | True today. If the cap changes with the refinement-cap PRs (#244/#245), this line and `scripts/check.sh` change with it. |
| | New page title, search description and "Your next win is today" band | Wording and tone only; nothing factual. |
| | Product Hunt "Featured" badge removed | Put it back if you want it; it was not false. |

## What a live visitor sees today

The live page is built for both modes. Its config has `launched: true`, and a script then changes the page as it loads:

- the waitlist forms in the hero, mid-page band and footer are hidden and an App Store button shows instead (iPhone only; there is no Google Play button);
- the separate waitlist section, with its "0 professionals on the waitlist" count, is hidden;
- buttons are relabelled: "Join Waitlist" becomes "Download Free", "Start Free", "Start Free Trial" or "Get Annual Plan", and links go to the App Store.

The "Current (live)" column quotes the HTML source, so it still shows the waitlist text. Use [review/live-desktop.png](review/live-desktop.png) for exactly what a visitor sees. Text the script does not touch, such as "Beta Access Open", the Founding 100 offer and "143 documented wins", is visible on the live page.

## Hidden FAQ

The new FAQ has 8 questions in the HTML but shows 7. "Is there a web version?" (with a "sign in on the web" link) and the "Sign in on the web" links in the menu, hero, final call to action and footer stay hidden until `SPEAKFOLIO_CONFIG.hubOpen` is set to `true` in `index.html`, when the web Hub opens to the public.

## Page order

| Current (live) | New |
|---|---|
| 1. Hero | 1. Hero |
| 2. Marquee | 2. Marquee |
| 3. "You did the work" intro | 3. "You did the work" intro (rewritten) |
| 4. Problem cards ("The quiet dread you know too well") | 4. Problem cards (rewritten) |
| 5. "What changes when you stop forgetting" | 5. "What changes when you stop forgetting" (rewritten) |
| 6. How it works (four steps) | 6. How it works (four steps, rewritten) |
| (none) | 7. What you can generate: all six outputs **(new)** |
| 7. "$10,000" band with a waitlist form | 9. "Your next win is today" band with store badges |
| 8. Before/after ("From Scrambling to Prepared") | 8. Before/after ("30 seconds in. Review-ready out.") |
| 9. Pricing with the Founding 100 offer | 10. Pricing (Free, Pro monthly, Pro annual) |
| 10. Waitlist section | (removed) |
| 11. FAQ (5 questions) | 11. FAQ (7 questions shown, 1 hidden) |
| 12. Final CTA and footer | 12. Final CTA and footer |

## Page title and search description

| | Current (live) | New |
|---|---|---|
| Title | SpeakFolio \| Career Documentation for Professionals | SpeakFolio \| Your work wins, ready for review |
| Description | Capture your wins automatically. Walk into your next review with proof, not panic. | Record a 30-second voice note when something goes well. SpeakFolio turns it into review-ready proof. Free on iPhone and Android. |

## Navigation

| Current (live) | New |
|---|---|
| How It Works · Features · Pricing | How It Works · What You Get · Pricing |
| Button: Start Free | Button: Get the App |
| Phone menu: How It Works · Features · Pricing · Join Waitlist | Phone menu: How It Works · What You Get · Pricing · Get the App (plus "Sign in on the web", hidden until the web Hub opens) |

## Hero

| Current (live) | New |
|---|---|
| Tag: Beta Access Open | Tag: On iPhone and Android |
| Stop / Scrambling / Start Getting Recognized | Same |
| Your accomplishments disappear the moment they happen. SpeakFolio captures them automatically, so when review season hits, you're prepared with proof, not panic. | When something goes well at work, record a 30-second voice note. SpeakFolio turns it into a dated, review-ready record of what you did, so review season starts with proof, not panic. |
| Email box and "Join Waitlist" button; "See How It Works" button | App Store and Google Play badges |
| No credit card required. Free plan available. | Free to download. Free plan, no card needed. |
| Product Hunt "Featured" badge | (removed) |

## Marquee

| Current (live) | New |
|---|---|
| Your Voice • Your Wins • Your Story • Self-Eval in 10 Minutes • Never Forget a Win • Review-Ready Proof • Career Documentation | Your Voice • Your Wins • Your Story • Never Forget a Win • Review-Ready Proof • Career Documentation |

## Intro: "You did the work"

| Current (live) | New |
|---|---|
| You did the work. You deserve the credit. | Same |
| You shouldn't have to choose between doing your job and documenting it. SpeakFolio runs quietly in the background, capturing what you accomplish as it happens, then organizes it so you can walk into any review or negotiation with receipts already written. No more relying on a manager who "meant to write that down." | You shouldn't have to choose between doing your job and documenting it. When something goes well, tap record and talk for 30 seconds. SpeakFolio writes it up as a dated entry and keeps it organized, so you can walk into any review or negotiation with receipts already written. No more relying on a manager who "meant to write that down." |
| See How It Works | See how it works |

Why: the app does not run in the background; you record each win yourself.

## Problem: "The quiet dread you know too well"

| Current (live) | New |
|---|---|
| Sound Familiar? / The quiet dread you know too well | Same |
| **The Blank Page Panic.** It's 11 PM. Your self-eval is due. Your stomach knots as you stare at the empty doc. You crushed it this quarter, but the details are gone. You write three vague bullets while your coworker submits a novel. | Same |
| **The Brag Doc Graveyard.** You started a Google Doc in January. Added two items. Never opened it again. It sits there, a monument to good intentions. Six months of achievements vanish into the blur of "staying busy." | You started a doc in January. Added two items. Never opened it again. *(rest the same)* |
| **The Promotion That Wasn't.** They got promoted. You had the work. They were louder. They had the stories, the narrative you couldn't articulate. Watching someone else get the role you earned is worse than playing the game. | They got promoted. You had the work. They had the stories, the narrative you couldn't put into words when it counted. Watching someone else get the role you earned is worse than playing the game. |
| **Take Control.** 143 documented wins. All real. All with dates and details and impact. Button: Start Capturing (went to the waitlist) | **Take control.** Every win you record, with the date, what you did and what it changed. Written down while you still remember it. Button: Get the app |

Why: "143 documented wins" was a made-up count. "Google Doc" is another company's product name; "doc" says the same thing.

## What changes when you stop forgetting

| Current (live) | New |
|---|---|
| **01 The Anxiety Disappears.** Stop waking up at 3 AM trying to remember what you accomplished. Every shipped project is captured. When review time comes, you're picking hits, not excavating memory. | Stop waking up at 3 AM trying to remember what you accomplished. Every win you record is saved with its date. When review time comes, you're picking hits, not excavating memory. |
| **02 You Become the Person with Receipts.** SpeakFolio hands you a timeline of what you built and solved. You're not starting from zero. You're the person who walks in prepared while everyone else scrambles. | SpeakFolio keeps a dated history of what you built and solved, grouped by project. You're not starting from zero. You're the person who walks in prepared while everyone else scrambles. |
| **03 Advocate Without the Cringe.** You don't need to be louder. You need better evidence. SpeakFolio gives you the specific stories and metrics so you can advocate with facts, not fluff. | You don't need to be louder. You need better evidence. SpeakFolio keeps the specific stories, and the numbers you mention, so you can advocate with facts, not fluff. |
| **04 30 Seconds That Compound.** Tap one button. Talk for 30 seconds. By the time you park, it's documented. Do this twice a week and you'll have 100+ entries by review season. | Tap record. Talk for 30 seconds. SpeakFolio writes it up for you. Two notes a week is about 50 entries in six months. |
| **05 Messy Thoughts, Polished.** State-of-the-art language processing extracts the who, what, and impact you'd forget. Like having a professional writer following you, but it's just your phone. | SpeakFolio's AI pulls out the context, what you did, the result and the skills it shows. Like having a professional writer following you around, but it's just your phone. |
| Start Building Your Record (went to the waitlist) | Start building your record (goes to the download badges) |

Why: the app only captures what you record ("every shipped project" was not true); it keeps numbers you say but does not invent metrics; "100+ entries" did not add up for twice a week; "state-of-the-art" cannot be checked.

## How it works

| Current (live) | New |
|---|---|
| Talk like you're telling a friend. We handle the rest. | Talk like you're telling a friend. SpeakFolio handles the rest. |
| No typing. No templates. No context-switching required. Just 30 seconds when the win is fresh. Button: Join the Waitlist | No typing. No templates. Just 30 seconds when the win is fresh. Button: Get the app |
| **01 Capture The Moment.** You just shipped something. Talk into your phone for 30 seconds like you're telling a friend. Don't worry about structure or wording. Just talk. | **01 Capture the moment.** You just shipped something. Open SpeakFolio, tap record and talk for 30 seconds like you're telling a friend. Don't worry about structure or wording. Just talk. |
| **02 Watch It Transform.** SpeakFolio extracts the story: Situation, Task, Action, Result. Your messy rambling becomes a polished entry with metrics and impact you'd undersell. | **02 Watch it take shape.** SpeakFolio transcribes your note and writes it up as an entry: a title, a short summary, the context, what you did, the result and the skills it shows. Numbers you mention are carried into the entry, and you can edit anything it gets wrong. |
| **03 Build Your Library.** Each entry gets tagged. Week by week, your library grows. That leadership example for your promo packet? Already there. Searchable. Safe. | **03 Build your library.** Entries are tagged by skill and grouped by project. Week by week, your library grows. That leadership example for your promo packet? Already there, and searchable. |
| **04 Walk In Prepared.** Review season? Tap "Generate." Your voice memos become a comprehensive self-evaluation. Copy/paste into HR systems. Done in 12 minutes, not 12 hours. | **04 Walk in prepared.** Review season? Pick what you need, choose a time range, a project or specific entries, and tap Generate. Edit the draft, copy it, or export it to share. |

Why: entries are not written in a STAR format (the app saves title, summary, context, action, result, impact and skills); "12 minutes, not 12 hours" was not measured. On phones the live page hid the heading of this section; the new one shows it.

## What you can generate (new section)

| Current (live) | New |
|---|---|
| (No such section. "Review generation" was a line in the Pro price card.) | **What you can generate / Six documents from the same notes.** Record once. When the moment comes, pick the document you need and SpeakFolio builds it from your own entries. Edit it, copy it, or export it. |
| | **Performance Review.** A self-assessment for your annual or mid-year review: a summary, your key accomplishments, the skills you showed and what's next. |
| | **Handover Document.** Moving off a project or role? Hand over the current state, key decisions, open items, contacts and resources in one document. |
| | **Resume Bullets.** Your accomplishments as polished, achievement-first bullets, ready for your resume or LinkedIn. |
| | **Promotion Case.** A structured case for your next promotion: impact delivered, leadership evidence, project outcomes and growth, built from your logged work. |
| | **Interview Prep.** Your strongest stories for an upcoming interview, mapped to the competencies they show, with notes on gaps to prepare. Add the role to focus it. |
| | **Salary Brief.** A one-page brief for a pay conversation: what you delivered, its impact and how your scope grew. Add your own benchmark notes; SpeakFolio doesn't invent market figures. |
| | Not used to train AI models · We never sell your data · Export entries, delete your account |

Names match the app (`frontend/lib/types/output.ts`, `OUTPUT_TYPE_INFO`). Each description follows that output's sections in the app and its prompt in `supabase/functions/generate-output/index.ts` (the Salary Brief prompt forbids invented salary figures; Interview Prep takes an optional target role).

## Mid-page band

| Current (live) | New |
|---|---|
| $10,000. That's what you left on the table last year. | Your next win is today. |
| The raise you didn't negotiate for because you couldn't prove you deserved it. Every win you don't capture today is ammunition you won't have tomorrow. | Record it in 30 seconds while it's fresh. It will be there when review season comes. |
| Email box and "Join Waitlist" | App Store and Google Play badges |
| Career insurance. Less than your morning coffee. | (removed) |

Why: the $10,000 figure cannot be backed up.

## Before / after

| Current (live) | New |
|---|---|
| See the Difference / From Scrambling to Prepared | See the difference / 30 seconds in. Review-ready out. |
| What you say (30 seconds): the same client-call quote | What you say: the same quote |
| ▸ Led client analysis identifying three critical supply chain bottlenecks previously unknown to stakeholder team. | ▸ Contributed to a client analysis that identified three supply chain bottlenecks the client had not been aware of. |
| ▸ Delivered insights that prompted client to request expanded scope for Q2 engagement. | ▸ Client responded positively and asked for a follow-up deep dive next month. |
| ▸ Potential pipeline expansion: follow-up deep dive scheduled, signaling increased account value. | ▸ Possible expansion into a larger engagement. |
| Your data stays yours · 30 seconds in, review-ready out · Built for professionals in tech, consulting, and operations | Illustrative example. Your entries come from your own words. |

Why: the old "after" added things the speaker never said ("Led", "Q2", "critical").

Where the three trust lines went: "Your data stays yours" is now the trust row under "What you can generate" ("Not used to train AI models · We never sell your data · Export entries, delete your account"), "30 seconds in, review-ready out" is now this section's heading, and "Built for professionals in tech, consulting, and operations" was dropped. Screenshots: [live desktop](review/live-desktop.png) · [new desktop](review/new-desktop.png).

## Pricing

| Current (live) | New |
|---|---|
| Simple Pricing. Serious Value. / One raise negotiation pays for a decade. Pick the plan that fits. | Simple pricing / Start free. Upgrade in the app when you want unlimited outputs. |
| **Free $0/month:** 5 voice captures per month · Basic STAR structuring · 30-day history · Export to text · Join Waitlist | **Free $0:** Unlimited voice recordings · Entries organized by project and skill · 5 AI-generated outputs a month · Text export · Get the app |
| **Pro Monthly $9.99/month (Most Popular):** Unlimited voice captures · Advanced STAR structuring with metrics · Unlimited history · Export to PDF, Word, and text · Project tagging and search · Review generation · Join Waitlist · 30 days free. Cancel anytime. | **Pro monthly $9.99/month:** Everything in Free · Unlimited AI-generated outputs · PDF and Word export · Career goal and weekly coach brief · Get the app |
| **Pro Annual $79.99/year (Best Value):** $6.67/mo - save 33% vs monthly · Everything in Pro, billed annually · (same list) · Join Waitlist · Pay once. Save $39.89 per year. | **Pro annual $79.99/year (Save 33%):** About $6.67 a month, $39.89 less than 12 months of monthly · Everything in Pro monthly · One payment a year · Get the app |
| **Founding 100:** 51 of 100 spots claimed · $49.99 one-time · Lifetime Pro access... · Claim Your Spot · This offer closes permanently when 100 spots are claimed. | (removed) |
| (none) | App Store and Google Play badges |
| (none) | US prices. The App Store or Google Play shows your local price. Pro is billed by your store and renews until you cancel in your store's subscription settings. |

Why: the live Free plan limits (5 captures, 30-day history) and the free trial are not how the app works; recordings are unlimited and the limit is 5 outputs a month. The Founding offer and its count are gone. "Advanced insights" was dropped from Pro: the app's paywall lists it, but there is no feature by that name to point to.

## FAQ

| Current (live) | New |
|---|---|
| **I've tried brag docs before. They never stick. Why would this be different?** Brag docs fail because writing about yourself mid-flow feels awkward and performative. You're not going to stop what you're doing to type out accomplishments. SpeakFolio uses voice. 30 seconds of talking while the win is fresh, like you're telling a friend. No typing, no friction, no discipline required. That's why it actually sticks. | Same question. Brag docs fail because writing about yourself mid-flow feels awkward and performative. You're not going to stop what you're doing to type out accomplishments. SpeakFolio uses voice: 30 seconds of talking while the win is fresh, like you're telling a friend. No typing, no template to fill in. |
| **I genuinely don't have time to document my work.** 30 seconds per win. That's it. Most users capture 2-3 wins per week in under 5 minutes total. The ROI is hours saved during review season, and the raises you'll actually negotiate for because you can prove what you did. | Same question. 30 seconds per win. That's it. Talk, don't type. The time comes back at review season, when the record is already written. |
| **I don't want to sound like a bragger.** Neither do we. SpeakFolio structures your wins as professional documentation, not self-promotion. Factual: here's what happened, here's the outcome, here's who benefited. You're not bragging; you're keeping receipts. There's a difference. | **I don't want to sound like I'm bragging.** Neither do we. SpeakFolio writes your wins as professional documentation, not self-promotion: what happened, what you did, what changed. You're not bragging; you're keeping receipts. There's a difference. |
| (none) | **What can SpeakFolio make from my notes?** Six documents: Performance Review, Handover Document, Resume Bullets, Promotion Case, Interview Prep and Salary Brief. Each one is built from the entries you choose, by time range, project or hand-picked entries, and you can edit it before you copy or export it. The Free plan includes 5 of these a month. |
| (none) | **Is SpeakFolio on Android?** Yes. SpeakFolio is on the App Store for iPhone and on Google Play for Android. Download it free from either store. |
| **What happens after the free trial?** You choose. Free plan (limited captures), Pro monthly ($9.99/month), or Pro annual ($79.99/year, save 33%). All Pro features are the same; annual just saves you $39.89. No surprise charges. No auto-billing. Cancel anytime. One successful raise negotiation pays for a decade. | **What do Free and Pro include?** Free stays free: unlimited voice recordings and 5 AI-generated outputs a month. Pro is US$9.99 a month or US$79.99 a year and adds unlimited outputs, PDF and Word export, and a career goal with a weekly coach brief. Pro is billed by the App Store or Google Play in your local currency and renews until you cancel in your store's subscription settings. See the Terms. |
| **Is my data private?** 100%. Your career documentation is yours. We don't sell your data. We don't train models on your wins. Export everything anytime. Delete everything with one click. Your proof, your control. | **Is my data private?** Your entries are yours. We don't sell your data, and your content is not used to train AI models. Data travels over encrypted connections. You can export your entries, and you can delete your account in the app, or by email if you no longer have it (see Delete account). Details are in the Privacy Policy. |
| (none) | **Is there a web version?** Hidden until the web Hub opens to the public (see "Hidden FAQ"). |

Why: "Most users capture 2-3 wins per week" was an invented statistic; there is no free trial and subscriptions do renew ("No auto-billing" was wrong); deletion is not one click.

## Final call to action and footer

| Current (live) | New |
|---|---|
| Your next review is closer than you think. | Same |
| Will you scramble again at 11 PM? Or will you walk in with 143 documented wins and watch everyone else panic? | Will you scramble again at 11 PM, or walk in with every win already written? |
| Email box and "Join Waitlist" | App Store and Google Play badges |
| No setup marathon. Just 30 seconds. | Same |
| Product: Pricing · Enterprise | Product: iPhone app · Android app · Pricing · Teams and enterprise (plus "Sign in on the web", hidden until the Hub opens) |
| Connect, Legal, Help columns; "2026 SpeakFolio™"; "Your voice, your wins, your story." | Same ("© 2026 SpeakFolio™") |

## Support page (support.html)

| Current (live) | New |
|---|---|
| Subscriptions are managed through Apple. Open Settings on your iPhone, tap your name, then Subscriptions, then Speakfolio, then Cancel. You'll have access until the end of your billing period. | Subscriptions are managed by the store you subscribed through. On iPhone: open Settings, tap your name, then Subscriptions, then Speakfolio, then Cancel. On Android: open the Google Play Store app, tap your profile icon, then Payments & subscriptions, then Subscriptions, then Speakfolio, then Cancel subscription. You'll have access until the end of your billing period. |
| Make sure Speakfolio has microphone permission: iPhone Settings > Speakfolio > toggle Microphone on. If it persists, force-close the app and reopen. Still having trouble? Email hello@kentrologia.com with your device model and iOS version. | Make sure Speakfolio has microphone permission. On iPhone: Settings > Speakfolio > toggle Microphone on. On Android: Settings > Apps > Speakfolio > Permissions > Microphone > Allow. If it persists, force-close the app and reopen. Still having trouble? Email hello@kentrologia.com with your device model and iOS or Android version. |

## Removed

- Every waitlist form, the waitlist count ("0 professionals on the waitlist"), "Join Waitlist", "Get Early Access", "Beta Access Open" and "You're on the list!".
- The Founding 100 offer and "51 of 100 spots claimed".
- "143 documented wins" (twice), "Most users capture 2-3 wins per week", "100+ entries by review season".
- The "$10,000. That's what you left on the table last year." band, "One raise negotiation pays for a decade", "Career insurance. Less than your morning coffee."
- "Situation, Task, Action, Result" and "STAR structuring".
- "Runs quietly in the background", "Every shipped project is captured", "State-of-the-art language processing", "Done in 12 minutes, not 12 hours", "Self-Eval in 10 Minutes".
- Wrong pricing terms: "30 days free", "No auto-billing", "5 voice captures per month", "30-day history".
- The Product Hunt badge and the three trust lines under the before/after example (two of them moved; see "Before / after").

## Added

- App Store and Google Play badges in the hero, the mid-page band, pricing and the footer (Android was missing on the live site).
- "What you can generate": all six outputs, named as in the app.
- FAQ: "What can SpeakFolio make from my notes?" and "Is SpeakFolio on Android?".
- Pricing note: US prices, local price in the store, renews until cancelled.
- Android steps on the Support page.
- A hidden "Sign in on the web" link, switched on later with one config flag when the web Hub opens.
- A "Restore previous site" button in GitHub Actions, not on the public page (see [REVERT.md](REVERT.md)).

## Screenshots

Full-page captures from headless Chromium in light mode, taken 2026-12-12. Desktop is 1440 px wide; mobile is 390 px wide at 2x.

| | Current (live) | New |
|---|---|---|
| Desktop | [review/live-desktop.png](review/live-desktop.png) | [review/new-desktop.png](review/new-desktop.png) |
| Mobile | [review/live-mobile.png](review/live-mobile.png) | [review/new-mobile.png](review/new-mobile.png) |

Neither page scrolls sideways at either width, and neither throws a page error.
