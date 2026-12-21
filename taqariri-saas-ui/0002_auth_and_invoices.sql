CREATE TABLE IF NOT EXISTS auth_credentials (
 user_id TEXT NOT NULL PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
 email TEXT NOT NULL UNIQUE COLLATE NOCASE, display_name TEXT NOT NULL,
 password_hash TEXT NOT NULL, password_salt TEXT NOT NULL, password_iterations INTEGER NOT NULL CHECK(password_iterations>=600000),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS auth_tokens (
 token_hash TEXT NOT NULL PRIMARY KEY, purpose TEXT NOT NULL CHECK(purpose IN ('signup','reset')),
 email TEXT NOT NULL, expires_at INTEGER NOT NULL, consumed_at INTEGER
);
CREATE INDEX IF NOT EXISTS auth_tokens_expiry ON auth_tokens(expires_at);
CREATE TABLE IF NOT EXISTS auth_sessions (
 token_hash TEXT NOT NULL PRIMARY KEY, user_id TEXT NOT NULL REFERENCES auth_credentials(user_id) ON DELETE CASCADE,
 expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS auth_sessions_expiry ON auth_sessions(expires_at);
CREATE INDEX IF NOT EXISTS auth_sessions_user ON auth_sessions(user_id);
CREATE TABLE IF NOT EXISTS auth_rate_limits (
 key TEXT NOT NULL, window_start INTEGER NOT NULL, count INTEGER NOT NULL DEFAULT 1,
 PRIMARY KEY(key,window_start)
);
CREATE INDEX IF NOT EXISTS auth_rate_limits_expiry ON auth_rate_limits(window_start);
CREATE TABLE IF NOT EXISTS invoices (
 id TEXT NOT NULL PRIMARY KEY,user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 subscription_id TEXT REFERENCES subscriptions(id),number TEXT NOT NULL UNIQUE,
 amount_halalas INTEGER NOT NULL CHECK(amount_halalas>=0),currency TEXT NOT NULL DEFAULT 'SAR' CHECK(currency='SAR'),
 status TEXT NOT NULL CHECK(status IN ('paid','refunded','void')),issued_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS invoices_owner ON invoices(user_id,issued_at DESC);

CREATE TABLE IF NOT EXISTS report_folders (id TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,name TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(user_id,name));
CREATE TABLE IF NOT EXISTS report_templates (id TEXT PRIMARY KEY,user_id TEXT REFERENCES users(id) ON DELETE CASCADE,name TEXT NOT NULL,content_json TEXT NOT NULL CHECK(json_valid(content_json)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS report_folders_owner ON report_folders(user_id);
CREATE INDEX IF NOT EXISTS report_templates_owner ON report_templates(user_id);
