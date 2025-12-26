import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-white/5 py-8 dark:bg-white/5">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-heading text-lg">
              <span className="brand-text">MyWindsurf</span> Portfolio
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">Web development services • React • UI/UX</p>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <Link className="text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white" to="/services">
              Services
            </Link>
            <Link className="text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white" to="/portfolio">
              Portfolio
            </Link>
            <Link className="text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white" to="/blog">
              Blog
            </Link>
            <Link className="text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white" to="/contact">
              Contact
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-600 dark:text-slate-300">© {new Date().getFullYear()} MyWindsurf Portfolio. All rights reserved.</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Built with React • Tailwind • Framer Motion</p>
        </div>
      </div>
    </footer>
  )
}
