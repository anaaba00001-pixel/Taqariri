CREATE TABLE IF NOT EXISTS admin_activity(
 id TEXT PRIMARY KEY,
 actor_id TEXT REFERENCES users(id) ON DELETE SET NULL,
 target_id TEXT,
 action TEXT NOT NULL,
 detail TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS admin_activity_recent ON admin_activity(created_at DESC,id DESC);

CREATE TABLE IF NOT EXISTS system_logs(
 id TEXT PRIMARY KEY,
 level TEXT NOT NULL CHECK(level IN ('error','warning','info')),
 event TEXT NOT NULL,
 path TEXT,
 detail TEXT NOT NULL,
 user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS system_logs_recent ON system_logs(created_at DESC,id DESC);

CREATE TABLE IF NOT EXISTS support_tickets(
 id TEXT PRIMARY KEY,
 user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 subject TEXT NOT NULL,
 message TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','in_progress','resolved','closed')),
 priority TEXT NOT NULL DEFAULT 'normal' CHECK(priority IN ('low','normal','high','urgent')),
 admin_note TEXT NOT NULL DEFAULT '',
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS support_tickets_status ON support_tickets(status,updated_at DESC);
CREATE INDEX IF NOT EXISTS support_tickets_owner ON support_tickets(user_id,created_at DESC);

