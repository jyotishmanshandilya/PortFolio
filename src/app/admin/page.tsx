import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import PostActions from './components/PostActions'

export default async function AdminDashboard() {
  const supabase = await createClient()
  const { data: posts } = await supabase
    .from('posts')
    .select('id, title, slug, status, tags, published_at, created_at')
    .order('created_at', { ascending: false })

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-white">Posts</h1>
        <Link
          href="/admin/posts/new"
          className="bg-[#f08c00] hover:bg-[#d47a00] text-black text-sm font-semibold rounded-lg px-4 py-2 transition-colors"
        >
          + New Post
        </Link>
      </div>

      {!posts?.length ? (
        <div className="text-center py-24 text-[#52525b]">
          <p className="text-sm">No posts yet.</p>
          <Link href="/admin/posts/new" className="text-[#f08c00] hover:underline text-sm mt-2 inline-block">
            Create your first post →
          </Link>
        </div>
      ) : (
        <div className="border border-[#27272a] rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#27272a] bg-[#0c0c0f]">
                <th className="text-left text-[#71717a] font-medium px-4 py-3">Title</th>
                <th className="text-left text-[#71717a] font-medium px-4 py-3">Status</th>
                <th className="text-left text-[#71717a] font-medium px-4 py-3 hidden md:table-cell">Tags</th>
                <th className="text-left text-[#71717a] font-medium px-4 py-3 hidden md:table-cell">Date</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {posts.map((post, i) => (
                <tr
                  key={post.id}
                  className={`border-b border-[#27272a] last:border-0 ${i % 2 === 0 ? 'bg-[#09090b]' : 'bg-[#0c0c0f]'}`}
                >
                  <td className="px-4 py-3">
                    <p className="text-white font-medium truncate max-w-[200px]">{post.title}</p>
                    <p className="text-[#52525b] text-xs font-mono">{post.slug}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        post.status === 'published'
                          ? 'bg-[#065f46] text-[#34d399]'
                          : 'bg-[#27272a] text-[#71717a]'
                      }`}
                    >
                      {post.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {post.tags?.slice(0, 3).map((tag: string) => (
                        <span key={tag} className="bg-[#1e1e22] text-[#a1a1aa] text-xs rounded px-1.5 py-0.5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#52525b] text-xs hidden md:table-cell whitespace-nowrap">
                    {new Date(post.published_at ?? post.created_at).toLocaleDateString('en-US', {
                      month: 'short', day: 'numeric', year: 'numeric',
                    })}
                  </td>
                  <td className="px-4 py-3">
                    <PostActions id={post.id} status={post.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
