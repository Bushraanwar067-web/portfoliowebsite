import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageShell from '../components/PageShell.jsx'

export default function NotFoundPage() {
  return (
    <PageShell title="404" description="Page not found">
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="glass neon-hover max-w-xl rounded-3xl p-8 text-center">
          <motion.div
            className="mx-auto mb-4 h-20 w-20 rounded-3xl bg-brand-gradient"
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.03, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">Error</p>
          <h1 className="mt-2 font-heading text-4xl">404</h1>
          <p className="mt-3 text-sm text-slate-700 dark:text-slate-200">
            The page drifted into the wind. Let’s get you back.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center justify-center rounded-2xl bg-brand-gradient px-6 py-3 text-sm font-semibold text-white"
          >
            Back to home
          </Link>
        </div>
      </div>
    </PageShell>
  )
}
