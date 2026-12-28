# Easy Spaces SEO context

Site: https://officebudgetcalculator.com
Last grounded: 2026-12-28
Sources: repository files, live URLs crawled on 2026-12-28, and the locked Easy Spaces facts in the Setup brief for this run.

This file records facts with a file or URL. If a live page and a locked fact disagree, the locked fact is the rule for future copy. This Setup run did not rewrite customer-facing claims.

## Product

Easy Spaces Office Space & Office Furniture publishes a free interactive office furniture budget calculator and an 8-question Office Move-In Plan quiz. The calculator helps office admins, operations leads, founders, and commercial real estate tenants and brokers estimate workspace furnishing costs and compare Purchase, Rent-to-Own, and Subscription options.

Sources:
- Setup brief for this run (product statement).
- Homepage title and H1: `index.html`.
- Quiz title and opening screen: `quiz/index.html`.
- `llms.txt` lists the calculator and quiz pages.

The calculator lives on `/` and compares buy outright, rent-to-own, Easy Spaces subscription, and used furniture. Default inputs in the page script are Phoenix Metro, 3,000 sq ft, and a 60-month term. Source: `index.html` (`sqft = 3000`, `term = 60`, `city = 'Phoenix Metro'`).

Active calculator markets in the page script: Phoenix Metro and Las Vegas Metro. Source: `index.html` (`ACTIVE_CITIES`).

The quiz is a standalone page at `/quiz/`. Source: `quiz/index.html`, `assets/quiz.js`. Guardrail script requires the title `Office Move-In Plan Quiz | OfficeBudgetCalculator.com`. Source: `scripts/check-quiz-guardrails.js`.

The catalog at `/store/` shows furniture examples and states that pricing depends on space, layout, and payment path. Source: `store/index.html`. `llms.txt` says the catalog lists no prices.

## Buyer

The Setup brief names office admins, operations leads, founders, and commercial real estate tenants and brokers.

On-site buyer language:
- Homepage: Phoenix and Las Vegas businesses. Source: `index.html`.
- Tenant Rep Partners: people looking for office space. Source: `services/tenant-rep-partners/index.html`.
- Furnished Lease Solutions: landlords and property managers. Source: `services/furnished-lease-landlords/index.html`.
- About: business owners working with Jason Bowman. Source: `about/index.html`.

## Conversion

Primary conversion for this SEO program: complete the calculator or `/quiz/`, then book a 15-Minute Office Budget Call at https://calendly.com/interioravenue/15-minute-office-budget-call.

Sources:
- Setup brief for this run.
- Quiz booking URL: `assets/quiz.js` (`CALENDLY_BASE`) and `scripts/check-quiz-guardrails.js`.

Current on-site booking URLs that differ from that conversion URL:
- Homepage, store, and services embeds use `https://calendly.com/interioravenue/website-inquiry`. Sources: `index.html`, `store/index.html`, `services/index.html`.
- Cost-per-square-foot CTA uses `https://calendly.com/interioravenue/website-inquiry`. Source: `office-furniture-cost-per-square-foot/index.html`.
- `llms.txt` lists `https://calendly.com/interioravenue/website-inquiry`.

This Setup run did not change Calendly URLs.

## Locked Easy Spaces facts

These facts come from the Setup brief. Future copy must follow them.

- Rent-to-Own starts from $349/mo. The customer keeps the furniture. Do not write "$0 upfront".
- Subscription starts from $379/mo. Furniture can be taken back at lease end at no charge. Do not put "$349" and "subscription" in the same sentence.
- Terms: 24 to 60 months standard. A 12-month term is by exception via select finance partners.
- Standard warranty: 10-year standard go-to.
- Standard lead time: 2 to 4 weeks. 7 warehouses nationwide allow adding desks and chairs within a week.
- Proof numbers verified by Jason Bowman: "1,800+ Workspaces" and "26,923+ Desks & Chairs Deployed".
- Keep the term "OfficeStack" out of customer-facing `/quiz/` screens.
- Zero em dashes in copy or markdown.
- SEO titles stay within 40 to 60 characters.

