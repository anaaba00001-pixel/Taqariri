ALTER TABLE auth_sessions ADD COLUMN session_id TEXT;
ALTER TABLE auth_sessions ADD COLUMN user_agent TEXT NOT NULL DEFAULT '';
ALTER TABLE auth_sessions ADD COLUMN last_seen_at INTEGER;
UPDATE auth_sessions SET session_id=lower(hex(randomblob(16))),last_seen_at=created_at WHERE session_id IS NULL;
CREATE UNIQUE INDEX IF NOT EXISTS auth_sessions_session_id ON auth_sessions(session_id);

