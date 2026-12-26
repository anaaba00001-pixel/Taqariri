# Taqariri 2.0 stability and security phase

## Scope

- This branch targets `taqariri-v2-dev` and `taqariri-v2-dev-db` only.
- `wrangler.toml` declares `TAQARIRI_ENV=development` and the development origin.
- No production Worker, production D1, R2 binding, Resend, Moyasar, or paid service was enabled.
- `backups/` remains ignored and contains local development snapshots only.

## Verified findings and fixes

- Local report storage and the legacy dashboard now use `school-editor-v3-<user-id>` after account identification; anonymous data remains in the anonymous device namespace.
- Cloud links now map the local report ID to the remote report ID, and opening a cloud report creates an independent local copy instead of overwriting a local report.
- Cloud creates carry `source_local_id`, so a retry after an ambiguous response returns the existing report instead of creating a duplicate.
- Sync queue processing is serialized, and queued results update only their own local-to-remote link; navigating to another report cannot redirect a pending save.
- Offline queue records include local ID, remote ID, revision, title, and content; reconnection drains queued reports, including reports not currently open.
- Autosave marks edits made during an in-flight request and sends the latest local snapshot after the current request finishes.
- Report imports are serialized by an owner lock and recover a pre-existing source ID after a concurrent unique-key race.
- Report updates, trash restore, version restore, image uploads, and backup reservations serialize quota checks per owner through `storage_locks`.
- Pending backups reserve their byte size and are removed with their object when upload fails; they are included in usage until completion.
- Optimistic revision checks remain enabled, so stale writers receive `409` and cannot overwrite a newer revision.
- Version rows are retained; there is no automatic purge or customer-data deletion policy.

## Database evidence

- The local D1 snapshot before changes is `backups/stability-pre-change.sqlite`.
- Local D1 had `0012_cloud_storage_and_versions.sql` applied before this phase.
- Local D1 applied `0013_stability_storage_lock.sql` once after checking `d1_migrations`.
- The post-migration snapshot `backups/stability-post-0013.sqlite` reopened successfully with 29 tables and migration 0013 as the latest migration.

## Test evidence

- `npm.cmd run build` passed.
- `npm.cmd run test:unit` passed, including concurrent import and concurrent update regression tests.
- `npm.cmd run test:browser` passed at 1280, 768, and 390 widths, including owner-console isolation.
- `node test-local.mjs` passed for local trash/restore preservation.
- `git diff --check` is required before commit and push.

## Remaining blockers

- Remote development D1 migration status, remote backup, Worker deployment, and live URL verification require a valid `CLOUDFLARE_API_TOKEN`; no token is present in this environment.
- Production separation is documented and the development config is explicit, but production must remain managed by its own Cloudflare project/configuration and must not be selected from this branch.
- R2-backed byte verification cannot be exercised without an R2 binding; the code remains disabled by configuration.
