BEGIN TRANSACTION;
CREATE TABLE admin_audit(
 id TEXT PRIMARY KEY, actor_id TEXT NOT NULL REFERENCES users(id), target_id TEXT NOT NULL REFERENCES users(id),
 action TEXT NOT NULL CHECK(action IN ('trial_granted','trial_revoked')), detail TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE admin_trials(
 user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
 plan_id TEXT NOT NULL REFERENCES plans(id) CHECK(plan_id IN ('monthly','yearly')),
 ends_at TEXT NOT NULL,
 assigned_by TEXT NOT NULL REFERENCES users(id),
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE auth_credentials (
 user_id TEXT NOT NULL PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
 email TEXT NOT NULL UNIQUE COLLATE NOCASE, display_name TEXT NOT NULL,
 password_hash TEXT NOT NULL, password_salt TEXT NOT NULL, password_iterations INTEGER NOT NULL CHECK(password_iterations>=600000),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE auth_rate_limits (
 key TEXT NOT NULL, window_start INTEGER NOT NULL, count INTEGER NOT NULL DEFAULT 1,
 PRIMARY KEY(key,window_start)
);
CREATE TABLE auth_sessions (
 token_hash TEXT NOT NULL PRIMARY KEY, user_id TEXT NOT NULL REFERENCES auth_credentials(user_id) ON DELETE CASCADE,
 expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL
);
CREATE TABLE auth_tokens (
 token_hash TEXT NOT NULL PRIMARY KEY, purpose TEXT NOT NULL CHECK(purpose IN ('signup','reset')),
 email TEXT NOT NULL, expires_at INTEGER NOT NULL, consumed_at INTEGER
);
CREATE TABLE invoices (
 id TEXT NOT NULL PRIMARY KEY,user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 subscription_id TEXT REFERENCES subscriptions(id),number TEXT NOT NULL UNIQUE,
 amount_halalas INTEGER NOT NULL CHECK(amount_halalas>=0),currency TEXT NOT NULL DEFAULT 'SAR' CHECK(currency='SAR'),
 status TEXT NOT NULL CHECK(status IN ('paid','refunded','void')),issued_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE payment_events (provider TEXT NOT NULL, event_id TEXT NOT NULL, event_type TEXT NOT NULL, received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(provider,event_id));
CREATE TABLE plans (id TEXT PRIMARY KEY, name TEXT NOT NULL, price_halalas INTEGER NOT NULL CHECK(price_halalas>=0), currency TEXT NOT NULL DEFAULT 'SAR' CHECK(currency='SAR'), billing_period TEXT NOT NULL CHECK(billing_period IN ('none','month','year')), active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)));
INSERT INTO "plans" VALUES('free','مجانية',0,'SAR','none',1);
INSERT INTO "plans" VALUES('monthly','شهرية',500,'SAR','month',1);
INSERT INTO "plans" VALUES('yearly','سنوية',2500,'SAR','year',1);
CREATE TABLE platform_admins(
 user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE profiles (id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, name TEXT NOT NULL, settings_json TEXT NOT NULL CHECK(json_valid(settings_json)), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(user_id,id));
CREATE TABLE report_backups (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 title TEXT NOT NULL, object_key TEXT NOT NULL UNIQUE, byte_size INTEGER NOT NULL CHECK(byte_size>0),
 status TEXT NOT NULL CHECK(status IN ('pending','ready')), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE report_folders (id TEXT PRIMARY KEY NOT NULL,user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,name TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,UNIQUE(user_id,name));
CREATE TABLE report_images (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, report_id TEXT NOT NULL, object_key TEXT NOT NULL UNIQUE, mime_type TEXT NOT NULL CHECK(mime_type IN ('image/jpeg','image/png','image/webp')), byte_size INTEGER NOT NULL CHECK(byte_size>0), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY(user_id,report_id) REFERENCES reports(user_id,id) ON DELETE CASCADE);
CREATE TABLE report_templates (id TEXT PRIMARY KEY NOT NULL,user_id TEXT REFERENCES users(id) ON DELETE CASCADE,name TEXT NOT NULL,content_json TEXT NOT NULL CHECK(json_valid(content_json)),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
INSERT INTO "report_templates" VALUES('activity',NULL,'تقرير نشاط مدرسي','{"title":"تقرير نشاط مدرسي","goal":"توثيق تنفيذ النشاط وتحقيق أهدافه"}','2026-12-21 22:11:10');
INSERT INTO "report_templates" VALUES('followup',NULL,'تقرير متابعة طالب','{"title":"تقرير متابعة طالب","goal":"متابعة التقدم وتحديد خطوات الدعم"}','2026-12-21 22:11:10');
INSERT INTO "report_templates" VALUES('visit',NULL,'تقرير زيارة صفية','{"title":"تقرير زيارة صفية","goal":"متابعة أداء الدرس وتوثيق الملاحظات"}','2026-12-21 22:11:10');
CREATE TABLE reports (id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, title TEXT NOT NULL DEFAULT '', content_json TEXT NOT NULL CHECK(json_valid(content_json)), schema_version INTEGER NOT NULL DEFAULT 1, revision INTEGER NOT NULL DEFAULT 1 CHECK(revision>0), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(user_id,id));
CREATE TABLE sandbox_receipts (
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
CREATE TABLE sandbox_refund_attempts (
 order_id TEXT PRIMARY KEY REFERENCES sandbox_receipts(order_id),
 actor_id TEXT NOT NULL REFERENCES users(id),
 requested_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE subscriptions (id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, plan_id TEXT NOT NULL REFERENCES plans(id), status TEXT NOT NULL CHECK(status IN ('pending','active','expired','cancelled')), starts_at TEXT, ends_at TEXT, provider_subscription_id TEXT UNIQUE, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE test_payment_orders (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 plan_id TEXT NOT NULL REFERENCES plans(id), amount_halalas INTEGER NOT NULL,
 provider_invoice TEXT UNIQUE, status TEXT NOT NULL DEFAULT 'creating',
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE users (id TEXT PRIMARY KEY, auth_provider TEXT NOT NULL, auth_subject TEXT NOT NULL, email TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(auth_provider,auth_subject));
CREATE INDEX reports_by_user_updated ON reports(user_id,updated_at DESC);
CREATE INDEX report_images_owner ON report_images(user_id,report_id);
CREATE INDEX subscriptions_owner ON subscriptions(user_id,status,ends_at);
CREATE INDEX auth_tokens_expiry ON auth_tokens(expires_at);
CREATE INDEX auth_sessions_expiry ON auth_sessions(expires_at);
CREATE INDEX auth_sessions_user ON auth_sessions(user_id);
CREATE INDEX auth_rate_limits_expiry ON auth_rate_limits(window_start);
CREATE INDEX invoices_owner ON invoices(user_id,issued_at DESC);
CREATE INDEX report_folders_owner ON report_folders(user_id);
CREATE INDEX report_templates_owner ON report_templates(user_id);
CREATE INDEX report_backups_owner ON report_backups(user_id,created_at DESC);
CREATE INDEX test_payment_orders_owner ON test_payment_orders(user_id,created_at DESC);
CREATE INDEX admin_audit_recent ON admin_audit(created_at DESC);
CREATE INDEX sandbox_receipts_owner ON sandbox_receipts(user_id,ends_at DESC);
COMMIT;
