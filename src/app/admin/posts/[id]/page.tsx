import { createClient } from '@/utils/supabase/server'
import { updatePost } from '@/app/actions/posts'
import PostForm from '@/app/admin/components/PostForm'
import { notFound } from 'next/navigation'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditPostPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()
  const { data: post } = await supabase
    .from('posts')
    .select('id, title, slug, excerpt, content, tags, status')
    .eq('id', id)
    .single()

  if (!post) notFound()

  const boundUpdate = updatePost.bind(null, post.id)

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <a href="/admin" className="text-xs text-[#71717a] hover:text-white transition-colors font-mono">
          ← back
        </a>
        <h1 className="text-xl font-bold text-white mt-2">Edit post</h1>
      </div>
      <PostForm action={boundUpdate} post={post} />
    </div>
  )
}
