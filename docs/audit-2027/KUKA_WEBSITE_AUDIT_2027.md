# KultureKatta.com Website Optimisation Audit and Plan — 2027

**Audit date:** 19 December 2026  
**Scope:** `kulturekatta.com` only. Katta Studio properties and URLs were deliberately excluded.  
**Mode:** read-only review of application code, content, configuration, dependencies, tests, Git state, the public production site, and public corroborating sources. No application or production changes were made.

## Executive finding

The site is technically healthy at the route level and has a strong accessible foundation, but its content system is not yet capable of representing the full KultureKatta business. All 30 sitemap URLs returned 200 in production, with unique titles, descriptions, canonicals and one H1. HTTPS/apex redirects, robots.txt, sitemap.xml, custom 404s, form method handling and the expired Kirigami experience safeguards work. The former stale-event failure has been corrected.

The main constraint is now data and governance, not presentation. Nine broad category pages and three adjacent offerings exist, while the archive contains only one structured occurrence and the historical data file is empty. There is no canonical model for evergreen concepts, occurrences, recurrence, packages, cities, facilitators, venues, proof, media consent or the proposed 14 KuKa verticals. This prevents accurate discovery, durable event operations, local authority, rich structured data and evidence-led answer content.

There is one confirmed broken redirect: `/universe` returns 308 to `/kuka-universe`, which returns 404. Site-wide Open Graph/Twitter metadata and structured data are sparse. Analytics are limited to consented Meta Pixel behavior visible in code; GA4, Search Console, Bing Webmaster Tools and business dashboards could not be verified. Mobile Lighthouse lab performance was 0.61–0.69 on four representative pages, with 3.35–4.65 s LCP and about 0.62–0.67 s TBT. Accessibility scored 1.00 in those lab runs, but that is not a WCAG conformance claim.

## Audit questions and answers

### 1. Is production technically reachable and indexable?

Yes. `https://kulturekatta.com` is the canonical origin. HTTP and `www` each redirect to HTTPS apex. The public site is served through Netlify with Next.js response headers. `robots.txt` allows public crawling and disallows `/api/`; `sitemap.xml` contains 30 canonical URLs. Every sitemap URL returned 200 during the audit. Search and gallery intentionally use `noindex,follow`; unknown routes return 404.

The exact production deployment commit is **unverified** because no deployment dashboard was available. The local audit branch is `separate-katta-studio` at `9f558c980e2e80a02f3c156a3956d0c684ec1da3`. Its tree exactly matches remote `main` commit `3a534af2c438312b056a094dedbc813a4a2e4eae`, even though the commit IDs differ. Production behavior matches that tree on the tested routes.

### 2. Does routing protect event expiry?

For the current Kirigami occurrence, yes:

- upcoming and home listings automatically exclude it after its end time;
- the event page removes enquiry UI, FAQ booking language and the mobile CTA;
- its canonical moves to the archive record;
- the enquiry API returns 410 before processing a submission;
- the archive record is derived automatically; and
- legacy Kirigami paths return permanent redirects.

The original event route remains 200 and canonicalizes to its archive. This is a defensible migration bridge, although a future canonical occurrence model should make the relationship explicit. There are no modeled states for draft, coming soon, sold out, registration closed, postponed, rescheduled, cancelled, recurring, or available on request. Completion is inferred only from time. A founder must confirm whether an event actually occurred; elapsed time alone must not publish an attendance or success claim.

### 3. Is the information architecture sufficient?

Not yet. Current routes support nine experience categories (`workshops`, `food`, `walks`, `talks`, `words`, `sound`, `stories`, `movement`, `games`), plus wellness, festive and custom combination pages. They are useful discovery surfaces but are not backed by reusable experience entities. Homepage cards mention multiple past experiences that have no archive record. Search uses a manually maintained list and therefore cannot reliably discover new entities.

The recommended architecture separates an evergreen **Experience** from a dated **Occurrence**, a verified **ArchiveRecord**, a sellable **Package**, and a not-yet-public **ConceptDraft**. Mood, moment, audience, occasion, format, purpose, season, city and vertical become facets rather than duplicate pages. See [KUKA_INFORMATION_ARCHITECTURE.md](./KUKA_INFORMATION_ARCHITECTURE.md) and [KUKA_EXPERIENCE_DATA_MODEL_PROPOSAL.md](./KUKA_EXPERIENCE_DATA_MODEL_PROPOSAL.md).

### 4. Are business claims reliable?

