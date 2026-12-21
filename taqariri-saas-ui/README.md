# Taqariri SaaS preview
Deployed to existing Cloudflare Worker taqariri. Preserves editor storage locally. New account pages use the existing ASSETS binding. DB points to existing D1; migration 0002 adds tables only.
- AUTH_ENABLED is intentionally absent; email workflows remain inactive. Before activating, configure a verified Resend sender, RESEND_API_KEY, RESEND_FROM and random AUTH_RATE_SECRET of at least 32 characters in Worker secrets, review privacy/terms, and test actual delivery, rate limits and Worker CPU.
- Checkout is deliberately disabled on both frontend and backend. No real payment, card collection, Moyasar payment integration or invoice generation enabled. Before any payment, implement and test provider checkout and signed/verified callbacks, idempotency, server-validated prices and invoice rules; obtain owner approval.
- No cloud sync for editor reports yet; existing local storage remains unchanged. Paid plan access enforcement not implemented.
- Automated tests use simulated D1 via sqlite and simulated Resend, no external email or payments. Run from parent of taqariri-saas-ui with taqariri-review/0001_initial.sql present: node taqariri-saas-ui/test.mjs.
- GitHub not synchronized.
