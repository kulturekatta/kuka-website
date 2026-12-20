# KultureKatta Experience Data Model Proposal

## Goal

Create one source of truth that can drive pages, search, navigation, sitemaps, structured data, forms, archives and reporting without duplicating facts.

## Core entities

### BusinessFact

`id`, `subject`, `claim`, `value`, `scope`, `sourceType`, `sourceReference`, `evidenceDate`, `owner`, `approvedBy`, `approvedAt`, `reviewAfter`, `public`, `notes`.

Use for founding date, legal name, official channels, cities, counts, prices, ratings and other changeable claims. Counts should be computed where possible, not typed into prose.

### Vertical

`id`, `name`, `slug`, `definition`, `aliases`, `status`, `sortOrder`, `owner`.

The founder must supply the 14 approved values and the Wellness replacement. Stable IDs prevent name changes from breaking relationships.

### ExperienceFamily

Broad discovery category such as workshops or walks: `id`, `name`, `slug`, `definition`, `aliases`, `status`.

### Experience

Evergreen concept: `id`, `name`, `slug`, `summary`, `description`, `familyIds`, `verticalIds`, `taxonomyIds`, `defaultDuration`, `groupRange`, `languages`, `accessibility`, `safety`, `materials`, `ageGuidance`, `facilitatorIds`, `mediaIds`, `availabilityMode`, `owner`, `reviewedAt`, `publicationStatus`.

### Occurrence

A dated delivery: `id`, `experienceId`, `slug`, `startAt`, `endAt`, `timezone`, `venueId`, `deliveryMode`, `capacity`, `registrationOpensAt`, `registrationClosesAt`, `lifecycleStatus`, `offerIds`, `facilitatorIds`, `externalListingIds`, `termsId`, `supersedesOccurrenceId`, `previousStartAt`, `statusNote`, `publishedAt`, `updatedAt`.

### Series

For recurrence: `id`, `experienceId`, `name`, `recurrenceRule`, `timezone`, `defaultVenueId`, `defaultOffer`, `status`. Generate individual occurrences so each date has truthful availability and a stable identifier.

### ArchiveRecord

Verified editorial record linked one-to-one with an occurrence where possible: `id`, `occurrenceId`, `occurred` (`confirmed`, `did_not_occur`, `unverified`), `outcomeSummary`, `attendance` plus evidence, `facilitatorIds`, `venueId`, `mediaIds`, `testimonialIds`, `publishedAt`, `verifiedBy`, `verifiedAt`. Never infer `occurred=confirmed` from elapsed time.

### Package

An available-on-request offer: `id`, `name`, `slug`, `audience`, `occasionIds`, `experienceIds`, `groupRange`, `durationOptions`, `inclusions`, `exclusions`, `pricePolicy`, `leadTime`, `serviceAreas`, `customisation`, `status`, `owner`, `reviewedAt`.

### ConceptDraft

An internal idea not yet promised publicly: `id`, `workingTitle`, `hypothesis`, `candidateExperienceIds`, `research`, `feasibility`, `rightsRisks`, `owner`, `decision`, `nextReview`. It must not feed sitemap, public search or schema.

### Person, Organization, Venue and Place

- `Person`: approved name, role, bio, credentials, pronouns, official links, consent, review date.
- `Organization`: legal/display name, relationship, official links, logo permission, contact policy.
- `Venue`: name, address, geo, accessibility, travel notes, contact publication permission.
- `Place`: city/neighbourhood, status (`operating`, `event`, `enquiry`, `historical`), evidence and review date.

### MediaAsset and Testimonial

`MediaAsset` needs source file, derivatives, alt/caption, creator, subjects, event link, licence, publication consent, territories/channels, expiry/withdrawal and focal point. `Testimonial` needs exact approved text, person/organisation display consent, source, date, scope and withdrawal status.

### Offer and ExternalListing