Live pages no longer show the earlier unsubstantiated `400+`, `50+`, `25+`, `3 cities` or `4.8` claims. That is a material improvement. However, there is no governed business-fact register with source, owner and last-reviewed date. Founder/team data, founding date, operational cities, official contact channels, the `₹15,000` private-experience starting price, the 14 vertical names, archive outcomes and media permissions still require explicit ownership and evidence.

Public sources corroborate that Vidula Tade is associated with KultureKatta and that multiple events were advertised, but third-party profiles conflict with the live site on team membership, email, phone and the relationship to Katta Studio. These are leads for verification, not publication authority. See [KUKA_CONTENT_ACCURACY_REGISTER.csv](./KUKA_CONTENT_ACCURACY_REGISTER.csv).

### 5. How strong are SEO, answer-engine and AI-discovery foundations?

Core crawlability is good. Metadata uniqueness and canonicals are strong across sitemap URLs. The main gaps are:

- 29 of 30 sitemap URLs had no Open Graph metadata; the archive page was the exception;
- none of the 30 sitemap URLs emitted JSON-LD;
- the non-sitemap original Kirigami route emitted one `Event` object, correctly omitting an active offer after expiry;
- the sitemap has no meaningful `lastModified` values;
- breadcrumb structure is visual/content-led rather than machine-readable;
- evergreen activity and facilitator evidence is too thin for useful entity-level answers;
- no explicit policy exists for OAI-SearchBot, GPTBot or other AI crawlers; and
- no search-console evidence was available to confirm indexing, queries or enhancements.

The answer-engine plan is ordinary good publishing: clear entity pages, accurate short answers, named expert/facilitator evidence, original field notes, cited facts, dates, locations, accessible media and truthful structured data. There is no special “AI SEO” markup and no requirement to publish `llms.txt`. It may be tested later, but is P4 while core data remains incomplete. See [KUKA_AEO_GEO_LLMO_AIO_AUDIT.md](./KUKA_AEO_GEO_LLMO_AIO_AUDIT.md).

### 6. Can the site convert and measure demand?

Forms cover contact, private experiences, organisations, partners, floating contact and a scheduled-event enquiry. Server code cleans inputs, validates fields, escapes email content, uses honeypots and a one-second time trap, and sends acknowledgements. Campaign parameters are retained for 30 days in local storage and included in email. The in-memory IP limit is not durable across serverless instances, and no idempotency key or persistent submission record was found.

Meta Pixel PageView behavior is consent-gated. The Kirigami form emits a Lead event; comparable conversion events were not found consistently across other forms. GA4, GTM, Search Console, Bing Webmaster Tools, CRM delivery records and conversion dashboards were not verifiable. This makes demand, source quality, form failure and assisted conversion impossible to assess from the repository alone.

### 7. Are accessibility and performance acceptable?

The implementation includes semantic landmarks, a skip link, labels, focus handling, accessible navigation/dialog behavior, keyboard-aware controls, a consent UI and a `prefers-reduced-motion` stylesheet rule. Automated accessibility tests are substantial. Four mobile Lighthouse runs scored 1.00 for accessibility, best practices and SEO.

This does not establish WCAG 2.2 AA. Manual keyboard, screen-reader, zoom/reflow, contrast, error recovery, reduced-motion and touch-target verification is still required. Performance needs work: representative mobile lab scores were 0.61–0.69, LCP was 3.35–4.65 seconds and TBT was 0.62–0.67 seconds. The home page's first-visit cookie description became the LCP element; the other pages' LCP elements were text. A responsive 750 px hero was downloaded on mobile, so the prior claim that a 3840 px hero was necessarily fetched was not reproduced. Field CWV and INP remain unverified.

## Production evidence snapshot

| Check | Result | Classification |
|---|---|---|
| Sitemap URLs | 30; all returned 200 | Confirmed in production |
| Titles/descriptions/canonicals/H1 | Unique title, description, canonical and one H1 on all 30 | Confirmed in production |
| robots.txt and sitemap.xml | Reachable and coherent | Confirmed in production |
| HTTPS/apex redirects | HTTP and `www` redirect to HTTPS apex | Confirmed in production |
| Unknown route | Custom 404 with HTTP 404 | Confirmed in production |
| `/universe` | 308 → `/kuka-universe` → 404 | Confirmed defect |
| Search/gallery | 200 with `noindex,follow` | Confirmed in production |
| API GET requests | 405 for active form endpoints | Confirmed in production |
| Expired experience enquiry | Source and automated tests require 410 | Repository-confirmed; no destructive production POST made |
| Open Graph | Present on 1/30 sitemap URLs | Confirmed in production |
| JSON-LD | 0/30 sitemap URLs; 1 on the original event route | Confirmed in production |
| Hosting | Netlify headers with Next.js | Confirmed in production |
| Deployment SHA | Not exposed | Unverified |

