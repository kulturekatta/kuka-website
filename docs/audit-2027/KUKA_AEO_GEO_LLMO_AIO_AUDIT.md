# KultureKatta.com AEO, GEO, LLMO and AIO Audit

## Position

“Answer-engine” and generative discovery work should be treated as evidence-led content architecture, not a separate trick layer. Google’s current guidance says its ordinary technical and helpful-content practices apply to AI features. OpenAI exposes separate controls for search (`OAI-SearchBot`) and training (`GPTBot`). Structured data helps machines interpret pages only when it matches visible, truthful content.

## Current readiness

| Capability | Current state | Assessment |
|---|---|---|
| Crawlable canonical pages | Strong on 30 sitemap URLs | Ready foundation |
| Clear brand/legal identity | Visible, but no identity graph | Partial |
| Experience entities | Broad category prose; one structured archive record | Weak |
| First-party evidence | Limited archive, outcomes, facilitator proof and field notes | Weak |
| Concise question answers | Some helpful sections/forms; no governed answer library | Partial |
| Citations and provenance | Legal/contact info present; business claims lack a fact registry | Weak |
| Machine-readable entities | Event on one non-sitemap page only | Weak |
| Freshness | Event expiry works; content review dates/owners absent | Partial |
| AI crawler policy | Generic allow-all public robots rules | Undecided, not defective |
| Measurement | No verifiable Search Console/AI referral reporting | Unverified |

## Entity and answer strategy

Build answers around durable entities and real user decisions:

- **Brand:** What is KultureKatta? Where is it based? Who runs it? What makes an experience a KuKa experience?
- **Experience:** What happens, who is it for, skill/fitness level, duration, group size, language, accessibility, materials, safety, location and what is included?
- **Occurrence:** Exact date/time/timezone, venue, capacity, booking state, price, refund/reschedule terms and contact path.
- **Private/organisation package:** audience, occasion, outcomes, format, group range, lead time, inclusions, variables and enquiry expectations.
- **Archive evidence:** what was advertised, whether it occurred, confirmed facilitator/venue, consented media and verified outcomes.
- **Local:** why this is relevant in Pune, neighbourhood/venue details, travel/accessibility and genuine local proof.

Each answer should have an owner, source, review date and scope. Put the concise answer first, then evidence and nuance. Avoid unsupported superlatives and generic “best experience” language.

## Content opportunities, gated by evidence

High-value evergreen candidates suggested by public event traces include Kokedama, medieval games, coffee, forensics, juggling, Kerala mural art, Kalighat art and rice planting. These are **not yet approved pages**. For each, first confirm that KultureKatta actually delivered or can currently offer the experience, obtain facilitator/media permissions, define the service status, and collect original details. Pages should answer a real decision need, not merely target a keyword.

Original field-note formats likely to earn citations and retrieval:

- “What we learned designing a 20-person Kirigami session”;
- facilitator interviews with credentials and a reviewed transcript;
- venue/accessibility notes;
- a visual process explainer using consented original media;
- outcome/case notes for an organisation, with approved measurements; and
- Pune cultural explainers reviewed by a named subject expert.

## Retrieval-friendly page pattern

For an indexable experience or package page:

1. plain-language definition in 40–80 words;
2. verified summary facts table;
3. who it is and is not for;
4. what happens, step by step;
5. logistics, accessibility and safety;
6. facilitator/partner with credentials and profile link;
7. upcoming occurrence or available-on-request status;
8. consented evidence from past delivery;
9. specific FAQs based on enquiries; and
10. source/review date where facts can change.

This pattern benefits users, search snippets and language-model retrieval without producing separate “AI pages.”

## Structured data for machine understanding

Implement one connected graph generated from governed records:

- stable `@id` for the organisation, website, people, places, experiences and occurrences;
- `sameAs` only for official, controlled profiles;
- `Event` only for dated occurrences;
- `Service`/`OfferCatalog` for available-on-request packages;
- `Person` only with approved public credentials;
- `BreadcrumbList` reflecting actual hierarchy; and
- accurate status/offer fields that change with lifecycle.

Do not mark hidden content, invent review/rating data, or duplicate FAQ text solely for markup. Do not claim a “completed” Schema.org status: it does not exist.

## AI crawler policy

Current robots rules allow public crawlers except `/api/`. A founder/legal decision is needed because crawler purposes differ:

- `OAI-SearchBot` can be allowed for discovery in ChatGPT search;
- `GPTBot` relates to potential model training and can be controlled separately;
- `ChatGPT-User` is user-directed and may behave differently from automatic crawlers.

Document a deliberate allow/block matrix for OpenAI, Google, Bing and any other material agents. Revisit quarterly. A block can reduce future retrieval; an allow does not guarantee inclusion. Keep private/admin/API paths protected independently of robots because robots is not access control.

## `llms.txt`

No major search or model provider currently makes `llms.txt` a substitute for crawlability, robots controls, sitemaps or structured pages. Do not make it a launch dependency. Once the canonical entities and facts are stable, an experimental, human-readable file may summarize authoritative URLs. It must be generated from the same source of truth, monitored, and never contain facts absent from the site. Priority: P4.

## GEO/local authority

Pune is a plausible first local cluster because the site states the brand was born there. A useful local page requires confirmed current service status, original experiences, named neighbourhoods/venues, transport/accessibility detail, Pune-specific questions and local evidence. Do not create near-duplicate city pages for historical appearances. Distinguish:

- operating city: currently served and supported;
- event city: at least one verified occurrence;
- enquiry city: potentially served after qualification; and
- historical mention: not a present availability promise.

Google Business Profile ownership/eligibility, NAP consistency and local review policy are unverified and require account access.

## Reputation and source consistency

Public sources show conflicting team names, email addresses, phone numbers and the relationship to Katta Studio. Language models may reproduce those conflicts. Establish an official facts page or clearly maintained About/Contact sections, update controlled profiles, and request corrections on material third-party listings where possible. Never seed synthetic reviews, undisclosed advertorials or mass templated citations.

## Measurement

Create a monthly baseline covering:

- branded/non-branded queries and indexed pages from Search Console;
- Bing visibility and IndexNow submissions;
- referral traffic from recognized AI/search assistants where identifiable;
- assisted enquiries by landing entity and campaign;
- citations/mentions sampled with a fixed, documented prompt set;
- answer accuracy against the fact register; and
- stale-answer incidents and correction time.

Prompt monitoring is directional: outputs vary by model, location, account and time. Never present it as rank tracking with deterministic positions.

## Priorities

| Priority | Action | Gate |
|---|---|---|
| P1 | Govern facts, entities, ownership and review dates | Founder pack and content owner |
| P1 | Publish connected organisation/site/person/event schema | Verified visible facts |
| P1 | Decide AI crawler policy | Founder/legal approval |
| P1 | Reconcile controlled public profiles and event listings | Account access |
| P2 | Create evidence-rich evergreen and archive pages | Proof and permissions |
| P2 | Create Pune cluster | Current local operating evidence |
| P2 | Establish AI/search referral and answer-quality reporting | Analytics/webmaster access |
| P4 | Consider a generated `llms.txt` experiment | Stable source of truth |

## Official references

- [Google: AI features and your website](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google: controls for generative AI](https://developers.google.com/search/docs/fundamentals/gen-ai-controls)
- [Google: helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [OpenAI crawlers](https://developers.openai.com/api/docs/bots)
