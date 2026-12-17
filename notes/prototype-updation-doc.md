# Prototype updation doc: Squad Pass (bubbl)

How the Figma prototype changed, from the first plugin (`squad-pass-finish-plugin/manifest.json`) to the last (`squad-pass-v2-plugin/manifest.json`).
Dates: 15–16 Dec 2026. Reference app: a neutral quick-commerce app, "bubbl", with Squad Pass as an add-on. Not Blinkit, Zepto or Swiggy, and the data is synthetic.

---

## 0. The two manifests

| | **First: "Squad Pass – finish build"** | **Last: "Squad Pass – v2 (background squad + images)"** |
|---|---|---|
| id | `squad-pass-finish-build-local` | `squad-pass-v2-local` |
| Network access | none | `images.unsplash.com` only (product photos) |
| Code size | ~216 lines | ~1,040 lines |
| Job | Finish the first prototype: tracking screens and the friend (Aman) flow | Rebuild the flow as background squad mode, add the catalogue, photos, order rules, logo and merged timer bar |
| Re-run safe? | Yes, deletes its own frames | Yes, deletes only nodes it tagged (`pluginData squadV2`) |

Why plugins at all: the Figma connector hit its monthly limit part-way through the build, and the user's plan (Free/Starter) allows only one action per tap and no variables. The design agent therefore wrote local plugins, run in the Figma desktop app.

---

## 1. Starting point (before the first manifest)

Built through the Figma connector, in black and white, Inter font:
- **Design System page:** 9 greyscale styles, 10 text styles, 17 icons.
- **Components:** Toggle, Button, Progress, Bell, Member row, Bill row, Reveal, Timer, Notification, Product card, Smart prompt, Search bar, status and gesture bars.
- **Prototype page:** Screen 0 (squad setup) and A1–A8 (starter, Rahul), wired with animations.
- **Original idea:** a full-screen "waiting for your squad" takeover (A5–A8).

---

## 2. Update 1: the "finish build" plugin (first manifest)

**Added**
- A9 and A10: Rahul's tracking screens.
- The whole friend flow for Aman: B1–B7, plus B3x.
- Links between frames, three flow starting points, and canvas labels.

**Result:** a complete, clickable start-to-finish story. The user ran it successfully.

**Problems the user found when testing it**
1. The food items had no images.
2. The full-screen squad waiting screen took over shopping every time.

---

## 3. Update 2: v2 plugin, first version (background squad + images)

Fixes for both problems above, from the user's feedback.

| Change | Detail |
|---|---|
| **Squad mode in the background** | A slim prompt bar ("Order with your squad? Fees drop if anyone joins · Turn on") replaces the takeover. Tapping "Turn on" keeps you on the same screen. |
| **Floating squad pill** | Variants: Waiting, Toast ("Aman joined · delivery now FREE"), Joined. Tapping it opens a bottom-sheet squad panel (timer, members, bells, true total). |
| **Photos** | Six black-and-white Unsplash photos on the product cards, with a grey fallback showing the product name. |
| **Screen 0** | Added a "Verify with your college email" step. |
| **Tracking** | Added "Bags sealed and labelled by name" and "All squad orders placed together" (nothing is held during the window). |
| **Old flow** | The v1 takeover frames were kept as "Archive". |

---

## 4. Update 3: free shopping, catalogue, rules, logo and names

Changes in the order the user asked for them.

### 4.1 Bigger catalogue
- **29 products in 8 sections:** Tonight's picks, Snacks, Ice creams, Desserts, Drinks, Instant food, Electronics, Essentials (it started with 6 products).
- Electronics: earphones ₹199, USB-C cable ₹149, power bank ₹899, 20 W charger ₹349.
- Category tabs jump to their section; a search results frame for "ice cream".
- All photos are black and white (29 Unsplash photos, each checked as HTTP 200 / JPEG, source recorded in the code).

### 4.2 Order-handling rules (from grill session 2)
| Situation | Rule now shown in the prototype |
|---|---|
| Aman taps **Join** | "Aman joined · shopping…". Fees do **not** change. |
| Aman **adds an item** | "Aman added items · delivery now FREE". |
| Paying | Everyone confirms in the window. Payments go through together when the timer ends. |
| Timer ends, a member hasn't confirmed | The starter chooses **Wait 2 more min** or **Order alone · ₹103**. |
| Starter leaves | Aman becomes the starter ("Rahul left · you're now leading the squad"). |
| Cancel after paying | Caption: "Cancel before packing: small fee · others' prices never change". |
| Item out of stock | Caption: "If an item runs out, it's refunded · your squad order still goes". |
| Members who join but rarely order | No badges and no penalties. |

### 4.3 Free shopping
- New main entry point: **"Free shopping (Rahul)"**. Add any product, in any quantity, with "– n +" counters on every card.
- The browse screen scrolls freely; the squad prompt never blocks it.
- Built using prototype variables where the plan allows them. The plugin checks first and falls back to per-card counters if not.

