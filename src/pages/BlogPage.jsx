import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { postCategories, posts } from '../data/posts.js'

function FilterButton({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'neon-hover rounded-xl border px-4 py-2 text-xs',
        active
          ? 'border-white/20 bg-white/15 text-slate-950 dark:text-white'
          : 'border-white/10 bg-white/5 text-slate-700 dark:text-slate-200',
      ].join(' ')}
    >
      {children}
    </button>
  )
}

export default function BlogPage() {
  const [filter, setFilter] = useState('All')

  const filtered = useMemo(() => {
    if (filter === 'All') return posts
    return posts.filter((p) => p.category === filter)
  }, [filter])

  return (
    <PageShell title="Blog" description="Blog posts about React, UI/UX, and performance.">
      <div className="glass rounded-3xl p-6">
        <h1 className="font-heading text-3xl">Blog</h1>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
          Four sample articles with category filters and dynamic routing.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {postCategories.map((c) => (
            <FilterButton key={c} active={filter === c} onClick={() => setFilter(c)}>
              {c}
            </FilterButton>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((p) => (
          <Link key={p.slug} to={`/blog/${p.slug}`} className="glass neon-hover overflow-hidden rounded-3xl">
            <img src={p.heroImage} alt={p.title} loading="lazy" className="h-44 w-full object-cover" />
            <div className="p-6">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">{p.category}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300">{p.readTime}</p>
              </div>
              <p className="mt-2 font-heading text-xl">{p.title}</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{p.excerpt}</p>
              <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">Read →</p>
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  )
}
