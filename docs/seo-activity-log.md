# Rudrix SEO activity log

Master audit (Claude Doc): https://claude.ai/artifact/LeTx2tN6GvqpxNuFQDJYuX
Search Console baseline (12 Oct - 12 Dec 2026, domain property rudrix.co.in): 41 clicks, 456 impressions, CTR 9%, avg position 13.8, 49 indexed / 4 not indexed.
India 40 clicks / 310 impr; USA 0 / 49 (pos 28.6); UK 0 / 13 (pos 45.5); Australia 0 / 5 (pos 62.4).

## Week 1 plan (16-22 Dec 2026), revised 15 Dec after keyword + backlink data

Keyword map with real volume/KD is in the audit doc, section 4 "Keyword data and keyword-to-URL map". Use it for every on-page change. Do not invent volumes.

| Day | Date | Tasks | Type |
|---|---|---|---|
| 1 | Wed 16 Dec | GSC: request indexing for /, /services/custom-software-development, /services/saas-development, /services/mvp-development, /blog/how-long-does-it-take-to-build-an-mvp. URL-inspect the 4 non-indexed URLs and record why. Code: remove footer social links that point to "#" (Facebook, X, Instagram, Clutch, GoodFirms). On-page: /services/custom-software-development target "custom software development company" (US 2,400, KD 12) + "custom software development services" + natural UK "bespoke software" and India wording: title, meta, H1/H2s, FAQ. | auto |
| 2 | Thu 17 Dec | On-page: /services/mvp-development ("mvp development company", US 320, KD 0) and /services/saas-development ("saas development company", US 320 KD 5, IN 480). Refresh MVP blog post to also answer "mvp development cost" (US 170, KD 0) honestly, without invented prices; link to MVP service page. | auto |
| 3 | Fri 18 Dec | On-page: /services/shopify-development ("shopify development company india", IN 480, KD 3) and /services/ux-audit ("ux audit services", US 140, KD 0). Hide duplicated carousel copies from crawlers (T6), stray text check (T2). Rich Results Test + PageSpeed (mobile) on /, /services/saas-development, /services/custom-software-development. | auto |
| 4 | Sat 19 Dec | BACKLINKS START: build "Rudrix Backlink Tracker" (Claude Sheet) with 15-20 legitimate targets: Clutch, DesignRush, GoodFirms, Shopify Partners directory, topitfirms.co, trusteditfirms.com, businessfirms.co, mobileappdaily.com, enterpriseleague.com, offshore.dev, LinkedIn company page, Behance/Dribbble/Upwork/GitHub profile links. For each: check eligibility, free or paid, dofollow/nofollow, what is needed. Write the profile text (company description, services, stack, portfolio) once, from real facts only. Bhavya creates the accounts. Also draft "White-label development for agencies" page (Claude Doc, approval). | needs Bhavya for sign-ups |
| 5 | Sun 20 Dec | Draft "Hire dedicated developers" page ("hire dedicated developers" US 880 KD 8, "offshore software development company" US 210 KD 4) and "CRM development" page (US 210 KD 5, IN 590 KD 7) as Claude Docs for approval. | needs approval |
| 6 | Mon 21 Dec | Bing Webmaster Tools (import from GSC if Bhavya signed in). Internal-linking pass: each blog post links to its service page; service pages link to related services. Draft "React development" page ("hire react developers" IN 720 KD 0). Check backlink tracker: which profiles Bhavya created, verify links live. | mixed |
| 7 | Tue 22 Dec | Weekly report: GSC last 7 days vs baseline, pages changed, backlinks live (verified only), what is blocked, Week 2 plan (approved new pages go live, guest-post outreach list). | auto |

Known blocker: git push is blocked from Claude's environment. Claude commits locally; Bhavya pushes (VS Code Sync Changes or `git push origin main`). Vercel auto-deploys main.

## Week 2 plan (written 16 Dec 2026 after Week 1 items were done or waiting)

Week 1 Day 7 (weekly GSC report) waits for 22 Dec, when 7 days of data exist. Blog posts use only real facts and the existing blog layout (no UI change).