## Facts currently published in this repo

These are what the live files say today. They are recorded so later fact-check runs can find drift. They are not a license to invent new claims.

### Pricing and payment paths on the site

- Rent-to-own from $349/mo. Homepage stats bar and calculator. Source: `index.html`.
- Subscription from $379/mo. Homepage calculator and subscription page. Sources: `index.html`, `services/office-furniture-subscription/index.html`.
- Buy outright planning rate: $20 per sq ft max budget, most projects come in under that. Sources: `index.html`, `office-furniture-cost-per-square-foot/index.html`.
- Used furniture typical price: $12 per sq ft. Delivery and installation quoted separately. Limited inventory. Source: `index.html`.
- Calculator math in `index.html`: buy total = sqft * 20; rent-to-own monthly floor 349; subscription monthly floor 379; used total = sqft * 12. Confirmed by `scripts/check-calc-placeholders.js`.
- Item from-prices on the cost page: chairs $299, desks $699, cubicles $1,500 to $3,000 per station, reception desks $1,999, conference tables $1,200, training tables $425. Source: `office-furniture-cost-per-square-foot/index.html`. Also listed in `llms.txt`.

### Claims on the site that conflict with locked facts

Recorded for later review. Not changed in this Setup PR.

- Several pages still say "$0 upfront" next to rent-to-own or subscription. Examples: `index.html` meta description, `services/office-furniture-subscription/index.html`, `llms.txt`.
- Several pages say the shortest subscription term is 12 months. Examples: `index.html` ("Terms from 12 months"), `services/index.html`, `llms.txt`. Locked fact: 24 to 60 months standard; 12-month by exception.
- Quiz copy in `assets/quiz.js` includes `Subscription from $379/mo on a 60-month term, $0 upfront.` Quiz copy was not changed in this PR.
- Proof numbers on the site currently read "26,923+ chairs" and "1,833+ desks". Sources: `index.html`, `about/index.html`, `assets/quiz.js`. Locked proof numbers are "1,800+ Workspaces" and "26,923+ Desks & Chairs Deployed".
- `llms.txt` says "Installed to date: 26,923+ chairs and 1,833+ desks."
- 10-year warranty and 7 warehouses nationwide were not found in the HTML pages, `llms.txt`, or quiz script during this Setup read.

### Operations, locations, and people

- Standard lead time on service pages: usually 2 to 4 weeks after plan approval. Sources: `services/office-relocation/index.html`, `services/space-planning-3d/index.html`. Homepage: move-in ready in 2 to 4 weeks once the space is set. Source: `index.html`.
- Free consultation and a 3D layout for every project. Sources: `about/index.html`, `services/space-planning-3d/index.html`, `llms.txt`.
- Tenant representation: Easy Spaces can connect visitors with a licensed broker in Arizona or Nevada. Sources: `index.html`, `services/index.html`, `llms.txt`. Tenant matching and lease review described as free for tenants. Source: `services/tenant-rep-partners/index.html`.
- President: Jason Bowman. Sources: `about/index.html`, `llms.txt`.
- Phoenix showroom: 1801 E Camelback Rd Suite 201, Phoenix, AZ 85016, (480) 382-1171. Source: `about/index.html`.
- Gilbert showroom: 2162 E Williams Field Rd Suite #111, Gilbert, AZ 85295, 602-361-5186. Source: `about/index.html`.
- Hours: Monday to Friday, 9 AM to 5 PM. Appointments recommended. Source: `about/index.html`.
- Las Vegas showroom listed on service pages: 8488 Rozita Lee Ave Bldg 3 Suite 100, Las Vegas, NV 89113, by appointment only. Source: `services/office-furniture-subscription/index.html`.
- Email: sales@easyspaces.info. Sources: `index.html`, `llms.txt`.
- Organization URL in homepage JSON-LD: https://easyspaces.info. Source: `index.html`.

## Site architecture

Static HTML. No framework, no blog, no CMS templates. Each route is a folder with `index.html`, except `/office-space/index.html`, which is a noindex client redirect to `/services/tenant-rep-partners/`.

