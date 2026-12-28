# Competitor sitemap snapshots

Snapshot date: 2026-12-28

These files store URL lists extracted from each competitor sitemap on the snapshot date. Diff them on later weekly runs. Do not treat a missing URL as a ranking change until the live page is checked.

| Competitor | Why included | Source sitemap | Snapshot file |
| --- | --- | --- | --- |
| CORT | National office furniture rental and Furniture-as-a-Service | https://www.cort.com/sitemap/index.xml and https://www.cort.com/sitemap/staticpage0.xml | cort-sitemap-index.txt, cort-staticpage-urls.txt |
| AFR Furniture Rental | National commercial office furniture rental, Las Vegas location listed | https://www.rentfurniture.com/sitemap.xml | afr-sitemap-urls.txt |
| Arizona Office (AZ Office) | Phoenix rental, leasing, and space planning | https://azoffice.com/page-sitemap.xml | azoffice-page-sitemap-urls.txt |
| Goodmans | Phoenix furniture rental and space planning | https://www.goodmans.com/sitemaps-1-section-servicePages-1-sitemap.xml | goodmans-servicepages-urls.txt |
| Capital Choice Office Furniture | Ranks with an office furniture budget calculator | https://ccofficefurniture.com/sitemap.xml | capital-choice-sitemap-urls.txt |
| The Modern Workspace | Ranks with a furniture budget estimator | https://themodernworkspace.com/sitemap.xml | modern-workspace-sitemap-urls.txt |

Notes:
- https://www.cort.com/sitemap.xml returned HTTP 403 from this environment. The robots.txt Sitemap line points to https://www.cort.com/sitemap/index.xml, which returned HTTP 200.
- Capital Choice sitemap contained 3,848 URLs on the snapshot date. Most are catalog URLs. The calculator URL present in that sitemap is https://ccofficefurniture.com/office-furniture-budget-calculator/.
- The Modern Workspace sitemap includes https://themodernworkspace.com/tools/budget-estimator.
