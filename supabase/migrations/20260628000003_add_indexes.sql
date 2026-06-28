-- Fast lookups for public blog routes
CREATE INDEX IF NOT EXISTS idx_posts_slug         ON posts (slug);
CREATE INDEX IF NOT EXISTS idx_posts_status       ON posts (status);
CREATE INDEX IF NOT EXISTS idx_posts_published_at ON posts (published_at DESC NULLS LAST);

-- GIN index for tag array filtering (e.g. WHERE 'nextjs' = ANY(tags))
CREATE INDEX IF NOT EXISTS idx_posts_tags ON posts USING GIN (tags);
