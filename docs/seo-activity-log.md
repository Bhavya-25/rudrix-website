# Rudrix SEO activity log

Master audit (Claude Doc): https://claude.ai/artifact/LeTx2tN6GvqpxNuFQDJYuX
Search Console baseline (12 Oct - 12 Dec 2026, domain property rudrix.co.in): 41 clicks, 456 impressions, CTR 9%, avg position 13.8, 49 indexed / 4 not indexed.
India 40 clicks / 310 impr; USA 0 / 49 (pos 28.6); UK 0 / 13 (pos 45.5); Australia 0 / 5 (pos 62.4).

## Week 1 plan (16-22 Dec 2026)

| Day | Date | Tasks | Type |
|---|---|---|---|
| 1 | Wed 16 Dec | GSC: request indexing for /, /services/custom-software-development, /services/web-development, /services/saas-development, /services/mvp-development, /blog/how-long-does-it-take-to-build-an-mvp. URL-inspect the 4 non-indexed URLs and record why. Code: remove footer social links that point to "#" (Facebook, X, Instagram, Clutch, GoodFirms) until real profiles exist. | auto |
| 2 | Thu 17 Dec | Upgrade /blog/how-long-does-it-take-to-build-an-mvp (GSC: 37 impr, pos ~58): sharper title/meta for "how long to build an MVP", clearer timeline section, visible FAQ, 2-3 internal links to /services/mvp-development and /services/saas-development. No invented stats or client claims. | auto |
| 3 | Fri 18 Dec | Hide duplicated carousel/marquee copies from crawlers where not already aria-hidden (T6); re-check service pages for stray text (T2). Run Google Rich Results Test + PageSpeed Insights (mobile) on /, /services/saas-development, /services/custom-software-development; log scores. | auto |
| 4 | Sat 19 Dec | Draft new page "White-label development for agencies" as a Claude Doc for Bhavya's approval. Not published. | needs approval |
| 5 | Sun 20 Dec | Directory profile kit (Clutch, DesignRush, GoodFirms): company description, services, tech stack, portfolio links, all from real facts. Check Bing Webmaster Tools; if signed in, import from GSC. | needs Bhavya for sign-ups |
| 6 | Mon 21 Dec | Draft "Next.js development" service page as a Claude Doc for approval. Internal-linking pass: each blog post links to its matching service page. | mixed |
| 7 | Tue 22 Dec | Weekly report: GSC last 7 days vs baseline (clicks, impressions, position, countries, indexed pages), what shipped, what is blocked, Week 2 plan. | auto |

Known blocker: git push is blocked from Claude's environment. Claude commits locally; Bhavya pushes (VS Code Sync Changes or `git push origin main`). Vercel auto-deploys main.

## Log

### 15 Dec 2026
- Audit doc created; Search Console baseline recorded.
- Fixed in commit 606fb4c (deployed, dpl_J9xwRe6y4EKvoSEMY4kQjD3dUFWu, verified live): stat counters show real numbers in HTML, FAQ answers in HTML, homepage H1 spacing, split-heading spacing.
