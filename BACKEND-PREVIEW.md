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
