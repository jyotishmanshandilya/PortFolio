-- Security fix: previous policies granted full access to ANY authenticated
-- user. With public signups enabled, anyone could sign up with the public
-- key and gain admin-level write access. Pin all admin policies to the
-- single admin account instead.
-- Must stay in sync with ADMIN_EMAIL in src/utils/admin.ts.

-- Posts: only the admin account gets full access
DROP POLICY IF EXISTS posts_admin_all ON posts;
CREATE POLICY posts_admin_all
    ON posts
    FOR ALL
    TO authenticated
    USING ((SELECT auth.jwt() ->> 'email') = 'jyotishmanshandilyaggn@gmail.com')
    WITH CHECK ((SELECT auth.jwt() ->> 'email') = 'jyotishmanshandilyaggn@gmail.com');

-- Published posts stay readable to authenticated visitors too (the old
-- anon-only policy left signed-in non-admins with no read access at all)
DROP POLICY IF EXISTS posts_public_read ON posts;
CREATE POLICY posts_public_read
    ON posts
    FOR SELECT
    TO anon, authenticated
    USING (status = 'published');

-- Storage: only the admin account can upload/delete cover images
DROP POLICY IF EXISTS blog_covers_admin_insert ON storage.objects;
CREATE POLICY blog_covers_admin_insert
    ON storage.objects
    FOR INSERT
    TO authenticated
    WITH CHECK (
        bucket_id = 'blog-covers'
        AND (SELECT auth.jwt() ->> 'email') = 'jyotishmanshandilyaggn@gmail.com'
    );

DROP POLICY IF EXISTS blog_covers_admin_delete ON storage.objects;
CREATE POLICY blog_covers_admin_delete
    ON storage.objects
    FOR DELETE
    TO authenticated
    USING (
        bucket_id = 'blog-covers'
        AND (SELECT auth.jwt() ->> 'email') = 'jyotishmanshandilyaggn@gmail.com'
    );
