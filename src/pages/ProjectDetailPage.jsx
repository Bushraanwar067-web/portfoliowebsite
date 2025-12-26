import { Link, useParams } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { getProjectById } from '../data/projects.js'

export default function ProjectDetailPage() {
  const { id } = useParams()
  const project = getProjectById(id)

  if (!project) {
    return (
      <PageShell title="Project" description="Project details">
        <div className="glass rounded-3xl p-6">
          <p className="font-heading text-2xl">Project not found</p>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">That project ID doesn’t exist.</p>
          <Link className="mt-4 inline-flex text-sm font-semibold text-slate-900 dark:text-white" to="/portfolio">
            Back to portfolio →
          </Link>
        </div>
      </PageShell>
    )
  }

  return (
    <PageShell title={project.title} description={project.summary}>
      <div className="flex flex-col gap-8">
        <div className="glass overflow-hidden rounded-3xl">
          <img src={project.image} alt={project.title} loading="lazy" className="h-64 w-full object-cover sm:h-80" />
          <div className="p-6">
            <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">{project.category}</p>
            <h1 className="mt-2 font-heading text-3xl">{project.title}</h1>
            <p className="mt-3 text-sm text-slate-700 dark:text-slate-200">{project.summary}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="neon-hover inline-flex items-center justify-center rounded-2xl bg-brand-gradient px-6 py-3 text-sm font-semibold text-white"
              >
                Live demo
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="neon-hover inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold"
              >
                Source code
              </a>
              <Link
                to="/portfolio"
                className="neon-hover inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold"
              >
                Back
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {project.sections.map((s) => (
            <div key={s.heading} className="glass rounded-3xl p-6">
              <p className="font-heading text-xl">{s.heading}</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  )
}
