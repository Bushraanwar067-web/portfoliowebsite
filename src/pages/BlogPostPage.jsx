import { Link, useParams } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { getPostBySlug, getRelatedPosts } from '../data/posts.js'

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) {
    return (
      <PageShell title="Blog" description="Blog post not found">
        <div className="glass rounded-3xl p-6">
          <p className="font-heading text-2xl">Post not found</p>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">That blog slug doesn’t exist.</p>
          <Link className="mt-4 inline-flex text-sm font-semibold text-slate-900 dark:text-white" to="/blog">
            Back to blog →
          </Link>
        </div>
      </PageShell>
    )
  }

  const related = getRelatedPosts(post.slug, 2)

  return (
    <PageShell title={post.title} description={post.excerpt}>
      <article className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="glass overflow-hidden rounded-3xl">
            <img src={post.heroImage} alt={post.title} loading="lazy" className="h-64 w-full object-cover sm:h-80" />
            <div className="p-6">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">{post.category}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300">{post.readTime}</p>
              </div>
              <h1 className="mt-3 font-heading text-3xl">{post.title}</h1>
              <p className="mt-3 text-sm text-slate-700 dark:text-slate-200">{post.excerpt}</p>

              <div className="prose prose-slate mt-6 max-w-none dark:prose-invert">
                {post.sections.map((s) => (
                  <section key={s.id} id={s.id}>
                    <h2>{s.title}</h2>
                    <p>{s.body}</p>
                  </section>
                ))}

                <figure>
                  <img
                    src="https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1400&q=80"
                    alt="Decorative"
                    loading="lazy"
                  />
                  <figcaption>Sample inline image (lazy-loaded).</figcaption>
                </figure>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/blog"
                  className="neon-hover inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold"
                >
                  Back to blog
                </Link>
              </div>
            </div>
          </div>

          {related.length ? (
            <div className="mt-8">
              <p className="mb-3 font-heading text-xl">Related posts</p>
              <div className="grid gap-4 md:grid-cols-2">
                {related.map((r) => (
                  <Link key={r.slug} to={`/blog/${r.slug}`} className="glass neon-hover rounded-3xl p-5">
                    <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">{r.category}</p>
                    <p className="mt-2 font-heading text-lg">{r.title}</p>
                    <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{r.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <aside className="lg:col-span-4">
          <div className="glass sticky top-28 rounded-3xl p-6">
            <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">Table of contents</p>
            <ul className="mt-4 space-y-2 text-sm">
              {post.sections.map((s) => (
                <li key={s.id}>
                  <a className="text-slate-800 hover:underline dark:text-slate-100" href={`#${s.id}`}>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </article>
    </PageShell>
  )
}
