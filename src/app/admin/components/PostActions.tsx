'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { deletePost, togglePublish } from '@/app/actions/posts'

interface Props {
  id: string
  status: string
}

export default function PostActions({ id, status }: Props) {
  const [pending, startTransition] = useTransition()
  const router = useRouter()

  const handleDelete = () => {
    if (!confirm('Delete this post?')) return
    startTransition(async () => {
      await deletePost(id)
      router.refresh()
    })
  }

  const handleToggle = () => {
    startTransition(async () => {
      await togglePublish(id, status)
      router.refresh()
    })
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleToggle}
        disabled={pending}
        className="text-xs text-[#71717a] hover:text-white border border-[#27272a] hover:border-[#52525b] rounded px-2 py-1 transition-colors disabled:opacity-40"
      >
        {status === 'published' ? 'Unpublish' : 'Publish'}
      </button>
      <a
        href={`/admin/posts/${id}`}
        className="text-xs text-[#71717a] hover:text-white border border-[#27272a] hover:border-[#52525b] rounded px-2 py-1 transition-colors"
      >
        Edit
      </a>
      <button
        onClick={handleDelete}
        disabled={pending}
        className="text-xs text-[#ef4444] hover:text-red-300 border border-[#ef444430] hover:border-[#ef4444] rounded px-2 py-1 transition-colors disabled:opacity-40"
      >
        Delete
      </button>
    </div>
  )
}
