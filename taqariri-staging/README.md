# Taqariri phase 2 — staging checkpoint (2026-12-22, Riyadh)
- Staging dashboard: https://taqariri-staging.anaaba00001.workers.dev/saas?view=dashboard
- Separate Worker taqariri-staging and D1 taqariri-staging-db. Production unchanged.
- Synthetic plan data only, 0/5/25 SAR. No real user data copied; do not enter personal data.
- Public preview marked noindex (not an access-control mechanism).
- Signup/login and checkout disabled in deployed staging; no email or payment credentials set.
- Fixed editor autofill, dashboard links and archive, three content presets, local folder assignment and local trash backup (restore UI not implemented).
- Added authenticated D1 profiles, folders, templates, entitlements, and text report APIs with owner checks, revision checks, and an explicit cloud storage feature gate. Cloud report editing/synchronization is not integrated into the editor; image storage in R2 remains pending.
- Applied migrations/0003_product.sql in staging. Deployment: 33477f0a005d4e4aa985cc7c88f6ba41.
- Local server tests: node test.mjs (requires Node with node:sqlite). Passed using mock database/email. Live staging browser confirmed profile autofill, template, archive, and re-opening report with synthetic data.
- GitHub write blocked by integration HTTP 403; this archive is a checkpoint, not a merged PR.
- Next: configure Resend securely, test actual auth flows, implement cloud/editor and R2 integration, restore UI, test permissions and payment sandbox. Do not activate real payments or use real student data before approval and review.

## Phase 3 checkpoint — 2026-12-22
- Deployed staging Worker (deployment b4b4e765b4c74becb3971fbb4ae3ba7a), applied additive migration 0004_backups.sql to staging D1.
- Local reversible trash and restore, dashboard trash panel, local full-backup excludes trash. Tested localStorage fallback; live browser navigation was blocked, so IndexedDB UI not verified end-to-end.
- Private R2 snapshot save/restore from dashboard and editor. Snapshot includes embedded image and signature data, up to 8 MiB request, 100 snapshots/account. Independent immutable copies, not automatic two-way sync. No public object URLs. Paid-plan + feature gate + authenticated owner checks. Mock R2 tests passed. R2 account is not activated (Cloudflare error 10042); no billing activation attempted. After enabling R2, create private staging bucket, bind as REPORT_BUCKET, enable CLOUD_REPORTS_ENABLED=1 only after real authentication and controlled testing.
- Sandbox Moyasar hosted invoice integration: MOYASAR_TEST_SECRET (sk_test_ only), MOYASAR_TEST_ENABLED=1, authenticated user, server-side plan price and verification of invoice ID/description/amount/currency, rate limit; no real payment or subscription activation. Mock provider tests passed. Real sandbox keys not configured; no external payment made. Live keys rejected by code. Automatic renewals, real invoices/webhook reconciliation remain to implement before production.
- Resend integration still requires verified sender and secret RESEND_API_KEY, RESEND_FROM, a random 32+ character AUTH_RATE_SECRET and AUTH_ENABLED=1. Never put private keys in Git or browser JS. Verify email/registration/reset on staging with test accounts before production.
- GitHub branch creation failed again (403 Resource not accessible by integration). Production unchanged.
- Run from parent: node taqariri-staging/test.mjs; node taqariri-staging/test-local.mjs. All local tests passed using mocked providers and in-memory D1 simulation.

## Phase 4 — owner dashboard and version-aware report sync (2026-12-22)
- Staging deployment a4c4df6e39384d258f971dc92e3f2da4. Migration 0005_admin_and_sync.sql applied in staging. No production changes.
- Admin page /saas?view=admin; real user access only after creating an authenticated account and explicitly assigning its user ID in platform_admins using trusted D1 administration. No default administrator and no client-side role escalation.
- Owner metrics: registered accounts, active paid subscriptions, cloud reports, paid invoice count and sum, trials. User list paginated 50 per page. Admin grant/revoke seven-day monthly trial, no paid subscription or invoice changes; protected by ADMIN_TRIALS_ENABLED=1, role, CSRF check, no self-grant, and audit records. No automatic expiry job required for entitlement; expiry evaluated server-side. No role or flag enabled in staging.
- Version-aware manual cloud sync: authenticated paid/trial account only with CLOUD_REPORTS_ENABLED=1. Explicit upload from local archive, current version can be opened on another device as linked independent local copy. D1 holds text or private internally generated R2 keys for images/heavy payloads. Update is atomic CAS by revision; stale writes rejected. No silent overwrite, no background sync, folder sync remains pending. R2 binding unavailable until account activation; reports containing images are rejected without losing local copy. Ambiguous database write failures preserve R2 object for reconciliation; a production orphan cleanup policy remains needed.
- Fixed static routes by resolving / and /saas in Worker, avoiding asset HTML redirects. Mock route tests passed. Browser could not verify live rendering because browser policy blocked the page.
- Local tests (in-memory database and mocked providers): auth, entitlement, admin permission/feature gates, trial expiry and audit, no issued invoice, text/image sync, owner checks, optimistic conflict, asset routing, local trash/restore. No actual email/payments/R2 upload or live admin access performed.
- No secrets or keys added, per user's instruction. GitHub remains unsynced because integration write permission was previously denied. Real invoices, renewal/webhooks, full privacy and mobile review remain pending before launch.