| Day | Tasks | Type |
|---|---|---|
| 8 | Blog post for the UI/UX gap: "What a UX audit covers and when you need one", linked to /services/ux-audit via its service field (ui-ux-design). | auto |
| 9 | Blog post for the mobile gap: "Native, hybrid or web app: how to choose", service field mobile-app-development. | auto |
| 10 | Blog post for the maintenance gap: "What software maintenance and support includes", service field software-maintenance-and-support. | auto |
| 11 | Backlink tracker: fill the traffic column (Similarweb) and research the "Check first" rows (eligibility, free or paid). Needs Firecrawl credits. | auto |
| 12 | GSC: pages with impressions but low CTR (last 28 days); rewrite their titles/meta if the query data supports it. Check indexing of all blog posts and request indexing for new ones. | auto |
| 13 | Draft 2 original articles for dev.to (Bhavya posts them): a Next.js performance write-up based on rudrix.co.in's PageSpeed results, and an MVP scoping guide. Publish any page drafts Bhavya approved. | mixed |
| 14 | 22 Dec weekly report (Week 1 Day 7) and Week 3 plan. | auto |

## Week 3 plan (written 16 Dec 2026; Week 2 items done or waiting)

Blog posts support the money keywords from the audit keyword map while the matching new service pages wait for approval. Real facts only, existing layout.

| Day | Tasks | Type |
|---|---|---|
| 15 | Blog post: "How to hire dedicated developers: what to check first" (supports "hire dedicated developers", US 880 KD 8), service custom-software-development. | auto |
| 16 | Blog post: "Custom CRM or off-the-shelf CRM: how to decide" (supports "crm development company", IN 590 KD 7), service custom-software-development. | auto |
| 17 | Blog post: "What affects the cost of a Shopify store build" (supports "shopify development company india", IN 480 KD 3), service ecommerce-development. No invented prices. | auto |
| 18 | Schema check: Rich Results Test on 2 new blog posts (BlogPosting, FAQPage, Breadcrumbs) and the homepage; fix any errors in data, not UI. | auto |
| 19 | Live backlinks daily check; backlink tracker research (needs Firecrawl credits). | auto |
| 20 | Publish any page drafts Bhavya approved; otherwise refresh one older blog post with a short FAQ (custom-software-vs-off-the-shelf or signs-your-business-outgrew-spreadsheets). | mixed |
| 21 | 29 Dec weekly report and Week 4 plan. | auto |

## Log

### 21 Dec 2026 16:15 IST (chat loop)
- DONE Day 11 leftover: Similarweb Nov 2026 visits filled for all 19 sites in tab "Competitor link sources" (Sheet revision 18). Biggest: behance.net 30.8M, dev.to 4.3M, crunchbase.com 2.4M, clutch.co 1.0M, designrush.com 371k, goodfirms.co 355k, sortlist.com 286k, techbehemoths.com 198k. Weak: topsoftwarecompanies.co 2.4k, c2creview.co 1.8k (lower priority).
- DONE Day 21 (early): weekly report, covers 16-21 Dec (no work ran 17-21 Dec because the loop reminder arrived 5 days late).
  - Published: 3 new blogs (dedicated developers, custom CRM, Shopify store cost) plus an FAQ on the website redesign post. Blog count is 17.
  - Technical: schema date and author fix on all blogs; Rich Results Test valid on the homepage and 2 blog posts, 0 errors. Deploys all READY.
  - Search Console 21 Dec: 46 total clicks, 52 indexed pages, 4 not indexed. Indexing requested for the CRM and Shopify cost posts.
  - Backlinks: still 1 verified live (Behance). Directory profiles wait for Bhavya.
  - Keywords: Keywords tab has US, UK, AU, IN rows with volume and difficulty.
- WEEK 4 PLAN (22-28 Dec), all SEO-level or new pages that do not change existing UI:
  - Day 22: weekly report check, GSC clicks and indexing check, request indexing for the redesign post if needed.
  - Day 23: new blog "How much does a mobile app cost to build" targeting "mobile app development company" (India KD 9, 14,800 searches). No prices, only cost factors.
  - Day 24: new blog "How to choose a web design agency" targeting "web design agency" and "website design company" (US 12,100 searches, KD 16 and 36).
  - Day 25: UK and Australia keyword difficulty check; add rows to the Keywords tab.
  - Day 26: add FAQ to older posts that have none (custom-software-vs-off-the-shelf, signs-your-business-outgrew-spreadsheets).
  - Day 27: live backlinks recheck and Sheet update; check the dev.to drafts status with Bhavya.
  - Day 28: Week 4 report and Week 5 plan.
