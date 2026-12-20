# KultureKatta.com Technical SEO Audit

**Observed:** 19 December 2026  
**Scope:** production and repository evidence for `kulturekatta.com`; Katta Studio excluded.

## Verdict

The crawl/index foundation is sound. The principal technical gaps are incomplete social/entity markup, a broken legacy redirect, no evidence-led `lastModified`, incomplete content data, and unavailable search-console telemetry. There is no basis for a mass URL expansion until the experience model and fact governance are in place.

## Crawl, status and canonicalization

| Control | Evidence | Finding | Action |
|---|---|---|---|
| Canonical origin | HTTP and `www` redirect to HTTPS apex | Pass | Preserve and regression-test |
| Sitemap | `/sitemap.xml`, 30 URLs, all 200 | Pass | Generate `lastModified` only from real content updates |
| Robots | Allows `/`, disallows `/api/`, declares host and sitemap | Pass | Add agent-specific rules only after a policy decision |
| Canonicals | Correct and unique on all sitemap pages sampled exhaustively | Pass | Preserve through data-model migration |
| Not-found | Unknown URLs and unknown dynamic slugs return 404 | Pass | Keep soft-404 tests |
| Filters/search | `/search` uses `noindex,follow` and a base canonical | Pass with limitation | Apply the same rule to future filters; make results data-driven |
| Gallery | 200, `noindex,follow`, coming-soon content | Acceptable interim | Publish/index only when it offers substantive media and context |
| Legacy redirects | Most are coherent 308s | One defect | Change `/universe` to a valid destination or remove until approved |
| Redirect chains | `/universe` → `/kuka-universe` → 404 | Fail | A redirect must terminate at a relevant 200 page |
| APIs | GET returns 405 on active POST-only form routes | Pass | Preserve explicit method contracts |

## On-page metadata

All 30 sitemap URLs had a unique title, meta description, canonical and one H1 during the production crawl. This is materially better than many small-site baselines and should become a CI invariant.

Gaps:

- Root metadata does not provide a reusable Open Graph/Twitter baseline.
- Only the archived Kirigami page exposed Open Graph tags among sitemap URLs.
- Share-image dimensions, alt text and card behavior therefore vary or fall back poorly.
- No explicit organization/site identity graph connects brand, legal entity, founder, contact points and social profiles.

Recommendation: create a root social baseline and allow page-level overrides for archive, event, category and offering templates. Validate rendered markup, absolute image URLs, image dimensions and scraper responses.

## Structured data

Production had no JSON-LD on the 30 sitemap pages. The original, non-sitemap Kirigami route had one `Event` object. After expiry it correctly omitted `EventScheduled` and the active `Offer`; it retained past dates and location.

Recommended graph, subject to visible content and verified data:

- home: `Organization` (legalName, name, URL, logo, verified sameAs, contactPoint) and `WebSite`;
- about/team: `AboutPage` and `Person` only for approved public profiles;
- categories/offerings: `CollectionPage` or `Service` where content genuinely describes a service;
- experience concepts: `Article`/`Service` plus a defined experience entity only where supported;
- occurrences: `Event` with accurate status, dates, place, organiser, performer and offers;
- archive records: past `Event` without an invented completed status or active offer;
- navigation: `BreadcrumbList` on meaningful nested pages;
- FAQs: visible FAQ content may be marked up for semantic clarity, but rich-result eligibility is limited and must not be promised.

JSON-LD must be generated from the same records as visible content, escaped safely, and covered by lifecycle fixtures. Structured data does not guarantee search features.

## Event lifecycle SEO

The current time-based safeguard works for one occurrence. The next model must support:

| Internal state | Indexing/content behavior | Schema behavior |
|---|---|---|
| draft | Not public; noindex if previewable | None |
| coming_soon | Index only with substantive confirmed detail | Usually no `Event` before firm date/place |
| upcoming / enquiries_open / bookings_open | Canonical occurrence page | `EventScheduled`; truthful offer/availability |
| registration_closed | Keep useful page; remove conversion promises | Scheduled event; omit invalid offer or respect `validThrough` |
| sold_out | Keep page and alternatives | `EventScheduled` plus `SoldOut` if an offer remains represented |
| postponed | Preserve URL and explain visibly | `EventPostponed` |
| rescheduled | Preserve URL/history; show new date | `EventRescheduled`, new start date, `previousStartDate` |
| cancelled | Preserve page where user value remains | `EventCancelled` |
| completed | Archive with outcome/evidence | Past `Event`; Schema.org has no `EventCompleted` status |
| available_on_request | Evergreen service/package, not a dated event | `Service`/`OfferCatalog`, not `Event` |

