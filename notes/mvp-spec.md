# MVP spec: Squad Pass, "Order with squad"

Platforms: Blinkit and Zepto (designed as a quick-commerce feature). Zomato is mentioned as a future extension.

## 1. Problem it solves
Students ordering small or late-night carts can't predict what they'll pay. Fees appear late, change between screens, and depend on hidden thresholds (₹99 free delivery, ₹499 no surge). The surprise makes them abandon orders or switch apps.

## 2. The idea in one line
Students in the same hostel form a squad (2–6 people) on a shared pass. When one starts ordering, the others are invited to join within 5 minutes; joined orders travel together in one delivery, so delivery and small-cart fees disappear, and everyone sees their true total from the start.

## 3. Who it serves
Hostel or PG students (and flatmates) within 200–300 m of each other who order small carts, often late at night.

## 4. MVP scope

**In the MVP (prototype and test):**
1. Create or join a squad (2–6 members, one hostel or locality)
2. Smart prompt suggesting Squad mode when someone starts shopping
3. "Order with squad" toggle and a 5-minute join window, with an option to extend
4. Squad alert to the other members (who is ordering, never what)
5. Linked carts: each person shops and pays for their own items; orders are batched into one delivery
6. Progress bar: squad combined total + your own true total
7. Price lock: the total shown in the cart is the total charged at payment

**Out of scope (Phase 2, on the next-steps slide):**
- Pass pricing (the cost is split equally; the amount is Phase 2)
- Student-only coupons for repeat orders
- Sharing what you're searching for
- Zomato version
- Final rules for notifications (frequency, quiet hours)

## 5. Rules

### Fees
| Situation | Delivery | Small-cart | Surge | Handling |
|---|---|---|---|---|
| Squad order (2+ members joined) | Free | Free | Free | Normal (₹2–5) |
| Pass member ordering alone | Normal | Normal | Free | Normal |
| Not on the pass | Normal | Normal | Normal | Normal |

- A squad order is fee-free even if the combined total is under ₹99 (batching already saves the delivery cost).
- The handling fee stays, and is labelled clearly, so "free" never hides a charge.

### Join window
- Opens when a member turns on the toggle. Lasts **5 minutes**.
- The starter can **place the order at any time** (no forced wait), or **extend by 5 minutes** (suggested maximum: 2 extensions, 15 minutes in total).
- Anyone who places an order inside the window joins the same delivery.
- If nobody joins, the order goes at normal prices. **Turning on Squad mode can never make your price higher**, only lower. The only cost is possibly waiting.

### Delivery (updated after the risk review)
- **The join window happens before anyone pays.** Members see who is joining (and can call each other); orders are placed after that. Nothing is packed or held during the window, so the normal ~10-minute delivery cycle is unchanged.
- One rider carries all squad orders. **The squad decides the handover**: one person can collect for everyone at the gate, or each person meets the rider; they coordinate with the rider directly.
- **Each bag is sealed and labelled with its owner's name.**

### Alerts (placeholder rules, to be finalised)
- **Squad alert (to everyone):** sent when the toggle is turned on. "<Name> is ordering from Blinkit. Join in the next X min and your delivery is free."
- At most one automatic follow-up nudge per window.
- Each member can mute squad alerts.

### Ring a friend (personal invite)
- After the squad alert, the starter sees each member with a **bell** icon. Tapping it sends that person a personal alert: "<Name> is inviting you to join their order · X min left."
- Works like re-ringing someone in a WhatsApp group call: the starter can ring again if there's no response.
- Limits so it stays friendly, not spammy (placeholders): up to **3 rings per person per window**, and the bell greys out once the person has joined or declined.
- The recipient can reply with one tap: **Join** / **Not now**. "Not now" tells the starter, so they stop ringing.
- Each member can **mute rings from the squad** or set quiet hours (e.g. exam nights).
- Like the squad alert, a ring shows **who** is inviting, never what they're ordering.

### Price lock
- The total in the cart (with every fee listed) is the total on the payment page.
- If a fee would change (e.g. surge starts), the app shows it **before** payment, with the old and new totals side by side. It never adds a fee on the payment page silently. This fixes the problem behind R4 and R7.

