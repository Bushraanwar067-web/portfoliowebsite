export default function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="glass neon-hover rounded-2xl px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-3 w-3 animate-pulse rounded-full bg-brand-500" />
          <p className="text-sm text-slate-700 dark:text-slate-200">Loading…</p>
        </div>
      </div>
    </div>
  )
}
