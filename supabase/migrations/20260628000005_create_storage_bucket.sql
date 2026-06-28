-- Supabase Storage: public bucket for blog cover images
INSERT INTO storage.buckets (id, name, public)
VALUES ('blog-covers', 'blog-covers', TRUE)
ON CONFLICT (id) DO NOTHING;

-- Allow anyone to read cover images
CREATE POLICY blog_covers_public_read
    ON storage.objects
    FOR SELECT
    TO anon
    USING (bucket_id = 'blog-covers');

-- Allow authenticated admin to upload
CREATE POLICY blog_covers_admin_insert
    ON storage.objects
    FOR INSERT
    TO authenticated
    WITH CHECK (bucket_id = 'blog-covers');

-- Allow authenticated admin to delete
CREATE POLICY blog_covers_admin_delete
    ON storage.objects
    FOR DELETE
    TO authenticated
    USING (bucket_id = 'blog-covers');