`Offer`: currency, price/min/max, availability, validFrom/Through, inventory/capacity source, refund policy and purchase/enquiry URL.  
`ExternalListing`: provider, URL/ID, occurrence, displayed contact/date/status, account owner, last checked and correction state.

## Relationships

```text
Vertical *──* Experience *──1 ExperienceFamily
                     │
                     ├──* Occurrence *──1 Venue
                     │       │
                     │       ├──* Offer
                     │       ├──* Person/Organization
                     │       └──0..1 ArchiveRecord
                     ├──* Package
                     ├──* TaxonomyTerm
                     └──* MediaAsset

Series 1──* Occurrence
BusinessFact ── supports any public claim
ExternalListing *──1 Occurrence
```

Many-to-many facets allow one experience to be found by several moods, moments, verticals or audiences without duplicate canonical pages.

## Lifecycle state machine

```text
draft → coming_soon → upcoming → enquiries_open/bookings_open
                               → registration_closed → completed?
                               → sold_out → completed?
                               → postponed → rescheduled
                               → cancelled

available_on_request is a Package/Experience availability mode, not an Event state.
```

Transitions to `completed` should mean the scheduled end has passed **and** outcome status has been reviewed. Automation may move an occurrence to `awaiting_outcome`, not assert that it occurred. Manual overrides require actor, timestamp and reason. A nightly or on-request validation job should surface stale offers, past scheduled events, missing archive decisions and inconsistent external listings.

## Schema.org mapping

| Internal value | Schema mapping | Notes |
|---|---|---|
| draft | none | Not public |
| coming_soon without firm details | none | Use normal teaser content only if useful |
| upcoming/enquiries/bookings/registration_closed/sold_out | `EventScheduled` | Offers reflect true availability; sold out can use `SoldOut` |
| postponed | `EventPostponed` | Keep old date/context visible |
| rescheduled | `EventRescheduled` | Include new date and `previousStartDate` |
| cancelled | `EventCancelled` | Explain visibly |
| completed/verified archive | omit status or past `Event` | No Schema.org completed status exists |
| available_on_request | `Service`/`OfferCatalog` | Not `Event` |

## Validation rules

- End must follow start and timezone is required.
- An indexable occurrence needs a firm start, place or valid online location, organiser and status.
- An active priced offer requires currency, URL, availability and validity policy.
- `EventScheduled` cannot remain after a cancelled/postponed/rescheduled transition.
- A completed archive cannot publish attendance without evidence.
- A public person/profile requires consent and a review owner.
- A media asset without valid rights cannot be rendered publicly.
- Sitemap/search/schema include only `published` records.
- Slug changes create an explicit redirect record.
- Prices and operational areas require a future review date.

## Governance workflow

1. Contributor creates or updates a record with sources.
2. Domain owner verifies operational facts.
3. Rights owner verifies media, testimonial and partner permissions.
4. Editor reviews clarity, accessibility and claims.
5. Publisher approves status and scheduled release.
6. Automation generates pages, search, sitemap and schema.
7. Monitoring checks lifecycle dates and external listings.
8. Review reminders reopen time-sensitive facts.

Keep audit history. Separate content approval from code deployment so expired or changed operational facts can be corrected safely.

## Migration from current data

1. Import `scheduledExperiences.ts` as an Experience plus Occurrence.
2. Import the derived Kirigami archive record, but set actual occurrence/outcomes to founder-confirmed fields.
3. Turn the nine category definitions into ExperienceFamily records.
4. Treat wellness/festive/custom as provisional offerings pending vertical decisions.
5. Convert homepage past-experience cards into candidate archive records; do not publish new detail pages until verified.
6. Replace manual search and sitemap lists with published-record projections.
7. Retain redirect aliases as explicit migration records.

## Storage choice

The model can start as typed, validated repository data if only a small trained team publishes. A CMS/database becomes preferable when non-developers need frequent event changes, permissions/workflow, media rights, audit history and scheduled transitions. Choose only after roles and volume are confirmed. In either implementation, schema validation and preview checks are mandatory.
