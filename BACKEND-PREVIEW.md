# Backend preview — WP02 / WP05

**Release status: blocked.** Isolated branch `backend/wp02-wp05-preview`; do not merge or promote until the release checklist is satisfied. The existing main branch and production deployment remain unchanged. Only synthetic catalogue records may be used. No sensitive health input, uploads, real purchases, or live AI requests are enabled.

## Architecture
- Existing static mobile app and About page retained. Guest data stays in browser local storage; private mode uses an authenticated API and does not copy guest data into a private account.
- `api/glossip.js`: same-origin JSON POST, verified Supabase Auth user per private request, short-lived Secure/HttpOnly/SameSite=Strict cookie. Session is intentionally not silently refreshed; sign in again at expiry. No token exposed to frontend JS. Supabase user identity, not submitted ownership fields, is used for database filters and writes. Service-role key is used only by server for validated saved-look insertion and account deletion.
- `supabase/migrations/202612090001_glossip_preview.sql`: protected catalogue, profile, shelf, saved looks and consent, RLS on every exposed table. Authenticated users may only access their own rows. Catalogue writes and validated look creation restricted to server role. Optional preferences require consent; a database trigger erases preferences on withdrawal. Account deletion cascades app records. RLS is not yet tested against a deployed database.
- `server/policy.cjs`: same deterministic service for Looks, guided Ask and Shop Smarter. Structured classification and provenance allowlist, canonical IDs, synthetic ingredient checks, known-conflict exclusion, incomplete and uncertain record withholding, owned-first ranking, no commission ranking, explicit spending and fictional availability gates. Validates output IDs and shape independently; no free-form AI claim generation.
- Live generative AI is deliberately disabled. The current structured response is a validated deterministic demo, not a simulated successful AI call. An external AI adapter requires separate processing disclosure/permission, model credentials, structured schema, independent policy/output validation, injection tests and review. Unsupported Ask prompts are withheld rather than interpreted with keyword matching alone.
- The legacy guest policy remains a labelled local demo, not a trusted production recommendation path. No live recommendation, commercial purchase, external data exchange or real product claims are enabled in either mode.

## Setup (owner actions)
1. Create a **separate disposable Supabase project** at https://supabase.com/dashboard. Choose a region and configure email authentication; require email confirmation. Do not reuse a production database.
2. Open SQL Editor; review and run the migration at `supabase/migrations/202612090001_glossip_preview.sql` once. Confirm the five synthetic catalogue rows and RLS policies. Never run unreviewed migrations against production.
3. In Supabase project settings/API keys, obtain the project URL, legacy anon JWT key, and legacy service_role JWT key. This implementation currently uses legacy JWT API keys. If your project disables legacy keys, adapt and test the gateway key handling before proceeding. Do not copy secrets into GitHub, chat, screenshots or client-side files.
4. In Vercel project Glossip → Settings → Environment Variables, set **Preview only**, limited to branch `backend/wp02-wp05-preview` where supported:
   - SUPABASE_URL = project HTTPS URL
   - SUPABASE_ANON_KEY = legacy anon JWT
   - SUPABASE_SERVICE_ROLE_KEY = legacy service_role JWT (secret)
   Do not set these in Production. See .env.example. Confirm Vercel root directory and static+Node /api functions are detected. Redeploy the branch preview after setting variables.
5. In Supabase Auth → URL Configuration, set Site URL to the isolated stable preview hostname and add only required preview redirect URLs. Configure a test SMTP provider or use two disposable confirmed test users. Configure Supabase Auth rate limits and bot protection before opening signups to outsiders. Restrict preview access using Vercel Deployment Protection where available.
6. Open preview and click Sign in / create account in onboarding or guest Me. Register with a disposable test address and confirm via email. Login, add synthetic shelf items, generate a validated look, save it and inspect Profile & privacy. Export downloads app-owned records (not a complete legal data-subject export of all provider data). Withdrawal clears optional profile data; account deletion is irreversible, cascades app rows, and must be tested with disposable accounts only. Verify provider log/backup retention and residual token expiry separately.

## QA commands (run on reviewed branch)
```sh
npm install
npm test
npx playwright install --with-deps
PREVIEW_URL=https://YOUR-ISOLATED-PREVIEW.vercel.app npm run test:e2e
```
For protected previews configure VERCEL_AUTOMATION_BYPASS_SECRET securely as an environment variable; do not publish authentication state or traces with credentials. For authenticated Playwright tests set TEST_EMAIL and TEST_PASSWORD using a disposable confirmed account. For direct RLS checks use a disposable project and two distinct confirmed users, set SUPABASE_URL, SUPABASE_ANON_KEY, TEST_EMAIL_A, TEST_PASSWORD_A, TEST_EMAIL_B, TEST_PASSWORD_B in the test environment, then `ALLOW_DISPOSABLE_DB_TESTS=yes node tests/live-supabase.cjs`. This mutates test shelves and consent. Never point at real accounts.

## Executed results
In the available JS execution environment, using a CommonJS/assert shim and mocked fetch/response objects:
- 27 existing demo policy assertions passed.
- 18 server policy assertions passed.
- 18 mocked API assertions passed (including cookie flags, cross-origin rejection, ignored forged ownership, consent denial, validated saving and deletion target, upstream failure).
- Both inline app scripts and account script syntax parsed successfully.

**Not executed:** actual Node package install/test runner, SQL migration, real Supabase Auth, email confirmation, live RLS, live persistence and consent/deletion, Playwright desktop/mobile browser tests, live Vercel function end-to-end, provider AI or penetration tests. The mocked API assertions are not proof of cross-account isolation at the database.

