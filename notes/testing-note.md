# 3. Testing note (draft, 1 page)

**What was tested:** the clickable Figma prototype of Squad Pass (an add-on to a quick-commerce shop called bubbl), in person, on the author's laptop. Testers think aloud while doing short tasks; the author observes and takes notes.
**Evidence label:** **[Interview observation]**, notes written by the author from the session. Testers are not named (T1, T2, T3).
**Status:** results for all **three testers (T1, T2, T3)** are in.

## Results by task (T1)

| Task | What happened | Finding |
|---|---|---|
| 1. Add an ice cream and earphones | T1 added the items without help. He had trouble spotting the electronics item at first, then scrolled through the categories and found it. | **Works, minor.** Electronics was not easy to spot on first scroll. T1 solved it with the category tabs. |
| 2. Check the total | After a cold coffee was already in the cart, T1 added wired earphones and the **total did not update**. | **Problem (prototype limit).** The cart total and fees do not follow what the tester adds. See "Why", below. |
| 3. Find the squad option | The note says there was no squad option in the prototype for this task. | **Not assessed.** Whether students notice the squad prompt on their own is still untested. |
| 4. Read the timer | T1 found the timer good. The author told him the timers are screenshots (frames that advance on their own), so the prototype is not a real clock. | **Clear.** Note: the author explained the timer, so this is not a first-impression result. |
| 5. A friend joins | No problems. | **Clear.** |
| 6. Timer ends | T1 understood he could order on his own when the timer ends. | **Clear.** |
| After-task question: a friend joins but never orders | T1 had no worry about it. | **No concern raised** (one person). |

## Results (T2)

T2's session was **smoother** than T1's.
- He ordered **only two items**, so the total problem seen with T1 did not come up.
- Aman had not joined yet, and **T2 waited for him**. When Aman joined, T2 **paid less**, which is the outcome the feature is meant to show.
- **T2 noticed the squad prompt on his own**, without being pointed to it. This is the one result so far on task 3 (finding the squad option).
- **Asked what he'd do if a friend joined but never ordered**, T2 said he can wait for some time, but if the friend doesn't order, he would order individually. This matches the "Order alone" choice built into the prototype.
- T2's feedback was good.

**How to read it:** the friend joining is scripted to happen after a few seconds, so this shows T2 understood what he was waiting for and why the price dropped, but **not** how long a real student would wait. T2's wait lasted seconds in the prototype.

## Results (T3)

T3's session was similar to T2's.
- She **kept adding items**, and only **at the end** realised she could order as a squad. Then she turned squad ordering on.
- She **rang her best friend twice** with the bell. The friend did not join, so **she ordered individually.** This is the first test of the ring-a-friend bell, and it ended the way the design intends: no join, so she ordered alone.

**How to read it:** the squad option reached T3 **late**, after several items were already in her cart. T2 noticed it right away, so discovery varied between testers.

## Patterns across the three testers

| Pattern | T1 | T2 | T3 |
|---|---|---|---|
| Added items without help | Yes (electronics hard to spot at first) | Yes | Yes |
| Noticed the squad option | Not tested | On his own, right away | Late, near the end |
| Understood the timer / waiting | Yes (told it was scripted) | Yes | Not recorded |
| Friend didn't order or didn't join | No worry | Wait a while, then order alone | Rang twice, then ordered alone |
| Hit the "total didn't update" problem | Yes | No (two items only) | Not recorded |

**What the three sessions suggest (small sample, peers):**
1. **Nobody was blocked or confused by a friend not joining.** Both T2 and T3 fell back to ordering alone, which is the designed fallback, so the "Order alone" path matters.
2. **The squad option can be found late.** T3 saw it only at the end, so the prompt may need to appear earlier or more clearly.
3. **The prototype total problem is real** (T1), and it is a known limit.

## Why the total did not update
The prototype is built on a free Figma plan, which allows only one action per tap and no stored values. So the cart total and fees show fixed story numbers (₹56 → ₹58 as a squad) instead of recalculating. This was known before the test; the test shows that a tester **notices** it, and it breaks the "true total" promise at the moment it matters.

## What I decided
1. **Totals stay scripted, and I state it as a limit.** A live total needs Figma variables, which the free plan doesn't allow (the free Figma Education plan for verified students would). I chose not to rebuild for this: the note and the slides say clearly that cart totals and fees in the prototype are scripted story numbers, not calculated.
2. **Squad prompt timing: reported as a finding, not changed.** T3 noticed the squad option only after filling her cart, while T2 saw it at once. I left the prototype as it is and record it as a finding. Next step for a future version: show the squad option earlier, and test whether more testers notice it unaided.
3. **Not changed:** electronics placement. Low priority: T1 found it unaided with the category tabs. Revisit if T2 or T3 have the same trouble.

## What this test does not tell us
- **Three testers, all peers,** so this shows usability problems, not whether students would adopt it.
- **Squad discovery (task 3):** not tested with T1; T2 noticed the prompt right away; T3 found it late. Discovery is the least settled part.
- **The timer was explained** to T1, so its clarity at first sight is unknown.
- **Real waiting time is untested.** T2 waited a few scripted seconds, not minutes. Whether students wait for friends in real life is still an assumption.
- **"A friend joins but doesn't order"** drew no concern from T1 and "wait a while, then order alone" from T2. T3 hit the nearby case of a friend who never joined. How long "a while" is was not asked.
