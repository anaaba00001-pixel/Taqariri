# Taqariri — SaaS foundation (development only)

Cloudflare development resources: taqariri-dev-api, taqariri-dev-db.
API: https://taqariri-dev-api.anaaba00001.workers.dev/
GET /api/health checks D1. GET /api/plans reads the three plans (prices in halalas). No write endpoints, accounts, uploads or checkout are enabled. No personal data should be uploaded until authentication, authorization, data location review and privacy policy updates are completed.

Files: worker.mjs is the deployed module (named worker.js in Cloudflare); 0001_initial.sql is the applied D1 migration; test.mjs tests the Worker with a mocked database. Run node test.mjs. Cloudflare deployment has a D1 binding named DB, not a browser secret. To reproduce, configure binding to your empty development D1 and apply the SQL migration using Cloudflare D1 tools; do not apply to unrelated databases.

The existing GitHub main branch and Vercel frontend were not changed because the integration returned HTTP 403 creating a branch. Add these files on a dedicated development branch after granting repository Contents write access. Do not expose API secrets in a public repository. Next: choose an authentication provider; enforce per-user authorization and revision checks; implement private image storage; build a sync adapter and migrate local reports only after explicit user consent; configure a real payment provider and verify webhook signatures.