## Release blockers
- Run migration in isolated project; inspect grants and policies; run two-account direct RLS tests including direct POST/UPDATE/DELETE attempts, record ownership and unauthorised saved-look insertion.
- Test real account registration, confirmation, expiry, logout, revocation and deletion; assess JWT revocation window, data export scope, provider retention and backups. Add reauthentication for deletion and distributed abuse/rate limits before public launch.
- Run desktop/mobile Playwright and accessibility checks (including keyboard/focus, images and network errors). Private UI reuses existing visual components but has fewer features than guest mode; verify responsive layout and restore any gaps.
- Verify cookie handling, request size limits, dependency lockfile, security headers and CSP, audit logging minimisation, permission boundaries and failure behaviour. Review concurrent consent withdrawal/update and race conditions.
- Add live AI only after privacy review and separate consent where appropriate; validate all structured results against eligible IDs and allowed claims. The prompt's AI step is not yet delivered.
- Verify actual ingredient sources, variant-specific formulations, clinical review and lawful processing before real ingredient-dependent recommendations. Current classification is synthetic and cannot be treated as comprehensive anti-colourism moderation.
- No production release until critical tests pass and owner explicitly approves the tested change. No claims of medical safety, GDPR compliance, or production readiness.

References: https://supabase.com/docs/guides/database/postgres/row-level-security · https://supabase.com/docs/guides/auth/managing-user-data · https://vercel.com/docs/environment-variables · https://vercel.com/docs/functions/runtimes/node-js


## Gate 4 follow-on planning — Image-first agentic intelligence (9 December 2026)

Workshop insight: an agent accesses knowledge, processes it and delivers it to users; it should replace meaningful manual work. For Glossip, the primary modality is visual: **Access images → Process → Illustrate**. The relationship venture's voice interface is an analogy, not a requirement to duplicate it. The purpose is to remove manual product identification, colour coordination, tutorial searching and mental visualisation; users retain control over product confirmation and decisions.

### Proposed agent workflow (not implemented)
1. Interpret the user's goal and obtain authorised context: owned shelf, confirmed preferences, outfit colours and occasion. Optional guided text remains available.
2. Retrieve approved product images, variant-specific swatches and attributed beauty knowledge. Future outfit or makeup collection photos require a secure, separately permissioned path; no personal uploads in this preview.
3. Extract visible colours, product label candidates and finish where supported. Ask for confirmation of uncertain product matches; never infer identity, ethnicity, skin conditions, ingredients or undertone from pixels alone.
4. Use the authoritative ethical pipeline to select eligible owned products first; withhold unsupported claims, uncertain prohibited products and unvalidated sensitive processing. The image model cannot approve its own output or trigger a purchase.
5. Assemble a visual look card: reference product images, labelled approximate swatches, an illustrative makeup look on a synthetic or approved model, annotated application steps, actual shelf IDs and concise reasoning. A generated preview is not an exact result, true AR, clinical evidence or verified shade match. Never modify complexion, facial structure or skin texture to satisfy beauty standards.
6. Validate every referenced product ID and claim, asset permissions, visual labels and consistency with selected products. If validation or image access fails, show an honest text-and-swatch fallback. Allow refine, replace, save and reject; persist only with appropriate authorisation.
7. Capture confirmed feedback; learn which combinations worked, not perceived attractiveness. No silent sharing or automatic transactions.

### Revised work-package scope (11-package master prompt)
| WP | Image-first addition | Acceptance |
|---|---|---|
| WP02 Data/auth/privacy | Asset metadata, consent and retention design; separate public catalogue assets from private user imagery | No private images or uploads without verified permission/storage/deletion controls |
| WP04 Shelf/catalogue | Product reference images, variant/shade association, manual correction, source/licence metadata | Unknown or ambiguous image matches require confirmation; no invented product facts |
| WP05 Ethical engine | Authoritative image input/output gates, untrusted image/OCR text handling, output provenance and fallback | No image-model policy override, fabricated ID, whitening or unlabelled generated result |
| WP06 Gloss Me Up | Visual-first look cards, owned swatches and illustrative application steps | Every displayed product linked to a validated shelf ID; user can replace or refine |
| WP07 Ask Glossip | Plan and orchestrate retrieval, visual processing and output, not text-only chat | Supported request returns relevant visuals; missing assets or unsupported intent handled honestly |
| WP08 Shop Smarter | Compare verified variant images and swatches only on explicit discovery intent | Owned alternative shown; no fabricated commercial facts or visual accuracy claims |
| WP11 QA/Gate 4 | Independent first-time mobile test plus image failure, privacy, lighting, skin-tone representation, wrong-match and unsupported-intent checks | Measure time to first useful visual look, correct product confirmation, comprehension, no-purchase completion |
| Post-MVP | Secure opt-in outfit/collection photo understanding, barcode/label recognition, personal try-on, optional partner handoff | Separate privacy/security review; no release until required tests pass |

### Sequencing
P0: resolve Gate 4 failures (negated shopping intent, real saved-look records, honest failures), verify backend and RLS. P1: approved catalogue assets and deterministic visual look cards with no personal photo uploads. P2: connect a multimodal agent with authorised retrieval and independent validation; start with synthetic or approved reference imagery. P3: opt-in photo workflows and partner integrations after safeguards and testing. Outfit styling partner can provide user-confirmed colour/occasion context through a manual or opt-in handoff; no automatic transfer of photos. Relationship companion remains a separate optional referral hypothesis.

North Star remains better beauty decisions, not more purchases. Additional proposed measures: time to first useful visual recommendation, confirmed owned-product reuse, correct visual product associations, user understanding of illustrative limitations, successful fallback rates. No validated results claimed.

This is a planning change only. No live AI, photo upload, image generation integration, or production deployment has been enabled.
