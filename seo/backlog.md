# SEO backlog

Ordered by expected booked calls per hour of work. Each item names the query, the page, and the change.

Content briefs below include passage optimization and semantic triples. Do not publish new claims, prices, or proof numbers unless they match the locked facts in `seo/context.md`.

Weekly GSC positions are not imported yet. Reorder this list after Nolan's Researcher agent drops the first weekly GSC report into `seo/`.

## P0: conversion and crawl

1. Query: office move-in plan quiz. Page: `/quiz/`. Change: add crawlable internal links to `/quiz/` from the homepage nav or footer, `/services/`, and other indexable footers. Repo scan on 2026-12-28 found `/quiz/` in `sitemap.xml` and `llms.txt` only. No other HTML page linked to it. This is a conversion page with no internal links.
2. Query: office furniture cost calculator. Page: `/` and other booking pages. Change: owner decision on Calendly URL. Quiz books `https://calendly.com/interioravenue/15-minute-office-budget-call`. Homepage, store, services, and the cost-per-square-foot page still book `https://calendly.com/interioravenue/website-inquiry`. Align booking only after the owner confirms the conversion event.
3. Query: office furniture rent to own phoenix. Page: gap. Change: owner-approved rent-to-own page, or a clearly labeled rent-to-own section that can rank without colliding with the subscription page. Passage: Easy Spaces rent-to-own starts from $349/mo. The customer keeps the furniture at the end of the term. Delivery and install stay quoted separately unless a later approved page says otherwise. Semantic triple: Easy Spaces offers rent-to-own office furniture. Do not write "$0 upfront". Do not put "$349" and "subscription" in the same sentence.

## P1: fact alignment (owner review, copy risk)

4. Query: office furniture subscription. Pages: `/`, `/services/`, `/services/office-furniture-subscription/`, `/llms.txt`, and other service pages. Change: after owner approval, align published claims with locked facts. Locked facts: subscription starts from $379/mo; furniture can be taken back at lease end at no charge; terms are 24 to 60 months standard; 12-month term is by exception via select finance partners. Current pages still say "$0 upfront" and "shortest term is 12 months" or "Terms from 12 months".
5. Query: easy spaces office furniture. Pages: `/`, `/about/`, `/quiz/` script, `/llms.txt`. Change: after owner approval, replace on-site proof lines with the Jason Bowman verified numbers "1,800+ Workspaces" and "26,923+ Desks & Chairs Deployed". Current pages say 26,923+ chairs and 1,833+ desks.
6. Query: office furniture cost calculator. Pages: sitewide. Change: after owner approval, add the locked 10-year standard warranty and 7-warehouse nationwide add-on timing where those facts belong. Neither fact was found in the HTML pages during Setup.

## P1: technical SEO still open

7. Query: tenant representation phoenix office. Page: `/office-space/`. Change: if the host can emit a 301, replace the 200 + meta refresh + JavaScript redirect with a server 301 to `/services/tenant-rep-partners/`. Keep the URL out of the sitemap. Live crawl on 2026-12-28 returned HTTP 200 for `/office-space/`.
8. Query: office budget calculator terms. Page: `/terms/`. Change: lengthen the title into the 40 to 60 character range. Current title `Terms & Disclaimer | Easy Spaces` is 32 characters. Keep the locked title-length rule. This is a copy change, so it waits for review.
9. Query: office furniture cost calculator. Page: `/`. Change: homepage `og:title` is `Phoenix & Las Vegas Office Furniture Costs | Easy Spaces` while the document title is `Office Furniture Cost Calculator | Easy Spaces`. Align Open Graph with the document title if the owner wants one snippet.
10. Query: n/a. Page: `/office-space/`. Change: title `Redirecting | Easy Spaces` is 25 characters. Low priority because the page is noindex.

## P2: passage optimization and AI citations

11. Query: how much does it cost to furnish an office. Page: `/office-furniture-cost-per-square-foot/`. Change: keep the short answer, then add 2-3 sentence self-contained passages that use locked facts only. Example semantic triple after approval: Easy Spaces plans office furniture to a $20 per sq ft max budget. Passage: Easy Spaces plans office furniture to a $20 per sq ft max budget, and most projects come in under that. A buyer can compare purchase, rent-to-own, and subscription on the calculator before booking a call.
12. Query: rent vs buy office furniture. Page: gap, or a section on `/`. Change: owner-approved comparison that answers in the first two sentences. Passage: Easy Spaces lets a buyer compare purchase, rent-to-own, and subscription on one calculator. Rent-to-own starts from $349/mo and the customer keeps the furniture. Subscription starts from $379/mo and furniture can be taken back at lease end at no charge. Semantic triples: Easy Spaces publishes an office furniture cost calculator. The calculator compares purchase, rent-to-own, and subscription.
13. Query: office furniture las vegas. Page: gap. Change: owner-approved Las Vegas page or a clearly sourced Las Vegas section. Current service pages already name Las Vegas and the appointment-only showroom at 8488 Rozita Lee Ave Bldg 3 Suite 100, Las Vegas, NV 89113. Do not invent Las Vegas pricing.
14. Query: phoenix office furniture. Page: gap. Change: only if GSC shows demand and the homepage cannot own the query. Passage must stay inside locked facts and Phoenix showroom details from `/about/`.
15. Query: used office furniture phoenix. Page: gap. Change: only with owner-approved used-furniture facts already on the calculator: typical $12 per sq ft, delivery and installation quoted separately, limited inventory.

## P2: internal links

16. Query: office furniture cost per square foot. Page: `/`. Change: add a homepage body link to `/office-furniture-cost-per-square-foot/` with that anchor. Footer already links it.
17. Query: office furniture catalog phoenix. Page: `/quiz/`. Change: after the quiz is linked from the rest of the site, add a quiz-to-calculator link that already exists in the quiz footer, and consider a catalog link if it helps the buyer. Do not change quiz copy.

## P3: later monthly work

18. Comparison pages for CORT, AFR, AZ Office, Goodmans, Capital Choice, and The Modern Workspace, only after competitor claims are sourced and dated.
19. Directory list and outreach drafts. Do not submit listings from the agent.
20. Import weekly GSC queries, then push any page-2 queries once positions are real.

## Audit notes from Setup (2026-12-28)

Passed:
- Every indexable HTML page has a unique title, unique meta description, and a matching canonical.
- Indexable titles except `/terms/` sit in the 40 to 60 character range. `/store/` is exactly 60. `/quiz/` is 53 and locked by the quiz guardrail script.
- `sitemap.xml` lists all 13 indexable URLs. `/office-space/` is correctly omitted.
- `robots.txt` allows the listed crawlers and names the sitemap.
- Live crawl returned HTTP 200 for every sitemap URL, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, and `/favicon.svg`.
- `www` and `http` redirect to `https://officebudgetcalculator.com/`.
- Internal path check found no broken root-relative links. Homepage hero images use relative `assets/...` paths, which resolve on `/`.
- JSON-LD on content pages parsed as valid JSON.

Shipped in this Setup PR:
- JSON-LD WebPage + BreadcrumbList on `/privacy/`.
- JSON-LD WebPage + BreadcrumbList on `/terms/`.
- BreadcrumbList added to `/quiz/` JSON-LD.
