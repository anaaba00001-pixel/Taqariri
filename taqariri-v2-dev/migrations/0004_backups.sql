CREATE TABLE IF NOT EXISTS report_backups (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 title TEXT NOT NULL, object_key TEXT NOT NULL UNIQUE, byte_size INTEGER NOT NULL CHECK(byte_size>0),
 status TEXT NOT NULL CHECK(status IN ('pending','ready')), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS report_backups_owner ON report_backups(user_id,created_at DESC);
CREATE TABLE IF NOT EXISTS test_payment_orders (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 plan_id TEXT NOT NULL REFERENCES plans(id), amount_halalas INTEGER NOT NULL,
 provider_invoice TEXT UNIQUE, status TEXT NOT NULL DEFAULT 'creating',
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS test_payment_orders_owner ON test_payment_orders(user_id,created_at DESC);
