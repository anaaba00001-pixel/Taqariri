-- Cloud storage and safe synchronization extensions. This migration is additive.
ALTER TABLE reports ADD COLUMN deleted_at TEXT;
ALTER TABLE reports ADD COLUMN source_local_id TEXT;
ALTER TABLE reports ADD COLUMN folder_id TEXT;
ALTER TABLE reports ADD COLUMN storage_bytes INTEGER NOT NULL DEFAULT 0 CHECK(storage_bytes>=0);
CREATE INDEX IF NOT EXISTS reports_trash_owner ON reports(user_id,deleted_at,updated_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS reports_local_import ON reports(user_id,source_local_id) WHERE source_local_id IS NOT NULL;

ALTER TABLE plans ADD COLUMN storage_limit_bytes INTEGER NOT NULL DEFAULT 0 CHECK(storage_limit_bytes>=0);
UPDATE plans SET storage_limit_bytes=104857600 WHERE id='monthly' AND storage_limit_bytes=0;
UPDATE plans SET storage_limit_bytes=1073741824 WHERE id='yearly' AND storage_limit_bytes=0;

CREATE TABLE IF NOT EXISTS report_versions(
 id TEXT PRIMARY KEY,
 report_id TEXT NOT NULL,
 user_id TEXT NOT NULL,
 revision INTEGER NOT NULL CHECK(revision>0),
 title TEXT NOT NULL,
 content_json TEXT NOT NULL CHECK(json_valid(content_json)),
 schema_version INTEGER NOT NULL DEFAULT 1,
 reason TEXT NOT NULL DEFAULT 'autosave',
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(report_id,revision),
 FOREIGN KEY(user_id,report_id) REFERENCES reports(user_id,id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS report_versions_owner ON report_versions(user_id,report_id,revision DESC);

CREATE TABLE IF NOT EXISTS sync_imports(
 id TEXT PRIMARY KEY,
 user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 source_local_id TEXT NOT NULL,
 report_id TEXT NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
 imported_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(user_id,source_local_id)
);
CREATE INDEX IF NOT EXISTS sync_imports_owner ON sync_imports(user_id,imported_at DESC);
