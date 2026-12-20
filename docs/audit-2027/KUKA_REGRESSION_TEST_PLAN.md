# KultureKatta.com Regression Test Plan

## Objective

Prevent route, event-lifecycle, factual, accessibility, performance and measurement regressions as the content model expands. Existing Playwright coverage should be retained and consolidated; this plan specifies missing release gates.

## Environments and evidence

- **Unit/fixture:** deterministic date/time and content-schema validation.
- **Preview:** full route and interaction suite with email/analytics test sinks.
- **Production smoke:** read-only GET/HEAD checks plus synthetic test events only where explicitly approved.
- Record application commit, deployment ID, test time, base URL, browser/device and fixture version.
- Never submit personal data or trigger real emails during routine production smoke tests.

## Route contract tests

For every row in `KUKA_ROUTE_INVENTORY.csv`:

- expected status and redirect destination;
- maximum one redirect to a relevant 200 page;
- unique title, description, canonical and H1 where indexable;
- intended robots directive and sitemap membership;
- valid internal navigation destination;
- 404 for unknown dynamic slugs and malformed identifiers; and
- API method contract (405/410/validation response as applicable).

P0 assertion: `/universe` must never terminate at 404 after REDIR-001 is closed.

## Lifecycle matrix

Freeze time around every transition boundary and test:

| State | Listing | Page CTA | API | Canonical/archive | Schema |
|---|---|---|---|---|---|
| draft | absent | inaccessible | rejects | none | none |
| coming soon | configured teaser only | no false booking | rejects unless enabled | self if public | no premature Event |
| bookings/enquiries open | upcoming | active | accepts valid once | self | Scheduled + valid offer |
| registration closed | upcoming if event future | closed message | 410/closed | self | no active invalid offer |
| sold out | upcoming | waitlist/alternative only | policy-specific | self | SoldOut where represented |
| postponed | visible with explanation | disabled/updated | policy-specific | same URL | EventPostponed |
| rescheduled | new date visible | correct action | correct occurrence | same URL/history | EventRescheduled + previous date |
| cancelled | status visible | disabled | 410 | preserve useful URL | EventCancelled |
| ended, outcome unverified | absent from upcoming | no booking | 410 | review queue | no invented completed status |
| verified archive | archive | relevant follow-up only | 410 | archive canonical policy | past Event, no active offer |

Add timezone, daylight/date boundary, missing end date and recurrence exceptions. Test manual overrides and audit logs.

## Content/data validation

- Required fields by publication type.
- Business fact must have source, owner, approval and review date.
- Price/city/contact/team claims must resolve to approved fact IDs.
- Attendance/rating/outcome cannot publish without evidence.
- Media and testimonials require current permission.
- Deleted/deprecated taxonomy terms have mappings.
- Search, sitemap, schema and page output include the same published IDs.
- Drafts and concept ideas never leak into public output.

## Metadata and structured data

- Root Open Graph/Twitter fallback on every indexable page.
- Correct page-specific share image and absolute URL.
- Organization/WebSite stable IDs and only approved `sameAs` URLs.
- Breadcrumb positions/URLs match visible hierarchy.
- Event fields/status/offers match lifecycle and visible content.
- JSON-LD serialisation escapes unsafe `<` input.
- Schema validation snapshots are semantic, not brittle full-string snapshots.
- Sitemap `lastModified` changes only when main content changes.

## Forms, privacy and analytics

Test each form for valid submission, required fields, length/format boundaries, honeypot, time trap, rate limit, duplicate/idempotent submission, mail-provider failure and acknowledgement failure. Assert server-side sanitisation and no PII in logs/analytics.

For every consent state, assert allowed/blocked PageView and conversion events. Confirm one conversion per accepted submission with form ID, occurrence/package ID, source/medium and anonymous submission ID. Validate campaign expiry and landing/referrer handling. Do not expose message body, email or phone to analytics.

## Accessibility

Automated checks on every template plus manual checks per release:

- keyboard order, visible focus, skip link, menus, drawers and modals;
- screen-reader names, landmarks, headings, live errors and success states;
- 200%/400% zoom and reflow;
- contrast, non-color cues and forced-colors behavior;
- reduced motion and animation pause;
- touch targets and mobile orientation;
- form recovery and error association; and
- meaningful image alternatives and empty decorative alts.

Track WCAG 2.2 AA success criterion, severity, evidence, owner and retest date. Lighthouse/axe passing is not conformance.

## Performance

Run at least three controlled mobile samples for home, hub, category, occurrence, archive, organisation, private and search templates. Track median LCP, INP proxy/TBT, CLS, TTFB, transfer and JS execution. Validate actual responsive-image requests.

Initial suggested CI budgets, to be calibrated after profiling:

- no regression greater than 10% against the approved route-template baseline;
- CLS ≤ 0.1;
- compressed transfer and JavaScript budgets per template;
- no unexpected third-party request before consent; and
- field CWV reporting segmented by template after sufficient data.

Do not fail releases on one noisy remote Lighthouse run alone; use controlled repeat samples and investigate material change.

## Visual regression

Maintain reviewed baselines for desktop/mobile at key templates and states, including empty upcoming, event active/closed/sold out/cancelled, form errors/success, cookie choices and long translated/content strings. Mask only genuinely nondeterministic content. A human must approve baseline updates.

## Security/resilience checks

- Method restrictions and content-type/size validation.
- Durable distributed rate limiting behavior.
- Idempotency and replay behavior.
- Email HTML escaping and header injection resistance.
- Secrets absent from client bundles/logs.
- Safe error messages and no stack leakage.
- Dependency, CSP/header and third-party review in the wider security programme.

## Production monitoring

- Hourly/daily critical route and redirect checks.
- Event-status mismatch alert after transition boundaries.
- Form delivery/error-rate alert without PII.
- Sitemap fetch and index coverage review.
- Web-vital, JavaScript error and deployment regression alerts.
- Quarterly broken-link, external-listing, accessibility and fact-freshness review.

## Existing-suite actions

Keep the current E2E, route-health, SEO, accessibility, form, responsive and visual suites. Update `AUTOMATED_TEST_COVERAGE.md` to match executed reality. Consolidate on `tests/e2e/helpers/site.ts`, remove the apparently unused duplicate only after import verification, and add tests for social metadata, all lifecycle schema states, search-data generation, deployment identity and consented conversion parity.

## Release sign-off

A release is blocked by: a P0/P1 route failure; false event availability; a broken form/API contract; an unapproved public fact; critical/serious accessibility regression; consent violation; invalid canonical/index directive; or schema materially contradicting the page. The release owner records accepted lower-severity deviations with an expiry date.
