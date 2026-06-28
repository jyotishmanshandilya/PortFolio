import { createPublicClient } from '@/utils/supabase/public'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import MarkdownRenderer from '@/components/blog/MarkdownRenderer'

export const revalidate = 60

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const supabase = createPublicClient()
  const { data: posts } = await supabase
    .from('posts')
    .select('slug')
    .eq('status', 'published')
  return posts?.map((p) => ({ slug: p.slug })) ?? []
}

function readTime(content: string | null) {
  if (!content) return '1 min read'
  const mins = Math.max(1, Math.round(content.trim().split(/\s+/).length / 200))
  return `${mins} min read`
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const supabase = createPublicClient()

  const { data: post } = await supabase
    .from('posts')
    .select('title, slug, excerpt, content, tags, published_at, created_at')
    .eq('slug', slug)
    .eq('status', 'published')
    .single()

  if (!post) notFound()

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Link
        href="/blog"
        className="font-mono text-xs text-[#71717a] hover:text-white transition-colors mb-10 inline-block"
      >
        ← back to writing
      </Link>

      <div className="glass-panel p-8 md:p-10">
        <header className="mb-10">
          {post.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {post.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] bg-[#1e1e22] text-[#71717a] rounded px-1.5 py-0.5"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight tracking-tight mb-4">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="text-[#71717a] text-base leading-relaxed mb-4">{post.excerpt}</p>
          )}
          <div className="flex items-center gap-2 text-xs text-[#52525b] font-mono">
            <span>
              {new Date(post.published_at ?? post.created_at).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <span>·</span>
            <span>{readTime(post.content)}</span>
          </div>
        </header>

        <div className="border-t border-white/8 pt-10">
          {post.content && <MarkdownRenderer content={post.content} />}
        </div>
      </div>
    </div>
  )
}
