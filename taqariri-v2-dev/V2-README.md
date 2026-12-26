# Taqariri 2.0 foundation — development only
Build: npm ci && npm run build
Tests: node test-v2.mjs; node test-local.mjs; node test-browser.mjs
Worker: taqariri-v2-dev; database: taqariri-v2-dev-db. No secrets or payment enabled.
React routes: /, /pricing, /login, /register, /forgot, /app, /app/reports, /app/billing, /app/settings, /admin. Legacy editor /editor.html; original SaaS functions /saas.html. Legacy editor links intentionally use full-page navigation. Admin URL is not in customer navigation; server verifies ownership. Existing local reports remain at their original origin; transfer only through the legacy backup/import function.
Original staging code checkpoint in included backup; all 10 files changed by GitHub latest commit ee2a272f4b40d48557bafe1b6909727fe1c783f5 matched local originals by Git blob SHA. GitHub branch creation denied 403. No production changes.
Database backup: D1 Time Travel bookmark and exact rows in 21 application tables captured for staging (only plans and templates nonempty). Native export polling failed. SQL reconstruction verified against all table counts; not a vendor-native export and not a production data dump.
All local route, SQLite, role and Chromium tests passed. Public runtime verification not completed: cloud browser blocked the deployment URL and HTTP diagnostic timed out. Test fixture credentials only in memory, not deployed. No authenticated live users or external services configured.
