import { createPost } from '@/app/actions/posts'
import PostForm from '@/app/admin/components/PostForm'

export default function NewPostPage() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <a href="/admin" className="text-xs text-[#71717a] hover:text-white transition-colors font-mono">
          ← back
        </a>
        <h1 className="text-xl font-bold text-white mt-2">New post</h1>
      </div>
      <PostForm action={createPost} />
    </div>
  )
}
