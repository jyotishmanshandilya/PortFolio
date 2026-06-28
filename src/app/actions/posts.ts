'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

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

export async function createPost(
  prevState: PostState,
  formData: FormData
): Promise<PostState> {
  const supabase = await createClient()
  const title = formData.get('title') as string
  const slug = (formData.get('slug') as string).trim() || toSlug(title)
  const status = formData.get('status') as string

  const { error } = await supabase.from('posts').insert({
    title,
    slug,
    excerpt: (formData.get('excerpt') as string) || null,
    content: (formData.get('content') as string) || null,
    tags: parseTags(formData.get('tags') as string),
    status,
    published_at: status === 'published' ? new Date().toISOString() : null,
  })

  if (error) return { error: error.message }
  revalidatePath('/admin')
  revalidatePath('/blog')
  redirect('/admin')
}

export async function updatePost(
  id: string,
  prevState: PostState,
  formData: FormData
): Promise<PostState> {
  const supabase = await createClient()
  const status = formData.get('status') as string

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

  if (error) return { error: error.message }
  revalidatePath('/admin')
  revalidatePath('/blog')
  redirect('/admin')
}

export async function deletePost(id: string) {
  const supabase = await createClient()
  await supabase.from('posts').delete().eq('id', id)
  revalidatePath('/admin')
  revalidatePath('/blog')
}

export async function togglePublish(id: string, currentStatus: string) {
  const supabase = await createClient()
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
