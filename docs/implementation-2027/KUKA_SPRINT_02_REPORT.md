# KultureKatta.com — Implementation Sprint 02 Report

**Date:** 21 December 2026  
**Scope:** `kulturekatta.com` application security (`SEC-001`)  
**Branch:** `implementation/sprint-02`  
**Implementation commit:** `99596acc5e560a707858945afb3a3207a41b502a`  
**WebKit compatibility follow-up:** `6e34412f0463b5527668e1cd360d990f3af8495b`
**Release status:** GitHub PR #12 open; checks and Deploy Preview rerun pending; not merged or deployed.

## Outcome

Sprint 02 completed the independent, implementation-ready portion of `SEC-001`. It added an enforced static-compatible Content Security Policy and defense-in-depth response headers, bounded and validated JSON parsing for all active website-form APIs, and redacted client/provider failure handling. The dependency tree was patched until `npm audit` reported zero vulnerabilities.

No business fact, taxonomy, event state, archive claim, page copy, visual design, route, analytics event or external service was invented. Phase 2 source-of-truth and lifecycle work remains blocked by the founder inputs and ownership decisions already recorded in the master backlog.

The master backlog remains `docs/audit-2027/KUKA_OPTIMISATION_REQUIREMENTS.csv`. This sprint updated `SEC-001` there and reconciled the Sprint 01 production status for `REDIR-001`, `DEPLOY-001` and `CRO-001`; it did not create a parallel tracker.

## Requirement implemented

| Requirement | Result | Evidence | Release state |
|---|---|---|---|
| `SEC-001` | Implemented and locally verified | Enforced security headers; bounded form JSON; generic client failures; redacted server/provider logging; zero dependency advisories; lint/build and browser tests passed | Deploy Preview and production smoke pending |

## Security controls added

- A site-wide Content Security Policy restricts resources to the application and the existing Meta Pixel endpoints, blocks objects and framing, limits form submission to the same origin, and upgrades insecure requests in production.
- `Referrer-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `X-DNS-Prefetch-Control`, `Origin-Agent-Cluster` and a restrictive `Permissions-Policy` are sent on all routes.
- The shared website-form module is explicitly server-only.
- Active form APIs require a JSON media type, reject empty or non-object JSON, validate declared length, and enforce a 32 KiB limit while streaming the body so an omitted or false `Content-Length` cannot bypass the limit.
- Malformed, unsupported and oversized requests receive generic 400, 415 and 413 responses without stack, provider or key details.
- Unexpected submission failures log only an allowlisted internal code. Provider failures log only a numeric provider status, not provider response text, submitted fields or raw error objects.
- A repeatable `npm run audit:security` command audits production dependencies at the high-severity gate. The complete installed dependency audit also reports zero vulnerabilities after the lockfile patch.

## Architecture decision

The policy remains compatible with the existing static and partially prerendered Next.js deployment. A nonce-based CSP was not introduced because the installed Next.js 16.4.6 guidance states that nonce policies force dynamic rendering. The current policy therefore permits the inline scripts/styles required by the existing build while restricting external script origins to the site and Meta Pixel. A nonce or hash-based policy can be reconsidered with an explicit rendering/performance migration.

## Existing behavior preserved

- Existing form field validation, consent checks, honeypots, time traps and rate limits remain in place.
- Successful form responses, acknowledgement behavior and Meta Lead events are unchanged.
- The expired Kirigami endpoint still returns 410 before request-body parsing; it was not made active for testing.
- No automated test submitted a real enquiry or invoked the external email provider.

## Files changed

Application and configuration:

- `next.config.ts`
- `app/lib/website-forms.ts`
- `app/api/contact/route.ts`
- `app/api/floating-contact/route.ts`
- `app/api/organization-inquiry/route.ts`
- `app/api/partner-with-us/route.ts`
- `app/api/private-experiences/route.ts`
- `app/api/experience-enquiry/route.ts`
- `package.json`
- `package-lock.json`

Tests and records:

- `tests/e2e/security.spec.ts`
- `docs/audit-2027/KUKA_OPTIMISATION_REQUIREMENTS.csv`
- `docs/implementation-2027/KUKA_SPRINT_02_REPORT.md`

## Verification completed

- Pre-change lint and production build passed.
- Post-change lint passed.
- Post-change Next.js 16.4.6 production build passed TypeScript and generated all 41 routes.
- The focused Chromium security suite passed 16/16.
- A 92-case compatibility selection passed 91 cases; one test saw a transient aborted Next.js chunk while rapidly traversing routes. The failure moved to a different route on retry, and the isolated exhaustive runtime check then passed. No CSP console error occurred.
- The final full Chromium production-mode matrix passed 377 cases with one intentional opt-in real-submission case skipped.
- The new security suite passed 16/16 in Firefox and 16/16 in WebKit.
- The first PR WebKit run exposed that `upgrade-insecure-requests` upgraded local production-mode HTTP assets to HTTPS, preventing WebKit from loading the Next.js CSS and scripts. The unnecessary directive was removed because deployed Netlify origins are already HTTPS.
- The formerly failing WebKit `/experiences#curiosity-generator` check passed 10/10 after the correction.
- The strengthened browser-level security suite then passed 48/48 across Chromium, Firefox and WebKit and now asserts that first-party Next.js scripts and styles are not blocked by the policy.
- `npm audit --audit-level=low` reported zero vulnerabilities after patching transitive development dependencies.
- `git diff --check` passed before the implementation commit.

## Remaining risks and dependencies

- These controls have not yet been checked on a Netlify Deploy Preview or production CDN response. Preview verification must confirm that Netlify preserves the policy and headers and that normal navigation, consented Meta events and form validation remain functional.
- The CSP permits inline script/style execution for compatibility with the current static Next.js output. Moving to a nonce or hash policy requires a deliberate rendering architecture decision and new performance evidence.
- Rate limiting remains process-local. Durable distributed rate limiting, idempotency and submission reconciliation remain under `CRO-002`/`CRO-003` and require an approved store, retention policy and support owner.
- An ongoing security/privacy owner is still required for advisory review, provider changes, incident handling and periodic policy review.
- Phase 2 data architecture, taxonomy and lifecycle work remains blocked; this sprint does not reduce those founder/business-data dependencies.

## Preview acceptance checks

1. Confirm the preview home page returns the CSP and all six defense-in-depth headers.
2. Navigate the main public routes and verify there are no CSP console violations or failed first-party chunks.
3. Reject analytics cookies and confirm Meta remains blocked; accept analytics cookies and confirm the existing test PageView behavior.
4. Exercise client-side validation only; do not submit a real form unless a clearly labelled test submission is separately approved.
5. Send malformed, unsupported and oversized test requests to a non-expired form API and confirm 400, 415 and 413 generic responses.
6. Confirm the preview is `noindex` and records the exact commit/build identity.

## Recommended next action

Wait for all GitHub PR #12 checks and the refreshed Netlify Deploy Preview to pass, then complete the preview acceptance checks above. Do not merge or deploy to production until those checks pass and explicit production approval is given.
