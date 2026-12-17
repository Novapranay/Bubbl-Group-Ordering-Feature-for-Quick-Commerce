# Project 01 - Problem log (self-audit evidence)

Segment: hostel / college students (IIT Gandhinagar). Platforms: Zomato (what students use) + Blinkit (quick-commerce reference). Zepto added as a second quick-commerce comparison.

All entries below are **self-audit** (the researcher's own sessions), not student-interview evidence. No orders were placed in the browser tests; every cart was cleared.

---

## A. Manual cases (reported by me)

| # | App | Address | Items total | Fees | Grand total | Mark-up | Notes |
|---|---|---|---|---|---|---|---|
| M1 | Zomato | Campus | ₹325 (butter paneer + 2 naan) | Delivery partner ₹229, platform ₹15, GST ₹30 | ~₹600 (~₹650 with tip + Feeding India) | 1.85× (2× with extras) | Fees seen only at checkout. Delivery fee probably distance-based (remote campus). |
| M2 | Blinkit | Home | ₹79 (ice cream + Dark Fantasy) | Delivery ₹35, handling ₹6, high-demand surge ₹30 | ₹150 | 1.9× | Surge is time-dependent. |
| M3 | Blinkit | Home | ₹197 (after adding items for free delivery) | Delivery FREE, handling ₹6 | ₹203 | 1.03× | +₹118 items cost only +₹53. Surge also vanished (threshold or time? unconfirmed). |
| M4 | Blinkit | Home | Vaseline 400 mL ₹279 vs 600 mL ₹340 | - | - | - | **Ruled out:** per-mL price is shown, price ≈ MRP, same as other platforms. |

Insight from M4: for urgent needs, speed beats price ("I can't wait 3 days").

---

## B. Browser tests - 15 Dec 2026 (Indore home addresses)

### Blinkit (location set, checked as guest)

| Category | Cart | Items | Delivery | Handling | Surge | Grand total | Mark-up |
|---|---|---|---|---|---|---|---|
| Packed food | 1× Lay's | ₹20 | ₹25 | ₹2 | - | **₹47** | 2.35× |
| Packed food | 2× Lay's | ₹40 | ₹25 | ₹2 | - | **₹67** | 1.68× |
| Vegetables | Onion 1 kg + spring onion | ₹68 | ₹25 | ₹2 | - | **₹95** | 1.40× |
| Vegetables | + 1 kg onion | ₹114 | FREE (shown as ~~₹12~~) | ₹2 | - | **₹116** | 1.02× |
| Electronics | Wired earphones | ₹129 | FREE | ₹2 | - | **₹131** | 1.02× ("₹370 saved") |
| Frozen | Cornetto | ₹40 | ₹25 | ₹2 | - | **₹67** | 1.68× |

Rule: **₹25 delivery below ₹99, free above ₹99** - visible only by tapping the ⓘ next to "Delivery charge".

### Zepto (logged in)

| Category | Cart | Items | Delivery | Handling | Grand total | Mark-up | "Saved" banner |
|---|---|---|---|---|---|---|---|
| Packed food | 1× Lay's | ₹19 | ₹35 | ₹5 | **₹59** | 3.1× | ₹6 |
| Vegetables | Onion + onion sirka | ₹66 | ₹35 | ₹5 | **₹106** | 1.61× | **₹43** (while paying ₹40 in fees) |
| Vegetables | + 1 more onion | ₹106 | FREE | ₹5 | **₹111** | 1.05× | ₹117 |
| Electronics | Wired earphones | ₹129 | FREE | ₹5 | **₹134** | 1.04× | ₹405 |
| Frozen | Cornetto | ₹39 | ₹35 | ₹5 | **₹79** | 2.03× | ₹1 |

Rule: **₹35 delivery below ₹99, free above ₹99.** Zepto shows "Free above ₹99 (Unlock by adding ₹X more)" inline in the bill, plus a floating "Unlock free delivery - shop for ₹X" banner on every page. After crossing ₹99 a new nudge appears: "Unlock extra ₹50 OFF - shop for ₹93 more".

---

## C. Patterns

1. **The ₹99 cliff.** Both apps: below ₹99 the fees are ₹27 (Blinkit) or ₹40 (Zepto); above ₹99, ₹2–₹5. Small carts pay 1.4×–3.1×; carts over ₹99 pay ~1.03×. Category doesn't matter, only cart value.
2. **Fee rules aren't visible equally.** Blinkit hides the rule behind an ⓘ icon; Zepto states it inline and keeps nudging. Same rule, very different transparency, which makes a natural comparison for the project.
3. **Same cart, different price at different times.** Surge (₹30 in M2) appears only sometimes, so students can't predict the total.
4. **The "savings" framing hides the fees.** "Yay! You saved ₹43" while paying ₹40 in fees; "₹370 saved" against a ₹499 MRP; Blinkit's crossed-out "₹12" delivery when the real charge was ₹25.
5. **Upsell ladders.** Free delivery at ₹99, then "extra ₹50 off" at a higher amount, then coupons that are "Locked: shop for ₹180 more". Each step pushes cart size up, which conflicts with a student's fixed budget.
6. **Food delivery is far worse.** Zomato to campus: ₹274 in fees on ₹325 of food (distance-driven). Quick-commerce fees top out at ~₹40.

## C2. Public complaints on X (details in `x-complaints.md`)

29 posts, May 2024 – Sep 2026, found through web search and news coverage (x.com itself needs a login, so 11 rows are snippet-only and unverified).

| Theme | Posts | Matches self-audit? |
|---|---|---|
| Final bill ≠ what the cart showed; fees revealed late (behind an ⓘ, on the invoice, after paying) | 7 | Yes: Blinkit ⓘ, Zomato paneer |
| Platform / handling fee creep (₹2 → ₹17.58 over ~3 years) | 7 | Context for why prices feel unpredictable |
| App price above offline / MRP / restaurant menu | 5 | Partly (my Vaseline check found no gap) |
| Fee stacking on small orders (e.g. ₹60 item → ₹171.99) | 5 | Yes: the ₹99 cliff |
| Surge / rain fees, GST charged on them | 3 | Yes: ₹30 surge in M2 |
| "Free delivery" / savings / membership messaging not matching the bill | 1 (+2 secondary) | Yes: "saved ₹43" while paying ₹40 in fees |
| Coupons with minimum order value | **0** | Gap: still needs student evidence |

Segment: **no explicit student posts**; 1 recent graduate, 3 working professionals. Student evidence has to come from interviews, bills and Reddit.

## C3. Reddit (8 threads, details in `reddit-complaints.md`)

| Theme | Posts | Strongest example |
|---|---|---|
| Fees appear or change late (after adding an item, at payment, between attempts) | 4 | Surge missing from the bill, then added on the payment page (R4); ₹36 shown, ₹66 charged on retry (R7) |
| Surge fee waived only at ₹499+ (separate from ₹99 free delivery) | 3 | ₹168 items + ₹35 fees (R4) |
| Fee proliferation / new names (processing, convenience, GST on charges) | 3 | ₹197 → ₹258.49 at 00:59 (R8) |
| Tiny orders, huge fees | 2 | ₹9 print → ₹66 (R7) |
| "Savings" banner next to fees | 2 | "SAVING ₹130.36" with a ₹40 processing fee (R3) |
| Same cart, different app | 2 | Blinkit ₹298 vs Zepto ₹381 (R3) |
| Perks at sign-up, then fees | 1 | Hooked by free delivery at ~₹150, fees rose within 6 months (R5) |

Counter-views exist (fees pay riders; late-night delivery is a luxury; still cheaper than others). No explicit student posts; late-night and print-service orders are student-adjacent.

## C4. Combined picture (self-audit + X + Reddit)

1. **The core problem holds across all three sources:** the price shown early isn't the price paid. Fees are revealed late (ⓘ icons, payment page, invoice) or change between attempts.
2. **Thresholds are confusing:** ₹99 for free delivery, ₹499 for no surge, coupons "locked" until higher amounts.
3. **Small and late-night orders, which students make most, are hit hardest.**
4. **Savings messaging masks fees** (seen in the self-audit, on X and on Reddit).
5. **Few people object to fees existing.** They object to surprise. That makes "show the true total early and keep it stable" a stronger solution than fee removal.
6. **Gaps:** no student voices yet; no evidence on coupons with minimum orders. Both need interviews.

## D. Open questions to check with students
- Do students know about the ₹99 rule? Do they deliberately build carts to cross it?
- Do the "saved ₹X" banners feel honest or misleading to them?
- Would seeing the full total (with fees) on the product or restaurant page change what they order?
- On Zomato from campus: does the delivery fee vary by restaurant distance? Is there a Gold or free-delivery option?

## E. Caveats
- One location per app, one time of day (15 Dec 2026). Blinkit checked as guest; logged-in fees may differ.
- Addresses are Indore home addresses, not campus, so treat these as the quick-commerce reference only.