## Performance snapshot

Single-run mobile lab observations from 19 December 2026; these are diagnostic, not field CWV:

| URL | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS | Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 0.61 | 1.00 | 1.00 | 1.00 | 4.65 s | 0.62 s | 0 | 270 KB |
| `/experiences` | 0.68 | 1.00 | 1.00 | 1.00 | 3.36 s | 0.64 s | 0 | 213 KB |
| `/for-organizations` | 0.69 | 1.00 | 1.00 | 1.00 | 3.35 s | 0.63 s | 0 | 219 KB |
| `/private-experiences` | 0.67 | 1.00 | 1.00 | 1.00 | 3.41 s | 0.67 s | 0 | 213 KB |

## Existing documentation and test posture

The repository contains design, redesign, patch and installation notes. They are implementation history, not a governed requirements source. `AUTOMATED_TEST_COVERAGE.md` is partially stale: it describes five Lighthouse routes while the current runner contains four and includes counts that no longer represent the current application. `tests/e2e/helpers/site.ts` is the active route helper; `tests/e2e/site.ts` appears to be an unused duplicate.

The Playwright suite covers route health, SEO infrastructure, forms, responsive behavior, accessibility, API contracts, visual behavior and gaps. Important missing or incomplete controls are full Open Graph/Twitter assertions, lifecycle-state schema fixtures, data-governance checks, external analytics verification, deployment-SHA traceability, CrUX/RUM monitoring and manual accessibility evidence. Tests were inspected but not executed because this audit was explicitly read-only.

## Editorial and newsletter readiness

The site has enough thematic breadth for a future Field Notes/Journal, but not yet a publication system. There is no editorial route, author/reviewer model, article taxonomy, newsletter subscription flow, preference centre, consent record or send-platform integration in the audited repository. Starting a high-volume blog now would amplify the same evidence and taxonomy gaps found in experience data.

Recommended first formats are verified experience recaps, customer guides, artist/facilitator interviews, venue/collaboration stories, approved case studies, occasion guides and Pune-specific guides. Every piece should connect to a governed vertical, experience, occurrence, archive record, person, place or package. Workplace content must stay inside KultureKatta's actual expertise in designed experiences, participation, connection and belonging; generic HR advice would be off-scope.

A newsletter should begin only when there is an accountable editor, a sustainable cadence, a defined reader promise, a lawful opt-in and unsubscribe/preference process, data retention rules, a sending provider and measurable links back to canonical site content. It should distribute original site content, not create facts that exist only in email. See requirement `EDITORIAL-001`.

## SXO, UX and customer journeys

The design system and brand personality should be preserved; this audit does not recommend a redesign. Navigation is compact, mobile behavior is deliberate, search is accessible, empty upcoming states avoid selling expired inventory, and audience-specific pages exist. The largest friction is uncertainty: illustrative ideas are not clearly distinguished from currently bookable/repeatable offers, evidence is thin, and form success cannot be measured consistently.

| Journey | Current path | Main friction | Recommended progression |
|---|---|---|---|
| Corporate decision-maker / HR | Home or nav → For Organizations → detailed form | No packaged options, proof, lead-time/pricing variables or cases | Audience/use case → verified package/case → logistics/objections → contextual enquiry |
| Private group host / family | Home or nav → Private Experiences → detailed form | Illustrative cards and ₹15,000 claim are not tied to live packages | Occasion/audience → available options → inclusions/price variables/accessibility → contextual enquiry |
| Public participant | Home/upcoming → empty state or event | Empty calendar is honest but has no notification preference; booking vs enquiry must remain explicit | Empty state → archive/evergreen alternatives → optional consented update signup; event → availability/terms → enquiry/booking |
| Artist/facilitator | Footer/home → Partner With Us → form | Broad invitation; selection process, rights and response expectations absent | Partner type → criteria/process → rights/safety expectations → contextual proposal form |
| Venue/space collaborator | Partner With Us → form | Venue requirements and collaboration model are unclear | Venue fit/accessibility/capacity expectations → examples → contextual venue form |
| General enquiry | Contact or floating drawer | Multiple pathways are useful but can duplicate submissions and analytics | Quick routing choice → appropriately short/detailed form → traceable outcome |

