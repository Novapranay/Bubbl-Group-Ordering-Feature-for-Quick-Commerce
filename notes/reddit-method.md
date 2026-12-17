# Reddit search method: checkout price complaints

Goal: find real user complaints about unpredictable final prices (fees and coupons) on Blinkit, Zepto, Instamart, Zomato and Swiggy, from students first and working professionals second.

## 1. Where to search
| Subreddit | Why |
|---|---|
| r/india, r/IndianTeenagers, r/Indian_Academia | Broad Indian user base, many students |
| r/JEENEETards, r/IITians, r/Btechtards, r/StudentsIndia | Students, hostels, campuses |
| r/bangalore, r/mumbai, r/delhi, r/pune, r/hyderabad, r/gurgaon, r/Ahmedabad | Cities where quick commerce is dense; many working professionals |
| r/IndiaInvestments, r/developersIndia, r/indianworkplace | Working professionals |
| r/zomato, r/swiggy, r/Zepto, r/blinkit (if active) | Brand subreddits |

## 2. Query grid
Combine one **platform** x one **issue** (and optionally one **audience** word).

- **Platforms:** blinkit, zepto, instamart, swiggy, zomato
- **Issues:** "handling fee", "platform fee", "small cart fee", "delivery fee", "surge fee", "rain fee", "late night fee", "minimum order", coupon, "hidden charges", "MRP", "more expensive"
- **Audience words:** hostel, college, campus, student, PG, office, salary

Example queries:
- `zepto handling fee`
- `blinkit small cart fee`
- `zomato platform fee`
- `swiggy delivery fee hostel`
- `instamart coupon minimum order`
- `zepto vs blinkit price`
- `quick commerce hidden charges`

Search URL pattern (sort by top, past year):
`https://www.reddit.com/search/?q=<query>&sort=top&t=year`

## 3. What to keep
Keep a post or comment if it:
- describes a **real experience** (an order, a bill, a comparison), not just an opinion on the company;
- names the **issue** (which fee, which coupon, how much);
- ideally gives **numbers** (item total vs final total).

Skip memes, news reposts with no user experience, and promotional posts.

## 4. What to record (per item)
| Field | Example |
|---|---|
| URL | link to the post or comment |
| Date | Mar 2026 |
| Subreddit | r/bangalore |
| Platform | Zepto |
| Issue | handling fee + small cart fee |
| Paraphrase (own words) | Paid ₹45 in fees on a ₹60 order |
| Amounts | ₹60 → ₹105 |
| Segment signal | student / working professional / unknown |
| Engagement | upvotes or comments, as a rough signal of how many people agree |

Paraphrase rather than copy. Don't record usernames or personal details.

## 5. How to make sense of it
1. Put each complaint on its own row.
2. Group rows into themes (fees hidden until checkout, small-cart fee, surge, coupons with minimum order, "savings" framing, higher than MRP or offline).
3. Count each theme and note its total engagement.
4. Compare themes with the self-audit findings in `problem-log.md`.

## 6. Limits to state in the write-up
- Reddit users skew urban, young and English-speaking, so this isn't representative.
- Upvotes show agreement, not frequency.
- Public posts support the problem but don't replace interviews with your own segment.
