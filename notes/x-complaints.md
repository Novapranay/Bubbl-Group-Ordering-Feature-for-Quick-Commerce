# X (Twitter) complaints about checkout fees and price predictability: Indian quick-commerce and food delivery

Compiled 15 Dec 2026 for the capstone problem: users can't predict the final price at checkout because of stacked fees and conditional discounts.

**How this was collected:** Web search for x.com titles (search engines index some posts as "<name> on X: ..."), plus news articles that embed or quote complaint posts. x.com pages could not be opened: they returned HTTP 402 without a login, so nothing was opened directly. Each row is therefore either:
- **snippet only / unverified**: the post's text was seen only in a search-result title or snippet, or
- **via news article**: a news article that embeds or quotes the post was opened and read.

**Dates:** For "snippet only" rows, the date is decoded from the post's status ID (X IDs encode a timestamp), so it is reliable to the day. For "via news article" rows, it is the post date the article gives, cross-checked against the ID where a URL exists.

**Privacy:** No profile data was collected. Paraphrases are my own wording. Rows without a direct post URL link to the news article instead, and the person is not named.

Sorted most recent first.

## 1. Examples

| # | URL | Date | Platform | Fee/issue type | Paraphrased complaint (one line) | Amounts mentioned (item total vs final) | Segment signal | Verification |
|---|---|---|---|---|---|---|---|---|
| 1 | https://x.com/jassneetsingha/status/2098738228568228257 | 2026-09-12 | Zomato | New cash-on-delivery ("Pay on Delivery") fee | A long-time COD user objects to a new surcharge just for paying cash, arguing the app should judge risk from order history instead | Item total ₹850 → payable ₹1,019 (packaging ₹51, platform fee ₹14.99, GST ₹51.53, COD fee ₹21) | unknown | via news article (Business Today, 14 Sep 2026) |
| 2 | https://x.com/aditya_kondawar/status/2043227618112369053 | 2026-04-12 | Instamart, Blinkit, Zepto | Add-on fees (cross-app comparison) | Compared the same 3 packs of chips: two apps' add-on fees pushed the total far above the item price; prefers the app with no add-ons | Instamart ₹108 → ₹189; Blinkit ₹114 → ₹186; Zepto ₹108 → ₹108 | working professional (finance professional, per news coverage of the same account) | snippet only / unverified |
| 3 | https://x.com/PaidFreeDroid/status/2040065044759875933 | 2026-04-03 | Zomato, Swiggy | Platform fee creep | Says the platform fee went from ₹2 to ₹17.58 in under 3 years, and calls the gradual increase a "boiling frog" strategy | ₹2 (2023) → ₹17.58 (2026) per order | unknown | snippet only / unverified |
| 4 | https://x.com/venkat_fin9/status/2034957958296346880 | 2026-03-20 | Zomato | Platform fee hike | Mocks the latest hike as squeezing customers for the same service, and jokes a "breathing fee" is next | Platform fee ₹12.50 → ₹14.90 | unknown | snippet only / unverified |
| 5 | https://twitter.com/maddiesays3/status/2033187869062566123 | 2026-03-15 | Food delivery (article does not name the app) | Rain fee + GST on the fee | Accepts a rain fee in principle but objects to being charged GST on top of it | No amounts in the post | unknown | via news article (Curly Tales, 16 Mar 2026) |
| 6 | https://twitter.com/NalinisKitchen/status/2023647600742916151 | 2026-02-17 | Blinkit | App price higher than local store | Says the app total for an order was well above what the same items cost by walking about 150 m to a local shop | App ₹235 vs local shop ₹168 | unknown | via news article (Curly Tales, 17 Feb 2026) |
| 7 | https://twitter.com/ranjan42/status/2013483285419364570 | 2026-01-20 | Swiggy (vs Zomato) | Packaging fee varies by app (hidden markup) | Compared the same restaurant on two apps, found Swiggy's bill higher through its "packaging fees" line, and calls it a dark pattern | Bill difference shown in screenshot (amounts not given in article text) | unknown | via news article (ETV Bharat, 20 Jan 2026) |
| 8 | https://twitter.com/NalinisKitchen/status/2010658433729773572 | 2026-01-12 | Zomato | Fee stacking + commission/menu markup | Accepts delivery, platform and packaging fees, but objects that the app also takes a cut of the food price, so the menu ends up costlier too | None given | unknown | via news article (ETV Bharat, 20 Jan 2026) |
| 9 | https://twitter.com/stonksqween/status/1970081568548130849 | 2025-09-22 | Zomato, Swiggy | Markups + platform fees (app vs direct) | Quit the apps: now orders directly from restaurants and books a bike-taxi pickup, which still works out cheaper than app markups and fees | Pickup costs ₹50–100 and is still cheaper (no bill totals) | student / recent graduate (news coverage describes the poster as a recent college graduate) | via news article (Business Today, 23 Sep 2025) |
| 10 | https://twitter.com/AshishGupta325/status/1970159115352821896 | 2025-09-22 | Swiggy | Rain fee + 18% GST | Satirises paying GST on a rain fee, and jokes that sunlight and oxygen fees are next | Rain fee ₹25 + ₹4.50 GST = ₹29.50; bill also shows packaging ₹20, platform fee ₹14.99, restaurant GST ₹14.75 | unknown | via news article (Business Today; Daily Guardian, 23 Sep 2025) |
| 11 | https://twitter.com/the_mdfazal/status/1970434992003236250 | 2025-09-23 | Swiggy / Zomato (rain-fee thread) | Hidden platform/handling fees | Defends the rain fee because it pays riders, but says the real problem is hidden platform handling fees | None given | unknown | via news article (Business Today, 23 Sep 2025) |
| 12 | https://twitter.com/SunderjiJB/status/1964710144081891594 | 2025-09-07 | Swiggy | App menu price vs in-store | Same dishes from the same outlet cost 81% more on the app than at the counter, and he asks Swiggy to explain | App ₹1,473 vs in-store ₹810 (₹663 more) | unknown | via news article (Storyboard18; OdishaTV, 8 Sep 2025) |
| 13 | https://twitter.com/RaoSumukh/status/1947910873068278082 | 2025-07-23 | Zepto | Cash handling fee on COD; fee missing from summary | Says Zepto made pay-on-delivery the default option, and the cash handling fee it carries wasn't shown in the price summary before ordering | ₹15 + GST cash handling fee | working professional (described as a marketing professional in the article) | via news article (Storyboard18; Daily Jagran, Jul 2025) |
| 14 | https://x.com/lunar_hoe/status/1910580533429522893 | 2025-04-11 | Zepto | Hidden handling fee on a "free delivery" order | Found a ₹50 handling charge on a supposedly free-delivery order, only by tapping the (i) next to "Item Total" | ₹50 handling charge | unknown | snippet only / unverified |
| 15 | https://x.com/SwiggyCares/status/1908179837358932142 | 2025-04-04 | Instamart | Convenience + handling fee (brand reply) | Swiggy support's reply to a user who questioned the fees: it justifies the convenience fee and says the handling fee relates to sellers. The user's original post was not seen | None | unknown | snippet only / unverified (indirect: brand reply) |
| 16 | https://x.com/priteshlakhani/status/1904516583340613747 | 2025-03-25 | Zepto | Cart total ≠ amount charged; wallet "savings" | Cart showed ₹75 due after ₹50 of Zepto Cash, but the payment page charged ₹125, which they noticed only after paying | Shown ₹75 vs charged ₹125 | unknown | snippet only / unverified |
| 17 | https://newskarnataka.com/business/bengaluru-woman-criticizes-zepto-for-dishonest-billing-practices/05032025/ (post URL not in article) | ~Mar 2025 (article 5 Mar 2025) | Zepto (Cafe order) | Restaurant/handling fee kept after failed delivery | Coffee was never delivered and was refunded, but the restaurant charge and GST were kept unless the user pushed back; support called it a handling charge | ₹18.9 restaurant charge + GST | unknown | via news article (post URL not found) |
| 18 | https://x.com/YBNormal78/status/1864371739997729097 | 2024-12-04 | Zepto | Hidden packaging charge (bill mismatch) | The app showed a total with no packaging line, but the items added up to less; the packaging charge appeared only on the GST invoice | Items ₹1,574 vs charged ₹1,600 (₹26 gap) | unknown | via news article (Inc42; Business Today; Upstox, Dec 2024) |
| 19 | https://www.businesstoday.in/technology/news/story/zepto-faces-dark-pattern-allegations-amid-growing-scrutiny-on-e-commerce-ethics-456286-2024-12-05 (post URL not in article; handle @bytesofnews) | ~early Dec 2024 | Zepto | Line items don't add up to final bill | Pointed out that individual item totals don't match the final bill, and asked whether the checkout uses dark patterns | None given | unknown | via news article (post URL not found) |
| 20 | https://x.com/omdhawan/status/1850474963439890538 | 2024-10-27 | Blinkit | Price above MRP + delivery and platform fees | Noticed an item priced above its printed MRP, with delivery and platform fees still added on top, and tagged the consumer helpline | Not in snippet (screenshot attached) | unknown | snippet only / unverified |
| 21 | https://x.com/KuldeepKadyan/status/1849060578976731308 | 2024-10-23 | Blinkit | Handling fee creep | Handling charge crept up from ₹2–4 to ₹5 on top of the ₹16 delivery fee, which they read as "get users hooked, then charge" | Handling ₹2–4 → ₹5; delivery ₹16 | unknown | snippet only / unverified |
| 22 | https://twitter.com/AdityaD_Shah/status/1848972518197236144 | 2024-10-23 | Zomato | Platform fee hike (layered charges) | Objects to paying inflated menu prices, then a platform fee, while restaurants also pay the platform | No amounts in post (fee hiked to ₹10 at the time) | unknown | via news article (Free Press Journal, 23 Oct 2024) |
| 23 | https://twitter.com/Escapeplace__/status/1846054621690974550 | 2024-10-15 | Zepto | Surge charge | Light-hearted post: a well-paid partner waited 42 minutes for an ₹80 surge charge to disappear rather than pay it | ₹80 surge charge | working professional (salary mentioned) | via news article (Business Today, 15 Oct 2024) |
| 24 | https://newsable.asianetnews.com/india/delivery-scam-zepto-user-charged-double-the-price-sparks-outrage-on-social-media-rtm-sjnm9u (post URL not in article) | ~9 Sep 2024 (article 11 Sep 2024) | Zepto | Small-cart + surge + delivery + handling stacked | A ₹60 item nearly tripled at checkout, and the app nudged the user to add ₹39 more to avoid the delivery fee | Item ₹60 → final ₹171.99 (small cart ₹35, surge ₹40, delivery ₹27, handling ₹9.99) | unknown | via news article (post URL not found) |
| 25 | https://twitter.com/Being_Rohitp/status/1832310412244873357 | 2024-09-07 | Swiggy | Delivery fee out of proportion to distance | Charged a large delivery fee for a restaurant roughly 100 m away, and calls it "loot" | Item ₹179 → final ₹289 (delivery ₹83, platform fee ₹6, GST/restaurant charges ₹20.53) | unknown | via news article (Curly Tales, Sep 2024) |
| 26 | https://twitter.com/EmperorVK/status/1832310954035474941 | 2024-09-07 | Swiggy | Delivery fee too high (reply) | Reply agreeing that Swiggy's delivery charge is excessive | None | unknown | via news article (Curly Tales, Sep 2024) |
| 27 | https://x.com/AbhishekMarkets/status/1819602846725050809 | 2024-08-03 | Instamart | Handling + convenience fee hikes | Flags an Instamart "price hike": the handling fee and the convenience fee (tobacco items) both went up. More an alert than a personal complaint | Handling ₹5 → ₹7; convenience ₹15 → ₹18 | unknown | snippet only / unverified |
| 28 | https://x.com/sparkhi/status/1815449961427071006 | 2024-07-22 | Zepto | Multiple stacked fees (small cart, late-night, rain, delivery) | Lists the pile of fees added on top of the order: small-cart, late-night handling, rain, and delivery | Not in snippet | unknown | snippet only / unverified |
| 29 | https://twitter.com/sardamit/status/1793937367285588237 | 2024-05-24 | Zepto | Membership doesn't remove fees | Asks why Zepto still charges both a small-cart fee and a delivery fee to paid Pass members | Not in snippet | unknown | snippet only / unverified |