- Waiting for Bhavya: directory profiles (Clutch, GoodFirms, DesignRush first), Bing Webmaster Tools, dev.to account, approval for page drafts (they add a services menu item), real URLs for 5 footer icons.

### 21 Dec 2026 16:05 IST (chat loop)
- DONE Day 20: added a 4 question FAQ (plain text, no prices) to the older post /blog/what-does-a-website-redesign-involve. It targets "website redesign services" (difficulty 0 in the US, 720 searches in Australia). Build 65 pages OK, FAQ present in built HTML. Adds the FAQ section on that page and its FAQ schema.
- Next: verify live and request indexing, then Day 21 weekly report and Week 4 plan; Day 11 traffic column.

### 21 Dec 2026 15:55 IST (chat loop)
- DONE Day 19: live backlinks rechecked. Behance still live (rel ugc), Dribbble still has no rudrix.co.in link. Total verified live: 1. Upwork and LinkedIn unchanged.
- Keyword refresh (DataForSEO, volume + organic KD): added 13 rows to the Keywords tab. Best chances: India "mobile app development company" 14,800 searches KD 9; US "website design company" 12,100 KD 16; US "website redesign services" KD 0. UK and Australia volumes added, KD not checked yet.
- Tracker Sheet revision 17.
- Next: Day 20 (add an FAQ to an older blog post, SEO-level), then Day 21 weekly report and Week 4 plan.

### 21 Dec 2026 16:20 IST (chat loop)
- DONE Day 18: Rich Results Test. Homepage: 1 valid item (Organisation), 0 issues. CRM post after the schema fix: 3 valid items (Articles, Breadcrumbs, Organisation), 0 issues. Dedicated developers post was 3 valid with 3 non-critical warnings before the fix (now fixed for all posts, deploy dpl_FsHktw72Ww3BTVEagJrHNeBZ4Bw2 READY, commit 8124bfe).
- Tracker Sheet revision 16: added Shopify cost and CRM blog rows to Keywords and Page backlinks tabs.
- Next: Day 19, live backlinks check and keyword refresh (competitor traffic column).

### 21 Dec 2026 16:10 IST (chat loop)
- DONE Day 18 (part 1): Rich Results Test on /blog/how-to-hire-dedicated-developers: 3 valid items (Articles, Breadcrumbs, Organisation), 0 errors. 3 non-critical warnings on Articles: datePublished had no time zone (counted as 2) and author had no url.
- FIX (schema only, no visible UI): app/blog/[slug]/page.jsx now outputs datePublished with T09:00:00+05:30 and author url. Build 65 pages OK, checked in built HTML. Applies to all blog posts.
- Next: re-test after deploy, then CRM post and homepage.

### 21 Dec 2026 15:55 IST (chat loop)
- DONE Day 17: blog "What affects the cost of a Shopify store build" (commit 3dc8633, service ecommerce-development, no prices). Build 65 pages OK. Vercel deploy dpl_9rzcEztXyJyKCy6AoiVt1DYKHWaa READY. Live check passed (H1, 4 FAQs, Related service link, image loads). GSC: URL was not on Google, indexing requested.
- Next: Day 18, Rich Results Test on 2 new blog posts and the homepage.

