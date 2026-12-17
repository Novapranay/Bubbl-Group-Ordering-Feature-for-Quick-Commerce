# 2. Solution rationale

## The problem we are solving
A student can't tell what an order will cost until the last screen, and small orders pay the most in fees. I saw a ₹20 item cost ₹47 in total on Blinkit, and a ₹19 item cost ₹59 on Zepto. Over ₹99 the extra cost nearly disappears. Students told me, in my survey, that they react by adding more items, switching apps or leaving the order. (Details in the problem brief.)

## Five options I looked at
Ratings are my own judgement, based on the evidence I collected. A darker cell means a better fit.

| Option | Fixes the problem | Evidence behind it | Easy to build | Low risk | Decision |
|---|---|---|---|---|---|
| **A. Show the true total early** | Medium | Strong | Strong | Strong | **Kept**, inside the squad bar |
| **B. Progress bar to the free-delivery limit** | Medium | Strong | Strong | Medium | **Kept**, as the bar that shows the squad total |
| **C. Coupon check (are you eligible?)** | Weak | Weak | Medium | Strong | **Later**, as a reward in the student pass |
| **D. Group cart with friends (Squad Pass)** | Strong | Medium | Weak | Medium | **Chosen** |
| **E. Compare prices across apps** | Weak | Medium | Medium | Weak | **Dropped** |

**Why each one landed where it did**
- **A and B** are cheap and have the strongest evidence (late fees, the ₹99 rule). But showing the price doesn't lower it. A student with a ₹30 order still pays the delivery fee. And a bar that says "add ₹60 more" asks a student on a fixed budget to spend more. I combined A and B into one bar inside the squad idea instead of building them alone.
- **C** has little evidence behind it. None of the 29 posts on X and 8 Reddit threads complained about coupon minimums, and my own checks didn't find the problem. It does fit later: student coupons based on how often someone orders, as a reward for coming back.
- **D** is the only option that removes the fees themselves for small orders, because friends' orders go out in one delivery. My survey (5 students) found that all 5 had combined an order with a friend in the last month. It is the hardest to build, and I list the risks below.
- **E** would send students to a competing app, takes more of their time, and doesn't solve the fee problem. I dropped it.

## What Squad Pass is
Students in the same hostel (2–6 friends) form a squad. When one starts ordering, the others get a message that this friend is ordering (never what). They have **5 minutes** to join. Everyone shops and pays for their own items, and the orders go out in one delivery. When a friend has added items, **delivery and small-order fees are free for the whole squad**. Handling stays, and is labelled, so "free" never hides a charge. A progress bar shows the squad total, and the price you see is the price you pay.

If nobody joins, the order goes out at the normal price. **Turning on squad mode can never raise your price.** The most it can cost is some waiting.

## What is in the first version
- Create or join a squad of 2–6 people in the same hostel
- A message that suggests ordering with the squad
- An "order with squad" switch and a 5-minute window (the starter can extend, or order alone)
- A message to friends that someone is ordering (never what)
- A bell to ring one friend, up to 3 times
- Separate carts and payments, one delivery, bags labelled by name
- One bar for the squad total and your own total, and the price you see is the price you pay

## What I left out, on purpose
- **Pass price:** split equally; the amount is for a later version.
- **Student coupons** based on how often someone orders (from option C).
- Sharing what a friend is searching for.
- A Zomato version.
- Final rules for how often messages are sent.

## Trade-offs and risks
1. **Students may not want to wait.** T2 said he can wait some time, then order alone. T2 waited only a few seconds in the prototype, so real waiting is untested. This is the first thing a pilot should measure.
2. **A friend joins but never orders.** In the design, the starter decides at the end of the timer: wait 2 more minutes, or order alone. T1 and T2 were not worried about this.
3. **Who pays for free delivery, and slower delivery.** The company gives up fee income, and delivery within 300 m might get slower when orders are batched. I haven't tested either. The pass cost and larger batched orders are meant to cover it, but that is my assumption, and the pilot has to confirm it.

## How strong is the evidence
- The problem is supported by three sources (my own checks, public posts, my survey).
- Squad Pass itself is supported by a 5-person survey and 3 prototype tests, all with friends. That shows people understood the idea, not that they will use it.
- The prototype uses made-up story numbers (for example ₹56 → ₹58), not real fees, and the totals are scripted.