Search should be generated from current records; archive filters should explain zero results and preserve user selections. Related experiences should come from shared taxonomy plus availability, not arbitrary page lists. FAQs should answer observed objections and stay synchronized with terms. A quick-enquiry route can complement detailed forms only if it asks the minimum needed to route a response and does not create a second untracked workflow.

## Forms and conversion detail

Audited pathways are general contact, floating contact, private experience, organisation inquiry, partner inquiry, Kirigami experience enquiry, retired work-with-us, phone, email, WhatsApp and social links. Active forms use server-side cleaning/validation, required fields, honeypots, a one-second time trap, an in-memory IP limit, Resend delivery/acknowledgement, campaign attribution and privacy links. The event API rejects the expired Kirigami occurrence with 410. No production enquiry was submitted.

Required preview-environment verification remains: accessible inline and summary error announcements, loading/double-click behavior, field retention after failure, clear/reset behavior, provider and acknowledgement failure, safe retries, mobile keyboard/input modes, contextual prefill, consent wording and a distinction between enquiry and confirmed booking. The in-memory rate limit is insufficient for distributed serverless enforcement. No empty-calendar notification form was found. WhatsApp/call/email click conversion tracking was not evident. Requirements `CRO-001` through `CRO-003` and `SXO-001` cover the changes.

## Prioritised conclusion

There is no confirmed open P0 outage. The historical P0 expired-event risk is now safeguarded. The first implementation release should fix the broken `/universe` redirect, establish the business-fact and experience/occurrence source of truth, add durable lifecycle states, instrument all conversion paths, add site/entity structured data and record the deployment SHA. Content expansion should begin only after the founder supplies the vertical list, event archive, proof, permissions, official channels, team facts and price policy.

The complete, testable requirement register is [KUKA_OPTIMISATION_REQUIREMENTS.csv](./KUKA_OPTIMISATION_REQUIREMENTS.csv); sequencing is in [KUKA_IMPLEMENTATION_ROADMAP.md](./KUKA_IMPLEMENTATION_ROADMAP.md).

## Evidence method and limitations

Evidence classes used throughout the deliverables:

- **Confirmed — production:** directly observed on the public site on the audit date.
- **Confirmed — repository:** directly observed in source, configuration, dependency or test files.
- **Corroborated — external:** found in a public third-party source but not authoritative for publication.
- **Opportunity:** a recommendation, not a statement of present fact.
- **Founder required:** cannot be safely resolved from technical or public evidence.
- **Unverified:** requires an unavailable account, dashboard, record or manual test.

No form was submitted, no external party was contacted, no analytics or webmaster account was accessed, and no application file was changed. Search result snippets can be stale. Public event listings do not prove that an advertised event occurred. Lighthouse was one synthetic run per route. Production could change after the stated audit time.

## Sources consulted

Repository evidence includes `app/`, `tests/`, `next.config.ts`, `package.json`, Git refs and the local Next.js 16.2.11 documentation under `node_modules/next/dist/docs/`, including Metadata, images, JSON-LD, redirects, route handlers, robots and sitemap guidance.

Official external guidance:

- [Google Event structured data](https://developers.google.com/search/docs/appearance/structured-data/event)
- [Google structured-data introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google robots meta guidance](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [Google image SEO](https://developers.google.com/search/docs/appearance/google-images)
- [Google helpful-content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google AI-features guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google generative-AI controls](https://developers.google.com/search/docs/fundamentals/gen-ai-controls)
- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots)
- [Bing IndexNow](https://www.bing.com/webmasters/help/indexnow-0z209wby)
- [Schema.org EventStatusType](https://schema.org/EventStatusType)

Public corroboration sampled: the KultureKatta LinkedIn company page, HEN India’s Vidula Tade profile, and event listings from BookMyShow, AllEvents, Townscript, StayHappening and Times of India. Their facts require founder approval and rights review before reuse.

## Brief reconciliation

The 32 requested audit areas are covered as follows: scope/method/production/Git in this document; complete routes in the route inventory; facts in the accuracy register; technical SEO in the technical audit; AEO/GEO/LLMO/AIO and crawler policy in the AI audit; IA and URL strategy in the IA document; entities/lifecycle/schema in the data-model proposal; editorial/newsletter, SXO journeys, CRO, performance, accessibility, analytics, security and test gaps in this audit and the requirement register; sequencing in the roadmap; regression gates in the test plan; founder decisions in the founder-input document; and leadership implications in the executive summary. Each recommendation intended for implementation has an ID, status, dependency, acceptance criterion, test and phase in the register.
