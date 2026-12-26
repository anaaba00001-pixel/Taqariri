ALTER TABLE test_payment_orders ADD COLUMN idempotency_key TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS test_payment_orders_idempotency ON test_payment_orders(user_id,idempotency_key) WHERE idempotency_key IS NOT NULL;

