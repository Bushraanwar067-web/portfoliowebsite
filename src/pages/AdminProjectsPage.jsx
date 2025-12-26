import { useMemo, useState } from 'react'
import PageShell from '../components/PageShell.jsx'
import { projects } from '../data/projects.js'
import { isAdminDemoEnabled, setAdminDemoEnabled } from '../components/ProtectedRoute.jsx'

export default function AdminProjectsPage() {
  const [enabled, setEnabled] = useState(isAdminDemoEnabled())
  const rows = useMemo(() => projects.map((p) => ({ id: p.id, title: p.title, category: p.category })), [])

  const toggle = () => {
    const next = !enabled
    setEnabled(next)
    setAdminDemoEnabled(next)
  }

  return (
    <PageShell title="Admin" description="Protected admin route demo.">
      <div className="glass rounded-3xl p-6">
        <h1 className="font-heading text-3xl">Admin (demo)</h1>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
          This is a demo protected route. The “auth” flag is stored in localStorage.
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm">
            Admin enabled: <span className="font-semibold">{enabled ? 'true' : 'false'}</span>
          </div>
          <button
            type="button"
            onClick={toggle}
            className="neon-hover rounded-2xl bg-brand-gradient px-6 py-3 text-sm font-semibold text-white"
          >
            Toggle admin flag
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5">
              <tr>
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">Title</th>
                <th className="px-4 py-3 font-semibold">Category</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-white/10">
                  <td className="px-4 py-3 font-mono text-xs">{r.id}</td>
                  <td className="px-4 py-3">{r.title}</td>
                  <td className="px-4 py-3">{r.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageShell>
  )
}
