'use client'

import { useActionState, useEffect, useRef } from 'react'
import type { PostState } from '@/app/actions/posts'

interface Post {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string | null
  tags: string[]
  status: string
}

interface Props {
  action: (prevState: PostState, formData: FormData) => Promise<PostState>
  post?: Post
}

function toSlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export default function PostForm({ action, post }: Props) {
  const [state, formAction, pending] = useActionState(action, undefined)
  const slugRef = useRef<HTMLInputElement>(null)
  const slugEdited = useRef(false)

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!slugEdited.current && slugRef.current) {
      slugRef.current.value = toSlug(e.target.value)
    }
  }

  return (
    <form action={formAction} className="space-y-5">
      {state?.error && (
        <p className="text-sm text-[#ef4444] bg-[#ef444420] border border-[#ef444440] rounded-lg px-4 py-3">
          {state.error}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-sm text-[#a1a1aa]">Title</label>
          <input
            name="title"
            required
            defaultValue={post?.title}
            onChange={handleTitleChange}
            placeholder="My first post"
            className="w-full bg-[#0f0f12] border border-[#27272a] rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-[#52525b] focus:outline-none focus:border-[#f08c00] transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm text-[#a1a1aa]">Slug</label>
          <input
            ref={slugRef}
            name="slug"
            required
            defaultValue={post?.slug}
            onInput={() => { slugEdited.current = true }}
            placeholder="my-first-post"
            className="w-full bg-[#0f0f12] border border-[#27272a] rounded-lg px-4 py-2.5 text-white text-sm font-mono placeholder:text-[#52525b] focus:outline-none focus:border-[#f08c00] transition-colors"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm text-[#a1a1aa]">Excerpt</label>
        <textarea
          name="excerpt"
          rows={2}
          defaultValue={post?.excerpt ?? ''}
          placeholder="Short summary shown in the post list…"
          className="w-full bg-[#0f0f12] border border-[#27272a] rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-[#52525b] focus:outline-none focus:border-[#f08c00] transition-colors resize-none"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-sm text-[#a1a1aa]">Content</label>
        <textarea
          name="content"
          rows={14}
          defaultValue={post?.content ?? ''}
          placeholder="Write your post content here…"
          className="w-full bg-[#0f0f12] border border-[#27272a] rounded-lg px-4 py-2.5 text-white text-sm font-mono placeholder:text-[#52525b] focus:outline-none focus:border-[#f08c00] transition-colors resize-y"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-sm text-[#a1a1aa]">Tags <span className="text-[#52525b]">(comma-separated)</span></label>
          <input
            name="tags"
            defaultValue={post?.tags?.join(', ')}
            placeholder="nextjs, typescript, react"
            className="w-full bg-[#0f0f12] border border-[#27272a] rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-[#52525b] focus:outline-none focus:border-[#f08c00] transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm text-[#a1a1aa]">Status</label>
          <select
            name="status"
            defaultValue={post?.status ?? 'draft'}
            className="w-full bg-[#0f0f12] border border-[#27272a] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#f08c00] transition-colors"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="bg-[#f08c00] hover:bg-[#d47a00] disabled:opacity-50 text-black font-semibold rounded-lg px-6 py-2.5 text-sm transition-colors"
        >
          {pending ? 'Saving…' : post ? 'Update post' : 'Create post'}
        </button>
        <a href="/admin" className="text-sm text-[#71717a] hover:text-white transition-colors">
          Cancel
        </a>
      </div>
    </form>
  )
}
