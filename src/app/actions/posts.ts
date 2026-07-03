'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { ADMIN_EMAIL } from '@/utils/admin'

export type PostState = { error: string } | undefined

function toSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function parseTags(raw: string) {
  return raw.split(',').map(t => t.trim()).filter(Boolean)
}

// Server actions are publicly reachable POST endpoints regardless of the
// middleware /admin guard, so each mutation must verify auth itself.
// RLS is the second line of defense.
async function requireAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user || user.email !== ADMIN_EMAIL) return null
  return supabase
}

function parseStatus(raw: FormDataEntryValue | null): 'draft' | 'published' {
  return raw === 'published' ? 'published' : 'draft'
}

function saveError(error: { code?: string }): PostState {
  return {
    error:
      error.code === '23505'
        ? 'A post with this slug already exists.'
        : 'Failed to save post.',
  }
}

export async function createPost(
  prevState: PostState,
  formData: FormData
): Promise<PostState> {
  const supabase = await requireAdmin()
  if (!supabase) return { error: 'Unauthorized.' }

  const title = formData.get('title') as string
  const slug = (formData.get('slug') as string).trim() || toSlug(title)
  const status = parseStatus(formData.get('status'))

  const { error } = await supabase.from('posts').insert({
    title,
    slug,
    excerpt: (formData.get('excerpt') as string) || null,
    content: (formData.get('content') as string) || null,
    tags: parseTags(formData.get('tags') as string),
    status,
    published_at: status === 'published' ? new Date().toISOString() : null,
  })

  if (error) return saveError(error)
  revalidatePath('/admin')
  revalidatePath('/blog')
  redirect('/admin')
}

export async function updatePost(
  id: string,
  prevState: PostState,
  formData: FormData
): Promise<PostState> {
  const supabase = await requireAdmin()
  if (!supabase) return { error: 'Unauthorized.' }

  const status = parseStatus(formData.get('status'))

  const { error } = await supabase
    .from('posts')
    .update({
      title: formData.get('title') as string,
      slug: (formData.get('slug') as string).trim(),
      excerpt: (formData.get('excerpt') as string) || null,
      content: (formData.get('content') as string) || null,
      tags: parseTags(formData.get('tags') as string),
      status,
      published_at: status === 'published' ? new Date().toISOString() : null,
    })
    .eq('id', id)

  if (error) return saveError(error)
  revalidatePath('/admin')
  revalidatePath('/blog')
  redirect('/admin')
}

export async function deletePost(id: string) {
  const supabase = await requireAdmin()
  if (!supabase) return
  await supabase.from('posts').delete().eq('id', id)
  revalidatePath('/admin')
  revalidatePath('/blog')
}

export async function togglePublish(id: string, currentStatus: string) {
  const supabase = await requireAdmin()
  if (!supabase) return
  const status = currentStatus === 'published' ? 'draft' : 'published'
  await supabase
    .from('posts')
    .update({
      status,
      published_at: status === 'published' ? new Date().toISOString() : null,
    })
    .eq('id', id)
  revalidatePath('/admin')
  revalidatePath('/blog')
}