### Risk-review decisions (grill session, 15 Dec 2026)
| Risk | Decision |
|---|---|
| Friends don't want to order at the same time | Accept it. Solo orders work as normal; squad orders are a bonus. Track the share of orders that become squad orders. |
| Fake squads (one person, several accounts) | **Student verification (college email or ID) moves into the MVP**, on the setup screen. |
| Light users paying for heavy users | Equal split, like Spotify Family. Note the churn risk in the write-up. |
| Handover at hostel gates | The squad decides; one person can collect all; bags labelled by name. |
| Squad breaks (cancel / out of stock) | Fees come back, but the new total is shown **before** payment (price lock). |
| Privacy (late-night orders, pressure) | **Squad mode is opt-in only.** Solo ordering stays private. "Not now" and mute stay. |
| Blinkit/Zepto don't deliver to IITGN | Answer with three points: designed for any hostel or PG; batched squads could make remote campuses viable; the Zomato version (Phase 2) splits the ₹229 delivery fee. |
| Tiny squad orders lose money | Squad orders are always fee-free; the pass fee must cover this (pricing risk for Phase 2). |
| Waiting breaks the 10-minute promise | The window is before ordering, so delivery time is unchanged. |
| Friends on different apps | One app per squad. This also pulls friend groups onto one platform. |

### Timer UI (grill session 3, 16 Dec 2026)
| Topic | Decision |
|---|---|
| Where the countdown lives | **One merged sticky bottom bar** replaces the separate pill and cart bar: "Squad 3:38 · ₹84/₹99 · View cart". |
| Wording | "**3:38 for friends to join**" (the timer is the join window). |
| Sheets (squad panel, cart) | **Sticky footer** with the timer, "To pay ₹X" and Confirm; members and bill scroll above it. |
| Starter controls | Keep both, short labels: **+5 min** and **Order now**. |
| Last 60 seconds | The bar inverts (black on white), the time pulses once, and friends with items get "Confirm now · 0:59 left". |
| Figma plan limit | Free/Starter plan: no variables, one action per tap. **Fake the ticking** with auto-advancing frames; totals follow the story numbers. |
| Squad updates | **Only the bottom bar changes** (expands with the news, then shrinks). The list and scroll position never move. |

Tested 16 Dec in Figma: sticky layers work after the fix; the old pill showed no time, the panel timer scrolled away, "Close window & pay now" was cut off, and story beats jumped the list to the top.

### Prototype naming (16 Dec 2026)
- Logo: the student's own "bubbl" wordmark (image.svg) replaces the QuickKart wordmark; the app is called "bubbl". The "u" gets its own "pop" treatment (bubble or raised, black and white only) with a short scale animation when the logo first appears.
- Example hostel/area names: Kyzeel, Ijokha, Firpeal, Jurqia only.

### Order handling (grill session 2, 15 Dec 2026)
| Situation | Rule |
|---|---|
| Member taps **Join** | Means "I'm in", nothing more. Pill/panel show "Aman joined · shopping…". Fees do **not** drop yet. |
| Member **adds an item** | Squad fees drop for everyone ("Aman added items · delivery now FREE"). If he empties his cart, fees come back, shown before payment. |
| **Paying** | Everyone confirms their cart during the window; **payments go through together when the window ends** (or when the starter closes it early). Prices are final at that moment. |
| Window ends, a member has items but hasn't confirmed | **The starter decides:** "Aman hasn't confirmed: wait 2 more min, or order alone (₹X)". |
| The starter leaves after others joined | **The next member becomes the starter** and gets the controls (timer, ring, wait/order). If left alone, they see normal fees before paying. |
| A member often joins but rarely orders | Nothing in the app; friends sort it out. |
| A member cancels **after** the squad has paid | Others' prices stay as paid. The canceller pays a **small cancellation fee**; the platform absorbs the rest (funded by the pass). |
| An item goes out of stock after payment | That item is refunded; the squad order still stands. |

## 6. Screen-by-screen flow (for Figma)

**Screen 0: Squad setup (optional in the test)**
- "Create a squad" / "Join with code"
- Student verification step (college email or ID)
- Squad name, members (2–6), hostel or locality
- Explains the benefit: "Order together, pay no delivery fee."

