CREATE TABLE IF NOT EXISTS account_deletions(
 id TEXT PRIMARY KEY,
 user_id TEXT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
 status TEXT NOT NULL CHECK(status IN ('pending','deleting','completed','failed')),
 requested_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 started_at TEXT,
 completed_at TEXT,
 attempts INTEGER NOT NULL DEFAULT 0,
 last_error TEXT
);
CREATE INDEX IF NOT EXISTS account_deletions_status ON account_deletions(status,requested_at);

CREATE TRIGGER IF NOT EXISTS prevent_last_owner_removal
BEFORE DELETE ON platform_admins
WHEN (SELECT COUNT(*) FROM platform_admins)=1
BEGIN
 SELECT RAISE(ABORT,'last_owner_forbidden');
END;

CREATE TRIGGER IF NOT EXISTS prevent_last_owner_role_change
BEFORE UPDATE OF user_id ON platform_admins
WHEN (SELECT COUNT(*) FROM platform_admins)=1 AND OLD.user_id<>NEW.user_id
BEGIN
 SELECT RAISE(ABORT,'last_owner_forbidden');
END;