Do not create a new URL for a rescheduled event unless the experience is genuinely a new occurrence. Keep external listing dates synchronized.

## Sitemap and discovery

The sitemap is generated from `app/data/siteMap.ts`, revalidates every 300 seconds and has priorities/change frequencies. It does not expose meaningful last-modified timestamps. Do not stamp every URL with build time: that creates false freshness. Add `lastModified` from a content record only when the main content changes.

The HTML site map is useful and includes route groups. Gallery is shown as coming soon but omitted from XML. Search and gallery are intentionally omitted/noindexed. Archive pagination/filter URLs do not currently create an index surface. Preserve this restraint.

The internal search corpus is manually assembled and incomplete. Generate it from the same published records as the sitemap and navigation. Search results should not become indexable landing pages.

## Images and media

Next Image components include `sizes`, and the audited mobile home load selected a 750 px hero (~47 KB), not the 3840 px fallback visible in raw markup. The earlier “mobile always downloads 3840 px” finding was not reproduced. Still required:

- verify actual requests at desktop/tablet and on team/category pages;
- attach width, height, focal point, caption, credit, rights and consent to each media asset;
- use descriptive alt text only when an image conveys content; empty alt for decoration;
- add image sitemap data only for valuable, licensed, indexable media;
- create stable social-share derivatives; and
- avoid remote stock imagery as evidence of a real KultureKatta experience.

## Local and off-page SEO

Pune is the strongest stated origin and should be evaluated as the first local authority cluster, but only after confirming current service areas, address/GBP eligibility and original Pune evidence. City pages must contain local experiences, venues, facilitators, logistics, proof and useful answers—not swapped city names.

Public event platforms and profiles contain discoverable citations, but details conflict. Establish a listings register containing URL, owner, canonical event, dates, phone/email, status and last checked. Update or retire stale listings where account access permits. Backlink quantity, Google Business Profile state, rankings and referral traffic are unverified.

## Performance and rendering

The application is Next.js 16.2.11 on Netlify. Representative pages render server-side/static content with client components for interaction. A single mobile Lighthouse run showed performance scores 0.61–0.69, LCP 3.35–4.65 s, TBT 0.62–0.67 s and CLS 0. The largest issue was render delay/JavaScript work rather than oversized transfer alone. The first-visit cookie message became the home LCP element.

Actions:

- measure field CWV (LCP, INP, CLS) by route template and device;
- profile hydration and defer non-essential drawers, social widgets and attribution code;
- ensure consent UI is immediately rendered without becoming an oversized LCP candidate;
- set bundle and route-level performance budgets in CI;
- re-run lab tests several times on controlled infrastructure; and
- retain responsive-image verification using actual network requests.

## Search-console and monitoring gap

The audit could not access Google Search Console, Bing Webmaster Tools, Netlify analytics/logs, CrUX route data or an analytics property. Therefore indexing coverage, query demand, crawl anomalies, structured-data enhancements, manual actions, referring pages and real conversions are unverified. Account access and baseline exports are Phase 0 dependencies.

## Priority findings

| Priority | Finding | Requirement |
|---|---|---|
| P1 | Broken `/universe` redirect | REDIR-001 |
| P1 | No governed facts/entities feeding visible content and schema | DATA-001, FACT-001 |
| P1 | Sparse social/entity structured metadata | SEO-001, SEO-002 |
| P1 | Lifecycle lacks explicit operational states | EVENT-001, EVENT-002 |
| P1 | Search/webmaster/field metrics unavailable | ANALYTICS-001, PERF-002 |
| P2 | Sitemap has no evidence-based modification dates | SEO-004 |
| P2 | Search index is manual | SEARCH-001 |
| P2 | Breadcrumb and page-template schema missing | SEO-003 |

## Acceptance baseline

After implementation, every public URL must have an intended status, index directive, canonical, metadata template, schema expectation, navigation/discovery source and lifecycle owner. Redirects must end at a relevant 200 URL in one hop. No public event may advertise a past or unavailable offer. Sitemap, search, archive and schema must derive from the same publication records.
