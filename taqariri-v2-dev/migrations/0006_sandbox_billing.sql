CREATE TABLE IF NOT EXISTS sandbox_receipts (
 order_id TEXT PRIMARY KEY REFERENCES test_payment_orders(id) ON DELETE RESTRICT,
 user_id TEXT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
 provider_payment TEXT NOT NULL UNIQUE,
 plan_id TEXT NOT NULL REFERENCES plans(id),
 number TEXT NOT NULL UNIQUE,
 amount_halalas INTEGER NOT NULL CHECK(amount_halalas>0),
 currency TEXT NOT NULL CHECK(currency='SAR'),
 status TEXT NOT NULL CHECK(status IN ('paid','refund_pending','refunded','review')),
 starts_at TEXT NOT NULL,
 ends_at TEXT NOT NULL,
 issued_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 refunded_at TEXT
);
CREATE INDEX IF NOT EXISTS sandbox_receipts_owner ON sandbox_receipts(user_id,ends_at DESC);
CREATE TABLE IF NOT EXISTS sandbox_refund_attempts (
 order_id TEXT PRIMARY KEY REFERENCES sandbox_receipts(order_id),
 actor_id TEXT NOT NULL REFERENCES users(id),
 requested_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
