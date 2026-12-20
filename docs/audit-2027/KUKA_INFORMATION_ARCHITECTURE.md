# KultureKatta.com Information Architecture

## Design principle

Organize the site around user intent and reusable entities, not a page-per-keyword tree. An experience can belong to several verticals, moods, occasions and audiences without creating several competing canonical pages.

## Current architecture

```text
Home
├─ Experiences
│  ├─ Upcoming
│  ├─ Past experiences
│  │  └─ Archive detail (1 structured record)
│  ├─ 9 category pages
│  ├─ Wellness
│  ├─ Festive
│  ├─ Custom combination
│  └─ Kirigami occurrence + terms
├─ Moods & Moments
├─ Private Experiences
├─ For Organizations
├─ About / Team / Partner / Contact
├─ Legal pages / HTML site map
├─ Search (noindex)
└─ Gallery (noindex, coming soon)
```

Strengths: clear primary routes, small crawl surface, audience-specific private/organisation paths, preserved Moods & Moments concept, and useful legal/contact navigation.

Weaknesses: category prose is disconnected from actual experience records; the archive is nearly empty; search is manual; concepts, packages and occurrences are conflated; the proposed KuKa verticals are absent; no local cluster exists; and `/universe` points to a missing route.

## Proposed architecture

```text
Home
├─ Discover
│  ├─ All experiences
│  ├─ By experience family (existing 9, reviewed)
│  ├─ Moods & Moments (curated facets)
│  └─ KuKa Universe (only after 14 verticals are approved)
├─ Experience concept
│  ├─ Upcoming occurrences
│  ├─ Available-on-request package(s)
│  └─ Verified past occurrences
├─ Upcoming events
│  └─ Occurrence detail
├─ Past experiences
│  └─ Archive detail
├─ Private experiences
│  ├─ Occasion/audience guidance
│  └─ Packages (substantive only)
├─ For organisations
│  ├─ Use-case guidance
│  └─ Packages/case evidence (approved only)
├─ Places
│  └─ Pune (first, only with current evidence)
├─ People & partners
│  ├─ Team
│  └─ Facilitators/partners (approved profiles)
├─ Field notes / guides
└─ About / Contact / Partner / Legal / Site map
```

## Canonical URL proposal

| Entity | Preferred pattern | Notes |
|---|---|---|
| Experience family | `/experiences/{family}` | Preserve established category URLs |
| Evergreen concept | `/experiences/{family}/{experience-slug}` | One canonical page; facets link to it |
| Upcoming occurrence | `/events/{slug}-{yyyy-mm-dd}` | Clear separation from concepts; decide before migration |
| Archive occurrence | `/past-experiences/{slug}-{yyyy-mm-dd}` | Preserves current convention |
| Package | `/private-experiences/{slug}` or `/for-organizations/{slug}` | Only when distinct and substantive |
| Vertical hub | `/universe` then `/universe/{vertical}` | Do not create until names/definitions are approved |
| City | `/cities/{city}` | Only for genuinely supported, evidence-rich locations |
| Field note | `/field-notes/{slug}` | Original editorial evidence |
| Search/filter | query parameters | `noindex,follow`, base canonical |

The exact occurrence URL is a founder/product decision. If current `/experiences/kirigami...` URLs are retained, the entity separation still applies in data. Any migration requires one-hop permanent redirects, updated internal links, sitemap changes and canonical tests.

## Navigation model

Keep primary navigation task-led and compact:

1. Explore experiences
2. Upcoming
3. Private
4. For organisations
5. Moods & Moments
6. About

Do not add all verticals to the top navigation. Put family, vertical and local exploration on an Experiences hub with curated pathways. Search should index the same published records and use synonyms/tags, not a manually duplicated page list.

## Taxonomy rules

Use controlled terms for:

- experience family;
- KuKa vertical;
- mood;
- moment/occasion;
- audience;
- purpose/outcome;
- format (workshop, walk, talk, performance, meal, game, retreat, etc.);
- delivery mode;
- city/neighbourhood;
- season/festival;
- duration and group-size bands;
- accessibility/support features; and
- lifecycle/availability.

Rules:

- facets do not automatically become pages;
- every term has a definition, owner and aliases;
- one canonical record may have several terms;
- terms cannot contain marketing claims;
- deprecated terms map to a successor; and
- publish a landing page only when it has unique intent, evidence, inventory and maintenance ownership.

## KuKa Universe decision

The brief refers to 14 approved verticals, but their canonical names and definitions are not present in the repository. Wellness also appears to need a replacement decision. Until supplied:

- fix `/universe` so it does not lead to 404 (temporarily redirect to `/experiences` or remove the redirect);
- do not infer vertical names from current categories;
- do not publish an empty `/kuka-universe` hub; and
- model vertical IDs independently so names can change without breaking entity references.

## Moods & Moments

Preserve the distinctive `/moods-and-moments` page and its `#moods`/`#moments` redirects. Treat moods/moments as curated discovery lenses over experiences and packages. Create separate indexable pages only if search/user evidence supports a stable need and the page can provide meaningful guidance beyond a filtered list.

## City strategy

Pune should be assessed first. The page must distinguish current availability from historical events and include useful local material. Mumbai and Goa references on the homepage do not alone justify operating-city pages. Maintain city status in data as `operating`, `event`, `enquiry`, or `historical`.

## Publication gates

An indexable page requires:

- a named content owner and review date;
- verified core facts and status;
- a distinct user intent;
- enough original content/evidence to answer it;
- canonical, metadata, social image and schema plan;
- internal links from relevant hubs;
- consent/rights for media and testimonials;
- analytics/conversion purpose; and
- regression coverage.

Otherwise keep the record as a draft/concept, or expose it only through a non-indexable tool.

## Migration guardrails

- Export the current route inventory before changes.
- Preserve existing high-value routes unless the model requires migration.
- Map every removed URL to one relevant live destination; no broad unrelated redirects.
- Prevent redirect chains and 200 soft-404s.
- Update sitemap, HTML site map, search corpus, nav, canonicals and structured data atomically.
- Keep old event aliases for at least the agreed retention period and monitor hits.
- Validate production deployment SHA and route behavior after release.