**Totals:** 29 examples. 11 are snippet only, 18 are via news article (3 of those have no post URL; the article is linked instead).

By year: 2026: 8 · 2025: 9 · 2024: 12.

By platform (a post can count for more than one): Zepto 11 · Swiggy (food) 7 · Zomato 7 · Blinkit 4 · Instamart 3.

## 2. Themes

**Primary theme** (each example counted once):

| Theme | Count | Examples (#) |
|---|---|---|
| Fees hidden or revealed late; final bill ≠ what the cart showed (drip pricing) | 7 | 7, 13, 14, 16, 17, 18, 19 |
| Platform / handling fee creep (repeated small hikes) | 7 | 3, 4, 11, 15, 21, 22, 27 |
| App price higher than offline / MRP / menu markup | 5 | 6, 8, 9, 12, 20 |
| Fee stacking on small orders (final much higher than item total) | 5 | 2, 24, 25, 26, 28 |
| Surge / rain / weather fees (incl. GST on them) | 3 | 5, 10, 23 |
| New payment-method (COD) fee | 1 | 1 |
| Membership / "free delivery" or "savings" messaging not matching the bill | 1 | 29 |

**Fee mentions across all 29 posts** (a post can mention several fees):

- **Handling fee (incl. cash handling):** 8 (#11, 13, 14, 15, 17, 21, 24, 27)
- **Platform fee:** 8 (#1, 3, 4, 10, 20, 22, 25, and #8 in passing)
- **Surge / rain / late-night fee:** 6 (#5, 10, 11, 23, 24, 28)
- **Delivery fee:** 7 (#20, 21, 24, 25, 26, 28, 29)
- **Packaging fee:** 4 (#1, 7, 10, 18)
- **Small-cart fee:** 3 (#24, 28, 29)
- **"Savings" / free-delivery messaging contradicted at checkout:** 3 (#14 "free delivery", #16 wallet cash, #29 paid pass)
- **Minimum-order / threshold nudges:** 1 (#24: the app nudged adding ₹39 to avoid the delivery fee)
- **Coupons with minimum order values:** 0. No X post was found specifically about a coupon failing on a minimum order value. This is a gap; see Limitations.

**Patterns relevant to the problem statement:**
- The most common frustration isn't any single fee. It is that the number on the cart or product page differs from the number charged (#2, 14, 16, 18, 19, 24). Several users found the extra charges only behind an info icon, on the invoice, or after paying.
- Small-cart orders are hit hardest, because fixed fees dwarf the item price (#2, 24, 25). This matters for student-style top-up orders.
- Repeated small hikes create a sense of being slowly squeezed (#3, 4, 21, 22).
- Fee structures change often, which makes prices harder to predict. Context from news coverage seen during the search: Zepto announced it was dropping handling, surge and rain fees in Nov 2025. Instamart was reported to reinstate handling fees in early 2026. Zomato and Swiggy raised platform fees again in Mar 2026. Zomato added a COD fee in Sep 2026.

## 3. Student / campus specific

No X post found in this search explicitly says the poster is a student, or mentions a hostel, campus, PG or college as the place they order from.

- **Closest match: #9.** Business Today and Trak.in describe the poster as a recent college graduate. Her post is about dropping the apps because of markups and platform fees and arranging pickups herself, which is a price-sensitive workaround.
- **Adjacent evidence (not X, not in table):** A Deccan Chronicle article (24 Mar 2026) on the platform-fee hikes quotes a student in Hyderabad. She says each charge (platform, delivery, packaging, taxes) looks small but they add up. The same article quotes office workers saying checkout totals now feel expensive. This may help with framing but is not an X post.
- **Working-professional signals in the table:** #2, #13, #23. In each case the signal comes from what the post or news article itself says, not from profiling.

**Implication:** finding student voices will likely need sources other than X, such as Reddit college or city subs, Instagram/Threads comments, or the capstone's own interviews and surveys. Small-cart and top-up orders (#24, #25) are the scenario most likely to matter to students.

## 4. Limitations

- **No direct access to x.com.** Post pages returned HTTP 402 without a login, and per the rules no login or workaround was attempted. Every row is either a search snippet or a news article's embed or quote.
  - Snippet-only rows (11) may be truncated, so check the full post text, replies and screenshots manually before quoting.
  - Three rows (#17, #19, #24) have no post URL, only the news article that describes them.
- **Search-engine bias.** Web search indexes only a small, popularity-skewed fraction of X. The sample over-represents viral posts and those picked up by news sites, and under-represents everyday low-engagement complaints, which are probably the most common kind. It is not a random or representative sample. Counts show which themes appear, not how common they are.
- **Platform skew.** Zepto is over-represented, likely because of its dark-pattern controversy and the CCPA action against it. Blinkit and Instamart complaints were harder to surface on X; more exist on Reddit and DesiDime forums, which were seen but excluded because they are not X.
- **Recency.** 2026 coverage is thinner than 2024–25 (8 of 29 posts). Recent posts may not yet be indexed.
- **Segment signals are sparse.** Most posts carry no student or professional signal, and none was inferred beyond what the post or article stated.
- **Excluded items:**
  - News-outlet and brand posts that only announce fee changes, such as the CNBC-TV18 and Times Now posts.
  - Posts outside the date range, such as a 2023 Swiggy overcharge thread.
  - Replies that defended the fees.
- **Security note:** One web search result page contained embedded text instructing the reader to click a link and tick a checkbox. It was ignored and nothing from that page was used.
