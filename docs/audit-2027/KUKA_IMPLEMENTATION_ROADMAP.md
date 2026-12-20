# KultureKatta.com Implementation Roadmap

## Principles

- No content scale before facts, entities and ownership.
- Fix broken or misleading behavior before adding features.
- Generate visible content, schema, search and sitemap from one source.
- Every release has measurable acceptance criteria and a rollback owner.
- Founder-dependent work remains blocked, not guessed.

## Phase 0 — Decisions and baselines (1–2 weeks)

**Outcome:** a safe, measurable programme.

- Complete [KUKA_FOUNDER_INPUTS_REQUIRED.md](./KUKA_FOUNDER_INPUTS_REQUIRED.md).
- Assign owners for content, events, legal/privacy, media rights, analytics and releases.
- Record the production deployment SHA and hosting/project ownership.
- Obtain read-only baselines from Search Console, Bing, analytics/Meta and Netlify.
- Approve official contacts, team, legal/brand language, price policy, Pune status, vertical list and crawler policy.
- Freeze a machine-readable route inventory and redirect map.
- Decide whether occurrence URLs remain under `/experiences/` or move to `/events/`.

**Exit gate:** critical facts and owners approved; unavailable inputs recorded with explicit blockers; no guessed vertical or archive content.

## Phase 1 — Integrity and observability (1 sprint)

**Outcome:** no known broken journeys; reliable release evidence.

- Fix `/universe` to terminate at a relevant 200 destination.
- Add deployment SHA/build identity to internal observability or response metadata.
- Establish GA4 (if approved), Search Console, Bing and consent-mode/event governance.
- Standardize conversion events for every successful form and failure state.
- Add durable rate limiting/idempotency/submission identifiers appropriate to Netlify/serverless.
- Create route, redirect, metadata and production smoke gates.
- Remove/retire the unused duplicate route test helper and update coverage documentation.

**Exit gate:** redirect crawler has no chains/404 targets; release SHA is traceable; form success/failure can be reconciled without exposing personal data.

## Phase 2 — Source of truth and lifecycle (2–3 sprints)

**Outcome:** one governed operational model.

- Implement typed/validated entities from the data-model proposal.
- Add the BusinessFact register and content owner/review dates.
- Model draft, coming soon, upcoming, booking/enquiry, closed, sold out, postponed, rescheduled, cancelled, awaiting outcome and verified archive states.
- Add recurrence as series plus occurrence records.
- Generate sitemap, search corpus, archive and event schema from published records.
- Add lifecycle warnings and manual override audit history.
- Preserve current Kirigami and legacy URL behavior with tested redirects.

**Exit gate:** lifecycle fixtures pass; no active offer survives an invalid state; a past date cannot automatically assert occurrence; all generated surfaces agree.

## Phase 3 — Technical discoverability and performance (1–2 sprints)

**Outcome:** complete metadata/entity foundation and faster key journeys.

- Add root and template-level Open Graph/Twitter metadata with stable images.
- Add Organization/WebSite, Breadcrumb, Service and Event JSON-LD from verified data.
- Add truthful content update timestamps to sitemap records.
- Profile and reduce client/hydration work; defer non-critical interactions.
- Redesign first-visit consent rendering so it does not dominate LCP while preserving informed choice.
- Add route-template performance budgets and field CWV/RUM reporting.
- Complete manual WCAG 2.2 AA evaluation and remediation.

**Exit gate:** schema validates and matches visible content; representative mobile lab median meets agreed budgets; no critical/serious accessibility defects; field baseline is collecting.

## Phase 4 — Archive and authority (ongoing, first tranche 2–4 sprints)

**Outcome:** credible evidence of what KultureKatta does.

- Ingest historic events from June 2024 onward using founder records.
- Confirm whether each advertised event occurred; add approved facilitator, venue, media, outcome and testimonial evidence.
- Reconcile owned profiles and external event listings.
- Build facilitator/partner profiles only with approval.
- Publish original field notes and process explainers.
- Expand internal links from families, concepts and local pages to verified archive evidence.

**Exit gate:** every public archive claim has a source and review owner; all media/testimonials have permission; stale external listings have an action status.

## Phase 5 — Evergreen, private, organisation and Pune growth (ongoing)

**Outcome:** useful landing journeys that match real supply and demand.

- Publish the highest-evidence evergreen concepts first.
- Create package pages only for stable, sellable offers.
- Add organisation case evidence and decision content with permission.
- Add private occasion guidance and transparent price variables after approval.
- Launch Pune content only with confirmed service scope and original local evidence.
- Launch KuKa Universe only when all names/definitions and enough substantive inventory are approved.
- Improve data-driven search and curated Moods & Moments discovery.

**Exit gate:** each page passes the publication gate, has inventory/evidence, a conversion purpose, metadata/schema, internal links and analytics.

## Phase 6 — Experiments and continuous optimisation

**Outcome:** measured improvement rather than uncontrolled page growth.

- Test CTA language, enquiry qualification and package presentation.
- Use query/enquiry data to refine answer blocks and navigation.
- Consider IndexNow for high-frequency event changes.
- Run a controlled `llms.txt` experiment only after canonical data is stable.
- Sample AI/search answers for fact accuracy and correct controlled sources.
- Review redirects, stale records, crawler policy, field CWV and accessibility quarterly.

## Dependency chain

```text
Founder facts + owners
        ↓
Data model + lifecycle ──→ schema/search/sitemap
        ↓                         ↓
Verified archive ─────────→ authority content
        ↓                         ↓
Evergreen/packages/local ──→ CRO and discovery experiments
```

## Release controls

Every phase release requires:

- clean route/redirect crawl;
- metadata, canonical, robots and schema assertions;
- lifecycle date-boundary tests;
- form and analytics contract tests using non-production sinks;
- responsive keyboard and screen-reader spot checks;
- performance comparison against a recorded baseline;
- production smoke check tied to a deployment SHA; and
- a rollback decision and content owner.

## Success measures

Foundation: zero broken redirect targets, 100% deployment traceability, full fact ownership, all form outcomes observable.  
Authority: percentage of archive records verified, media permission coverage, facilitator/profile review freshness.  
Discovery: indexed substantive entities, non-branded impressions/clicks, valid event enhancements, accurate AI/search answers.  
Experience: field CWV pass rate, form completion/error rate, qualified enquiries, accessibility defect closure.  
Governance: stale facts, overdue reviews, status/listing mismatches and correction time.

Estimates are sequencing guidance, not a commitment. Resourcing, CMS choice, historic-data quality and founder review speed can materially change them.