### 4.4 Logo, name and places
- The user's own logo ("bubbl") replaces the old wordmark. The "u" sits in an inverted bubble and pops once when the app opens. The app name changed from "QuickKart" to **bubbl**.
- All example places use only **Kyzeel, Ijokha, Firpeal, Jurqia** (for example "Kyzeel Hostel, Room 214").

### 4.5 Error fix: rejected link
- Figma rejected a link that pointed a screen back to itself, and stopped the run.
- Now such links are dropped automatically, and any other rejected link is skipped and listed on the canvas instead of stopping the run.

---

## 5. Update 4: sticky bars and the timer redesign (last manifest)

Based on the user's testing: the bar scrolled away, the timer was vague, and updates jumped the list to the top.

| Problem the user saw | What changed |
|---|---|
| Bottom bar and timer scrolled away | Everything except the scrolling list is now **fixed**: status bar, bottom bar, prompt and sheets. |
| Two separate black bars; pill showed no time | **One merged bottom bar.** Before squad mode: "2 in cart · ₹56 · View cart". After Turn on: "**4:59 for friends to join** · ₹56/₹99", with the squad side and the cart side each tapping to their own sheet. |
| Timer and Confirm scrolled away inside the sheets | **Sticky footer** in the cart and the squad panel: timer line, "To pay ₹X", "Confirm my order". Members and the bill scroll above it. |
| "Close window & pay now" was cut off | Short labels: **+5 min** and **Order now**. |
| Timer was vague | Wording: "3:38 for friends to join". Last 60 seconds: the bar inverts (black on white), the time pulses once, and friends with items see "Confirm now · 0:59 left". |
| Story updates jumped the list to the top | Updates now show **only in the bottom bar**, which expands with the news and then shrinks. Frames are exact clones so the scroll position is kept. |
| Plan has no live variables | **Fake ticking:** frames that advance on their own (4:59 → 3:58 → 2:58 → 1:59 → 0:59 → 0:00), one action each. |
| Prompt ✕ linked to its own screen | It goes to a dismissed copy of the screen. |
| Pill said "shopping…" while the panel said FREE | The bar and panel now match on every frame. |

**Main flow (Rahul):** R1 Free shopping → Turn on → S1 4:59 → S2 "Aman joined · shopping…" → S3 → S4 "Aman added items · delivery FREE" → S5 → S6 → S7 0:59 (inverted) → S9 0:00 starter decides → tracking (₹58 as a squad, ₹103 alone).
**Friend (Aman):** G1–G7 → tracking (₹30 as a squad, ₹75 alone).
**Handoff:** H1 "Rahul left" → H2 Aman leads.
**Starting points:** Free shopping (Rahul), 0 · Squad setup, B · Friend (Aman), B · Handoff, Archive.

### Last build fix
- Running update 4 failed with "Grouped nodes must be in the same page as the parent". The "+5 min" button was being created on the Prototype page but grouped on the Design System page. It is now moved to the right page before grouping.

---

## 6. Numbers used in the story (synthetic)

| Item | Value |
|---|---|
| Rahul's items | ₹56 (noodles ₹28 + cold coffee ₹28) |
| Rahul alone | ₹103 (₹56 + delivery ₹25 + small-cart ₹20 + handling ₹2) |
| Rahul, squad order | ₹58 (delivery and small-cart FREE, handling ₹2) |
| Aman's items | ₹28 (banana chips); he pays ₹30 as a squad, ₹75 alone |
| Squad total | ₹84 / ₹99 |
| Saving | ₹45 |

All numbers are story values, not real fees from any company.

---

## 7. Known limits (be honest in the testing note)

1. Free/Starter Figma plan: totals do not follow items you add. The bottom bar and bill show the story numbers. Counters on cards work locally.
2. The timer "ticks" through auto-advancing frames, so timings are scripted.
3. Opening a sheet pauses the countdown (the open sheet is a separate copy of the frame).
4. Tapping the bar during a 2-second news frame or the 0.35-second pulse moves the story one step forward.
5. The old v1 takeover flow is still in the file as "Archive". Delete it if you don't need it.
6. Not wired on purpose: "Place order now" before anyone joins, "Turn on later" after dismissing the prompt.
7. Update 4 (sticky footers, merged bar, fake ticking) ran successfully in Figma; the student confirmed on 16 Dec 2026 that the plugin works. Two behaviours are still worth watching during the student tests: whether the list keeps its scroll position as the timer frames advance, and how the bottom bar animates when a news line appears.

---

## 8. AI-use note (for the disclosure)

The prototype was built with AI help: a design agent wrote the Figma plugins, and I wrote the fixes and ran tests. Every design decision (the Squad Pass idea, fee rules, order rules, timer wording, logo, place names) came from the student's answers. The numbers are synthetic and are not claimed to belong to any company.
