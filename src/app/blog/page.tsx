import { createPublicClient } from '@/utils/supabase/public'
import Link from 'next/link'
import { TiltCard } from '@/components/ui/be-ui-tilt-card'
import { Highlight } from '@/components/ui/hero-highlight'

export const revalidate = 60

function readTime(content: string | null) {
  if (!content) return '1 min read'
  const mins = Math.max(1, Math.round(content.trim().split(/\s+/).length / 200))
  return `${mins} min read`
}

export default async function BlogPage() {
  const supabase = createPublicClient()
  const { data: posts } = await supabase
    .from('posts')
    .select('id, title, slug, excerpt, tags, published_at, created_at, content')
    .eq('status', 'published')
    .order('published_at', { ascending: false })

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <section className="px-6 pt-20 pb-16 max-w-7xl mx-auto w-full">
        <div className="border-l-2 border-primary/30 pl-6">
          <p className="font-mono text-[11px] tracking-widest text-primary uppercase mb-4 flex items-center gap-2">
            <span className="w-1 h-1 bg-primary inline-block" />
            WRITING_LOG
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-on-surface tracking-tight leading-none mb-4">
            Writing.
          </h1>
          <p className="text-base text-on-surface-variant max-w-lg leading-relaxed">
            Notes on backend <Highlight delay={0.4}>engineering</Highlight>,
            system design, and the <Highlight delay={0.6}>craft</Highlight> of
            building things that scale. Written for engineers who want the real
            explanation, not the tutorial version.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="px-6 pb-24 max-w-7xl mx-auto w-full">
        {!posts?.length ? (
          <p className="text-on-surface-variant/40 text-sm">
            No posts yet — check back soon.
          </p>
        ) : (
          <div className="flex flex-col gap-6">
            {posts.map((post, i) => (
              <TiltCard
                key={post.id}
                className="bg-black/30 backdrop-blur-md border border-white/8 rounded-xl hover:border-white/20 transition-colors duration-300 group"
              >
                <Link href={`/blog/${post.slug}`} className="block p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-[11px] text-on-surface-variant/40 mt-1 shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h2 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors mb-1">
                          {post.title}
                        </h2>
                        {post.excerpt && (
                          <p className="text-sm text-on-surface-variant">
                            {post.excerpt}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-[11px] tracking-widest uppercase border rounded-sm px-3 py-1 text-tertiary border-tertiary/30 bg-tertiary/5">
                        PUBLISHED
                      </span>
                      <span className="font-mono text-[11px] text-on-surface-variant/40 uppercase">
                        BLOG_POST
                      </span>
                    </div>
                  </div>

                  <div className="ml-8 md:ml-9 flex flex-wrap items-center gap-2">
                    {post.tags?.map((tag: string) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-on-surface-variant/70 bg-white/5 backdrop-blur-sm border border-white/8 rounded-sm px-3 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="font-mono text-[11px] text-on-surface-variant/40 ml-auto">
                      {new Date(post.published_at ?? post.created_at).toLocaleDateString(
                        'en-US',
                        { month: 'short', day: 'numeric', year: 'numeric' },
                      )}{' '}
                      · {readTime(post.content)}
                    </span>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