**Screen 1: Smart prompt (home or search, starter's phone)**
- Trigger: the user searches or adds a first item.
- Banner: "Ordering something? Turn on Squad mode. If anyone joins, your fees drop. (Wait up to 5 min.)"
- Toggle: "Order with squad"

**Squad mode runs in the background (changed after first prototype review)**
- Squad mode must never block shopping. After the user starts scrolling or adds an item, a small, dismissible prompt appears (e.g. a slim bar above the bottom nav: "Order with your squad? Fees drop if anyone joins · Turn on").
- Tapping it turns Squad mode on and **the user keeps browsing on the same screen**. No full-screen takeover.
- A compact **floating squad pill** stays on every shopping screen: "Squad · 3:42 · 1 joined · ₹84/₹99". It updates live (timer, joins, progress).
- Tapping the pill opens the **squad panel** as a bottom sheet (the content of Screen 2 below: timer, progress, member list with bells, true total). Closing it returns to browsing.
- When someone joins, the pill briefly expands ("Aman joined · delivery now FREE") and then shrinks back.

**Screen 2: Squad panel (bottom sheet opened from the pill)**
- Timer: "4:32 left for your squad to join" + **Extend 5 min** + **Place order now**
- Squad progress bar: "Squad total ₹84 / ₹99" with members' names (who has joined)
- Member list with a status per person (Joined / Seen / Not now / No response) and a **🔔 bell** next to each one who hasn't joined, to ring them personally (with a count, e.g. "rung 1 of 3")
- Your true total: items + every fee, with "drops to ₹X if 1 person joins"

**Screen 3: Squad alert (friend's phone, notification)**
- "Rahul is ordering from Blinkit. Join in the next 4 min and your delivery is free."
- Follow-up nudge: "2 of your squad are in. Add anything and pay ₹0 delivery."
- Personal ring (when the starter taps the bell): "Rahul is inviting you to join his order · 3 min left", with **Join** / **Not now** buttons.

**Screen 4: Friend joins (friend's cart)**
- Banner: "You're in Rahul's squad order · 3:10 left"
- Same progress bar; their own true total with "Delivery ~~₹25~~ FREE (Squad)", "Small cart FREE"

**Screen 5: Bill details (anyone in the squad)**
- Item total, Delivery ~~₹25~~ FREE (Squad), Small-cart FREE, Surge FREE, Handling ₹2
- "This is your final price" (price-lock label)
- Pay button shows the same amount as the cart

**Screen 6: Tracking**
- "Squad delivery · 3 drops within 300 m · arriving in ~14 min"
- Savings shown honestly: "You saved ₹27 in fees by ordering with your squad"

## 7. Edge cases
| Case | Behaviour |
|---|---|
| Nobody joins | Order at normal fees (pass members still skip surge) |
| A member joins, then leaves the window | Their cart stays theirs; the squad discount applies if 2+ orders are placed |
| An item goes out of stock | Handled per person; doesn't affect others |
| A member is outside 300 m | Can't join this squad delivery; sees a message why |
| Surge starts during the window | Squad orders stay surge-free; solo orders see the change **before** payment |

## 8. Why it should work (evidence links)
- Fees appearing late or changing between screens → price lock + true total (Reddit R4, R7; X themes 1 and 4; Blinkit ⓘ in the self-audit)
- Small and late-night orders hit hardest → squads combine small carts (self-audit ₹99 cliff; Reddit R5, R7, R8)
- Thresholds are confusing (₹99 and ₹499) → one progress bar for the squad
- Memberships that don't remove fees anger users (X #29) → fees removed are stated explicitly
- Perks then fees break trust (Reddit R5) → the pass is a lasting reason to return, not an onboarding offer

## 9. Assumptions to validate
- Students already order at the same times as their roommates or hostel friends (form responses)
- Students would wait up to 5 minutes to save ₹25–40
- Students are comfortable with friends seeing that they're ordering
- Personal rings feel like a friendly invite, not pressure (watch testers' reactions to being rung 2–3 times)
- Batching 3–4 drops within 300 m keeps delivery under ~15 minutes
