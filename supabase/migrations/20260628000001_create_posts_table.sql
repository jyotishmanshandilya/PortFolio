-- Blog posts table
CREATE TABLE IF NOT EXISTS posts (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title         TEXT NOT NULL,
    slug          TEXT NOT NULL UNIQUE,
    excerpt       TEXT,
    content       TEXT,                  -- Tiptap JSON string
    cover_url     TEXT,                  -- Supabase Storage public URL
    tags          TEXT[]   DEFAULT '{}',
    status        TEXT     NOT NULL DEFAULT 'draft'
                           CHECK (status IN ('draft', 'published')),
    published_at  TIMESTAMPTZ,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
