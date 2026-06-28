-- Seed admin user for blog admin panel
-- Login: admin@admin.com / admin

CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

INSERT INTO auth.users (
    id,
    instance_id,
    email,
    encrypted_password,
    email_confirmed_at,
    role,
    aud,
    created_at,
    updated_at,
    raw_app_meta_data,
    raw_user_meta_data,
    is_super_admin,
    confirmation_token,
    recovery_token,
    email_change_token_new,
    email_change
)
VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000000',
    'admin@admin.com',
    extensions.crypt('admin', extensions.gen_salt('bf')),
    NOW(),
    'authenticated',
    'authenticated',
    NOW(),
    NOW(),
    '{"provider": "email", "providers": ["email"]}',
    '{}',
    FALSE,
    '',
    '',
    '',
    ''
)
ON CONFLICT DO NOTHING;
