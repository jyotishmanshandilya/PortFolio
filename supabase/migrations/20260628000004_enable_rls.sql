-- Enable Row Level Security
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Anon/public: can only read published posts
CREATE POLICY posts_public_read
    ON posts
    FOR SELECT
    TO anon
    USING (status = 'published');

-- Authenticated admin: full access to all posts
CREATE POLICY posts_admin_all
    ON posts
    FOR ALL
    TO authenticated
    USING (TRUE)
    WITH CHECK (TRUE);
