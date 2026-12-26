# Backend and cloud storage phase

## Current state

- D1 remains the source of truth for users, reports, folders, plans, revisions, and ownership.
- R2 is optional. The Worker only uses `REPORT_BUCKET` when an approved R2 binding is supplied.
- No R2 bucket binding was added to `wrangler.toml`, so this phase does not create or incur storage charges.
- Real Resend and Moyasar credentials remain disabled.

## Migration

`migrations/0012_cloud_storage_and_versions.sql` is additive. It adds report trash metadata, local-import IDs, folder association, storage accounting, report versions, and import records. It does not delete or replace old rows.

## API additions

- `GET /api/usage` — server-calculated report, folder, and storage usage.
- `GET /api/trash` — the authenticated user's deleted reports.
- `POST /api/reports/:id/trash` and `POST /api/reports/:id/restore` — reversible deletion.
- `GET /api/reports/:id/versions` — report revision history.
- `POST /api/reports/:id/versions/:revision/restore` — restore a prior revision as a new revision.
- `POST /api/reports/import` — idempotent local import using `source_local_id`; it never deletes the local source.
- `GET/POST/PUT/DELETE /api/templates...` — user-owned template management; global templates remain read-only.
- `PUT/DELETE /api/folders/:id` — folder rename/deletion without deleting reports.
- `GET/POST/DELETE /api/reports/:id/images...` — private R2 image storage when `REPORT_BUCKET` and plan entitlement are enabled.

Report updates require the caller's current `revision`. A stale revision returns `409`, which lets the client queue offline work and resolve a conflict without overwriting the server copy.

Storage quota accounting includes active and deleted reports, retained report versions, images, and ready backups. The customer UI shows the total and category breakdown, and warns at 80% usage. Exceeding the quota blocks the new write only; it never deletes existing customer data. The development defaults are 100 MiB for the monthly plan and 1 GiB for the yearly plan; the free plan remains without cloud storage.

The editor keeps local data as the source of safety, autosaves to the cloud for an authenticated entitled account, queues failed saves while offline, and stores unresolved conflicts locally until the customer explicitly chooses the local copy.

## Optional R2 activation

Only after explicit approval and bucket creation, add a binding similar to:

```toml
[[r2_buckets]]
binding = "REPORT_BUCKET"
bucket_name = "taqariri-v2-dev-assets"
```

The binding is intentionally not active in the development configuration shipped by this phase.