Indexable URLs in `sitemap.xml` on 2026-12-28:
- https://officebudgetcalculator.com/
- https://officebudgetcalculator.com/quiz/
- https://officebudgetcalculator.com/store/
- https://officebudgetcalculator.com/office-furniture-cost-per-square-foot/
- https://officebudgetcalculator.com/services/
- https://officebudgetcalculator.com/services/office-furniture-subscription/
- https://officebudgetcalculator.com/services/tenant-rep-partners/
- https://officebudgetcalculator.com/services/space-planning-3d/
- https://officebudgetcalculator.com/services/furnished-lease-landlords/
- https://officebudgetcalculator.com/services/office-relocation/
- https://officebudgetcalculator.com/about/
- https://officebudgetcalculator.com/privacy/
- https://officebudgetcalculator.com/terms/

`robots.txt` allows `/` for `*`, Googlebot, Google-Extended, GPTBot, OAI-SearchBot, PerplexityBot, and ClaudeBot, and points to the sitemap.

`CNAME` is `officebudgetcalculator.com`. Live crawl on 2026-12-28: `https://www.officebudgetcalculator.com/` and `http://officebudgetcalculator.com/` both resolved to `https://officebudgetcalculator.com/`.

Repo checks:
- `node scripts/check-quiz-guardrails.js`
- `node --test scripts/check-calc-placeholders.js`

## Competitors found on 2026-12-28

Interior Avenue (`interioravenue.net`) appeared in Phoenix rent-to-own search results and shares Calendly branding with this site. It is treated as a related Easy Spaces property, not as a competitor.

1. CORT: national office furniture rental and Furniture-as-a-Service. Pages: https://www.cort.com/office-furniture-rental and https://www.cort.com/furniture-as-a-service. Las Vegas warehouse page: https://stores.cort.com/nevada/las-vegas/. Sitemap: https://www.cort.com/sitemap/index.xml.
2. AFR Furniture Rental: commercial office furniture rental. Page: https://www.rentfurniture.com/office/. Locations page lists Las Vegas / Henderson. Sitemap: https://www.rentfurniture.com/sitemap.xml.
3. Arizona Office (AZ Office): Phoenix rental, leasing, and space planning. Pages: https://azoffice.com/services/rental-and-leasing/ and https://azoffice.com/services/office-space-planning-and-design-services/. Showroom listed at 3920 E Broadway Rd, Phoenix, AZ 85040.
4. Goodmans: Phoenix furniture rental with space planning and a purchase option. Page: https://www.goodmans.com/services/furniture-rental. Address listed: 1400 E Indian School Rd, Phoenix, AZ 85014.
5. Capital Choice Office Furniture: office furniture budget calculator. Page: https://ccofficefurniture.com/office-furniture-budget-calculator/. Sitemap includes that URL.
6. The Modern Workspace: furniture budget estimator. Page: https://themodernworkspace.com/tools/budget-estimator. Sitemap includes that URL.

Also observed, not added as a primary competitor this run: Collaborative Office Interiors Houston calculator at https://collaborative-office.com/office-furniture-cost-calculator/.

Sitemap snapshots: `seo/competitors/`.

## Search Console and weekly data

This `seo/` folder is ready for weekly Google Search Console imports from Nolan's Researcher agent. Volume, difficulty, and current position stay `TBD (from Nolan weekly GSC report)` until those imports land. Do not guess those numbers.

AI answers in `seo/ai-prompts.md` have not been checked yet. Record assistant answers on the first weekly AI check.

## Guardrails for later runs

- Ship mode for this Setup run: PR for review only. Do not merge or deploy from the agent.
- Do not change locked pricing, quiz copy, or brand claims without an explicit owner request.
- Keep SEO titles within 40 to 60 characters.
- Future content briefs in `seo/backlog.md` must include passage optimization (short 2-3 sentence self-contained answers) and semantic triples (clear subject-verb-object sentences for AI Overviews and LLM citations).
- Keep "OfficeStack" out of customer-facing `/quiz/` screens.
- No em dashes in copy or markdown.
