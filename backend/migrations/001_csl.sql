CREATE TABLE IF NOT EXISTS csl.submissions (
    id UUID PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    tags TEXT NOT NULL DEFAULT '',
    prompt TEXT NOT NULL DEFAULT '',
    contributor TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
    skill_path TEXT NOT NULL,
    skill_name TEXT NOT NULL,
    shot_path TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    reviewed_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS csl_submissions_status_idx ON csl.submissions (status, created_at DESC);
