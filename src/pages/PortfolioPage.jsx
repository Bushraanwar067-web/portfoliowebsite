import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { projectCategories, projects } from '../data/projects.js'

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

export default function PortfolioPage() {
  const [filter, setFilter] = useState('All')

  const filtered = useMemo(() => {
    if (filter === 'All') return projects
    return projects.filter((p) => p.category === filter)
  }, [filter])

  return (
    <PageShell title="Portfolio" description="Portfolio projects: React, UI/UX, and modern web builds.">
      <div className="glass rounded-3xl p-6">
        <h1 className="font-heading text-3xl">Portfolio</h1>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
          Six sample projects with dynamic routes. Filter by category.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {projectCategories.map((c) => (
            <FilterButton key={c} active={filter === c} onClick={() => setFilter(c)}>
              {c}
            </FilterButton>
          ))}
        </div>
      </div>

      <div className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3">
        {filtered.map((p) => (
          <Link
            key={p.id}
            to={`/portfolio/${p.id}`}
            className="glass neon-hover mb-6 inline-block w-full overflow-hidden rounded-3xl"
          >
            <img
              src={p.image}
              alt={p.title}
              loading="lazy"
              className="h-44 w-full object-cover"
            />
            <div className="p-5">
              <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">{p.category}</p>
              <p className="mt-2 font-heading text-xl">{p.title}</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{p.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.slice(0, 3).map((t) => (
                  <span key={t} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </PageShell>
  )
}