### 21 Dec 2026 15:40 IST (chat loop)
- DONE Day 16: blog "Custom CRM or off-the-shelf CRM: how to decide" (commit fd2ce7b). Build 63 pages OK. Vercel deploy dpl_HTh95GUmm3rwLuTkPBUR6J79uqEs READY. Live check passed (H1, 4 FAQs, Related service link). GSC: URL was not on Google, indexing requested (Indexing requested shown).
- DONE (Bhavya's request 21 Dec): tracker Sheet has two new tabs. "Keywords": keywords by country (US, India, UK, Australia) with searches per month, difficulty, the Rudrix page and its status. "Page backlinks": each Rudrix page, its main keyword, verified live backlinks (only the homepage has 1, Behance) and the next link to try. Bhavya: keep saving keywords and live backlinks in the same sheet; use the competitor's top keywords.
- Competitor data (DataForSEO, 21 Dec): The Mad Brains ranks for 57 US, 14 India, 35 UK, 1 Australia keywords; best US keyword is about 20 visits a month, so it is a small site. Its keywords come mostly from blog posts (UX audit, ecommerce design agency, Shopify, design as a service).
- Bhavya said directory profiles can wait; backlink work now = per-page tracking and content that earns links (dev.to drafts), no sign-ups by Claude.
- Note: git on the Mac leaves .lock files that cannot be deleted without permission; stale ones are renamed to .git/stale-*.
- Next: Day 17, blog "What affects the cost of a Shopify store build" (no invented prices).

### 21 Dec 2026 15:20 IST (chat loop, restarted after a 5 day gap)
- Note: the loop reminder for 16 Dec reached this chat only on 21 Dec, so no SEO work ran 17-21 Dec. Loop restarted now.
- DONE Day 15: blog "How to hire dedicated developers: what to check first" (commit 7a0b8e8). Vercel deploy dpl_5PSmL6MNZSD3dFrDu31i9dYSfP5d READY. Live check passed (H1, 4 FAQs, Related service link /services/custom-software-development). GSC: URL is on Google, page indexed, 1 breadcrumb item valid.
- GSC overview 21 Dec: 46 total clicks, 52 indexed pages, 4 not indexed.
- Next: Day 16, blog "Custom CRM or off-the-shelf CRM".

### 16 Dec 2026 17:45 IST (end of day)
- The loop reminder due 12:48 IST was delivered only at 17:42 IST, so no work ran between 12:45 and 17:42. Loop restarted.
- Built 5 Rudrix SEO skills for Bhavya (analyst, keyword research, on-page, off-page, technical) from his "5 AI agents" brief.
- END OF DAY 16 Dec: 3 blog posts live and sent for indexing (UX audit, native/hybrid/web, maintenance); 4 page drafts and 2 dev.to drafts waiting for Bhavya; backlink tracker with Live backlinks tab (1 live: Behance, ugc). GSC indexing (Google last updated 11 Dec): 49 indexed, 4 not indexed.
- Next: Week 3 Day 15, dedicated developers blog post.

### 16 Dec 2026 12:55 IST (chat loop)
- DONE: Week 3 plan written (above). Next: Day 15 dedicated developers blog post.

### 16 Dec 2026 12:50 IST (chat loop)
- DONE Week 2 Day 13: 2 dev.to articles drafted in a Claude Doc: https://claude.ai/artifact/1z8WW7y1EaQ15xqyjkupAg
  - Article 1 (original): "Three SEO bugs our React animations caused, and how we fixed them" (from the real fixes in commit 606fb4c and the 16 Dec PageSpeed scores). Links to /services/web-development.
  - Article 2: cross-post of /blog/scope-an-mvp-without-wasting-budget with canonical URL set to the Rudrix post. Links to /services/mvp-development.
- WAITING FOR BHAVYA: create a dev.to account in the Rudrix name and post both; send the links so they can be verified in the Live backlinks tab.
- No page drafts approved yet, so nothing to publish.
- Week 2 status: Days 8-10, 12, 13 done; Day 11 waits for Firecrawl credits; Day 14 waits for 22 Dec. Next: write Week 3 plan.
- Answered Bhavya 12:37: the only live backlink is Behance profile -> https://rudrix.co.in/ (existing profile, verified, not created by Claude).

### 16 Dec 2026 12:40 IST (chat loop)
- DONE Week 2 Day 12: GSC pages report, last 28 days. Top: / 22 clicks, 141 impressions, CTR 15.6%, pos 2.1; /services 1/16; /about 0/27 pos 6.2; /testimonials 0/15; /blog 0/14 pos 8.3; /contact 0/11; /services/custom-software-development 0/6 pos 6.8; /services/ux-audit 0/6 pos 54.5.
  - The only named query for /about and /blog is "rudrix" (1 and 7 impressions); the rest is anonymised. Data too thin to justify title/meta rewrites: NO CHANGE. Re-check on 22 Dec.
  - Indexing report (Google last updated 11 Dec): unchanged, 1 page with redirect, 2 crawled not indexed, 1 discovered not indexed. Today's 3 new posts requested for indexing.
- DONE (Bhavya's request 12:31): new "Live backlinks" tab in the tracker. Verified 16 Dec: Behance links to rudrix.co.in (rel="ugc", DA 92, spam 1%) = 1 live backlink. Dribbble: no link. Upwork: automated check blocked (403). LinkedIn: left to Bhavya.
- Next: Day 13, dev.to article drafts.

### 16 Dec 2026 12:35 IST (chat loop)
- DONE Week 2 Day 10: blog post "What software maintenance and support includes" (/blog/what-software-maintenance-and-support-includes, service software-maintenance-and-support). Commit bf0fc3b, deploy dpl_C3DN6UPNDbAvFG4cVSBnJ8zDE9vF READY. Live check PASS (H1, Related service link). Build 62/62.
- GSC: URL unknown to Google; Request indexing done.
- Blog content gaps from Day 6 now all covered (UI/UX, mobile, maintenance).
- Day 11 (tracker traffic + "Check first" research) WAITING for Firecrawl credits (about 09:20 UTC). Next: Day 12, GSC low-CTR pages.

### 16 Dec 2026 12:30 IST (chat loop)
- DONE Week 2 Day 9: blog post "Native, hybrid or web app: how to choose" (/blog/native-hybrid-or-web-app, service mobile-app-development). Commit f1dc2c4, deploy dpl_HMLNvuAYvkoZvTi7hinHDwZYpLgS READY. Live check PASS (H1, 5 sections, 4 FAQs, Related service link). Build 61/61.
- GSC: URL unknown to Google; Request indexing done (page shows "Indexing requested").
- Next: Day 10, software maintenance and support blog post.

### 16 Dec 2026 12:25 IST (chat loop)
- DONE Week 2 Day 8: blog post "What a UX audit covers and when you need one" (/blog/what-a-ux-audit-covers, service ui-ux-design). Commit e1ef900, deploy dpl_BDg86AprwPHfaAP2jHPLgUzYKYtS READY. Live check PASS (H1, 4 sections, 4 FAQs, Related service link to /services/ui-ux-design). Build 60/60.
- GSC: URL was unknown to Google; Request indexing done (added to priority crawl queue).
- Next: Day 9, native vs hybrid vs web app blog post.

### 16 Dec 2026 12:20 IST (chat loop)
- DONE Day 7 planning part: Week 2 plan written (above). Week 1 Day 7 weekly report WAITING for 22 Dec data.
- Next: Week 2 Day 8, UX audit blog post.

### 16 Dec 2026 12:15 IST (chat loop)
- DONE Day 6 internal-linking pass (text only): every blog post already links to its service page ("Related service" box) and service pages list their posts. Gaps found:
  - No blog posts yet for UI/UX design, mobile app development, software maintenance (topics for Week 2).
  - "how-long-does-it-take-to-build-an-mvp" mentions "how to scope an MVP without wasting budget" as plain text; making it a link needs inline-link support in the blog renderer (UI change, WAITING FOR BHAVYA).
- DONE Day 6: React development page drafted (/services/react-development, "hire react developers" India 720 KD 0): https://claude.ai/artifact/6wP9Know5qwjAWhTNqLuyM. 4 questions for Bhavya. Not published.
- WAITING FOR BHAVYA: Bing Webmaster Tools. Steps: open bing.com/webmasters, sign in with the Google account that owns Search Console, choose "Import from Google Search Console", pick rudrix.co.in, allow access. Claude does not create accounts or grant access.
- Backlinks live check: nothing to check yet (no directory profiles created).
- Next: Day 7 (Week 2 plan now; the GSC weekly comparison runs on 22 Dec when a full week of data exists).

### 16 Dec 2026 12:10 IST (chat loop)
- DONE Day 5: "Hire dedicated developers" (/services/hire-dedicated-developers, US 880 KD 8) and "CRM development" (/services/crm-development, India 590 KD 7) drafted in one Claude Doc: https://claude.ai/artifact/LiwhYpg5YvHR2kyGw3qMQz
  - Based on site facts: Dedicated Product Team model (data/ourProcess.js), "Dedicated Developers" inquiry option, BrokerPad as CRM proof, $25/hour, $1,000 minimum.
- WAITING FOR BHAVYA: 6 questions in that doc, plus OK for the new services menu items (UI change). Not published.
- Next: Day 6 (Bing Webmaster Tools, internal-linking pass in text, React development page draft, check live backlinks).

### 16 Dec 2026 12:00 IST (chat loop)
- DONE Day 4 part 2: white-label development page drafted as a Claude Doc for approval: https://claude.ai/artifact/EkYdrazRgN8ifu4Lr6c2pC
  - URL /services/white-label-development, title, meta, H1, copy, 4 FAQs, schema plan. Keyword: white label web development (US 140, KD 0).
- WAITING FOR BHAVYA: 6 questions in the doc (branding on demos, NDA, call hours, credit, prices on site, OK to publish). Not published.
- Day 4 complete (all done or waiting). Next: Day 5, "Hire dedicated developers" page draft.
- Note: "Check first" tracker research and traffic column wait for Firecrawl credits (refresh in about 3 hours).

### 16 Dec 2026 12:05 IST (Bhavya's request)
- DONE: competitor backlink research. 8 similar agencies checked (themadbrains.com, procreator.design, onething.design, ozrit.com, mindinventory.com, radixweb.com, hiddenbrains.com, thefrontendcompany.com) with DataForSEO referring domains; candidates checked with Moz DA/PA/spam score. Rule from Bhavya: spam score 0-5, good DA, similar-service sites, include The Mad Brains.
- Result in tracker tab "Competitor link sources": 19 targets kept (Clutch DA 71, DesignRush 58, GoodFirms 55, Sortlist 48, TechBehemoths 37, ...), 10 rejected (Top IT Firms DA 7, Trusted IT Firms DA 6, spam 6-41% sites). The Mad Brains' own links are mostly bookmarking spam: not copied.
- PENDING: monthly traffic column (Similarweb lookup refused, Firecrawl credits out; refresh in about 3 hours).
- Profile kit filled by Bhavya: founded 2022, 10 members, min project $1,000, $25/hour.

### 16 Dec 2026 12:10 IST (chat loop)
- DONE Day 4 part 1: "Rudrix backlink tracker" Claude Sheet created: https://claude.ai/artifact/Xv8dLWK9kAtibLzCjVR9o3
  - Tab "Backlinks": 19 legitimate targets (Clutch, GoodFirms, DesignRush, TechBehemoths, Trusted IT Firms, Top IT Firms, BusinessFirms, TopDevelopers, MobileAppDaily, Enterprise League, Shopify Partner Directory, Next.js/Vercel showcase, LinkedIn page, GitHub org, Crunchbase, Upwork/Dribbble/Behance profile links, guest posts) with status, cost, needs, owner.
  - Tab "Profile kit": company description (short + long), services, stack, portfolio, contact; Founded, team size, min project size and rate left for Bhavya.
- WAITING FOR BHAVYA: sign-ups on the directories (Claude does not create accounts); fill the 4 blank profile-kit fields.
- Next: Day 4 part 2: white-label development page draft (Claude Doc, for approval). Then "Check first" rows in the tracker (eligibility/cost research).

### 16 Dec 2026 12:00 IST (chat loop)
- DONE Day 3 on-page (commit 7290a8a, verified live):
  - /services/shopify-development: title "Shopify Development Company: Custom Stores and Themes | Rudrix", meta "Rudrix is a Shopify development company..." (shopify development company india, IN 480, KD 3), new FAQ on India/abroad stores.
  - /services/ux-audit: title "UX Audit Services for Websites and Products | Rudrix", meta, new FAQ "What is included in your UX audit services?" (US 140, KD 0).
- DONE Rich Results Test /services/saas-development: 2 valid items (Breadcrumbs, Organisation), crawled OK. (FAQ rich results are no longer shown by Google for most sites; FAQPage schema stays valid.)
- DONE PageSpeed Insights mobile, homepage (Lighthouse 13.8, 16 Dec 11:41): Performance 96, Accessibility 97, Best Practices 100, SEO 100. FCP 1.1 s, LCP 1.1 s, TBT 130 ms, CLS 0, Speed Index 4.3 s. No field (CrUX) data yet. Top opportunities: image delivery (~256 KiB), unused JS (~123 KiB), render-blocking (~100 ms). Image work only without visual change; logged for later.
- T2/T6 checked: repeated marquee copies are already aria-hidden on the live SaaS page; "UIAPIDATA" is the text of an aria-hidden graphic, not stray copy. Hiding anything more would touch UI, so no change (standing rule).
- Day 3 complete. Next: Day 4 (backlink tracker + profile kit; white-label page draft as a Claude Doc for approval).

### 16 Dec 2026 11:45 IST (chat loop)
- DONE Footer icons restored on Bhavya's request (revert of ea7f342, commit 58ba69c); all 9 icons verified live. Standing rule added: no UI changes without approval (commit 8858c33).
- DONE Day 2 on-page (commit 33becbc, deploy dpl_24qqkYyDsebQr8EEaXdtdtSMKZ5p READY, verified live):
  - /services/mvp-development: title "MVP Development Company for Startups | Rudrix" (mvp development company, US 320, KD 0), meta names "MVP development company for startups", new FAQ "How long does it take to build an MVP?".
  - /services/saas-development: meta starts "Rudrix is a SaaS development company" (US 320 KD 5, IN 480 KD 22), new FAQ "What does a SaaS development company do?".
  - /blog/how-long-does-it-take-to-build-an-mvp: new section "What affects MVP development cost" + FAQ "How much does MVP development cost?" (mvp development cost, US 170, KD 0). No prices or invented numbers.
- GSC (domain property, 3 months to ~11 Dec): 45 clicks, 49 indexed, 4 not indexed (same 4 as yesterday).
- Indexing request for these 3 URLs skipped: all indexed, requested yesterday; Google will recrawl.
- Day 2 complete. Next: Day 3 (Shopify + UX audit on-page, T2/T6 crawler checks without UI change, Rich Results + PageSpeed).

### 15 Dec 2026 17:40 IST (scheduled run)
Day 1 items (worked ahead of the 16 Dec date, as the plan allows):
- DONE Code: footer social icons with href '#' (Facebook, X, Instagram, Clutch, GoodFirms) are now hidden; only LinkedIn, Upwork, Dribbble, Behance show. Entries stay in data/footer.js and reappear when a real URL is added. Files: components/FooterSocials.jsx, data/footer.js. Commit ea7f342.
- DONE On-page /services/custom-software-development: title "Custom Software Development Company & Services | Rudrix"; meta description uses "custom software development company" + "bespoke"; hero intro and capabilities intro use "custom software development company" / "services"; 2 new FAQs ("custom vs bespoke software", "India, US, UK and Australia clients", wording matches existing site FAQ). H1 kept as is (longer H1 would break the hero layout); FAQ H2 already reads "Questions about custom software development". File: data/services.js. Commit 1a64b4e.
- Build check passed (next build, font stubbed in build copy only). Verified in generated HTML: new title, meta, hero text, both FAQs (also in FAQPage JSON-LD), footer has 4 social links and 0 href="#".
- Push: Claude's push was blocked (403), but both code commits reached origin/main as signed commits ea7f342 + 1a64b4e (synced from Bhavya's Mac). Vercel production deploy dpl_Bppqb3851zk7NnXhCjoZksMcvrsV READY. Verified live: new title, meta, hero text, both FAQs; footer shows only LinkedIn, Upwork, Dribbble, Behance.
- DONE GSC URL Inspection of the 4 non-indexed URLs (report last update 11/12/2026): (1) http://rudrix.co.in/ = "Page with redirect", expected http to https, no action. (2) /sitemap.xml and (3) /sitemap.xml?v=1 = "Crawled - currently not indexed", these are XML files, not pages, no action. (4) /services/website-development = "Discovered - currently not indexed", inspection says "URL is unknown to Google", no referring sitemap detected yet (it is in sitemap.xml). Indexing requested.
- DONE GSC Request indexing: /services/website-development, /, /services/saas-development, /services/mvp-development, /blog/how-long-does-it-take-to-build-an-mvp (all showed "Indexing requested"). All except website-development were already "URL is on Google / Page is indexed".
- DONE /services/custom-software-development: indexing requested after the new copy was verified live. Day 1 is complete.
- Next: Day 2 (MVP + SaaS service pages, MVP blog 'mvp development cost' section). This log commit needs a push.

### 15 Dec 2026 (afternoon)
- Keyword research done with DataForSEO (Google Ads volume + KD) for US/UK/AU/IN; map added to audit doc. Semrush connected but has no API units.
- Backlinks: rudrix.co.in has no backlinks in DataForSEO index. themadbrains.com: 774 backlinks / 286 ref domains, mostly bookmarking/spam; only a few relevant directories worth checking.

### 15 Dec 2026
- Audit doc created; Search Console baseline recorded.
- Fixed in commit 606fb4c (deployed, dpl_J9xwRe6y4EKvoSEMY4kQjD3dUFWu, verified live): stat counters show real numbers in HTML, FAQ answers in HTML, homepage H1 spacing, split-heading spacing.

## Standing rules from Bhavya
- 16 Dec 2026: Never remove or change icons, buttons, links, navigation or any visible UI element without Bhavya's approval. If a button/icon has a matching real page, point it there; otherwise leave it as it is and ask him. (Footer icons restored after ea7f342 hid them.)
