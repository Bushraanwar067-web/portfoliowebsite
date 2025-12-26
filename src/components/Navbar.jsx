import { useContext, useEffect, useMemo, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ThemeContext } from '../providers/ThemeProvider.jsx'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

function NavItem({ to, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        [
          'rounded-lg px-3 py-2 text-sm transition',
          isActive
            ? 'bg-white/15 text-slate-950 shadow-neon dark:text-white'
            : 'text-slate-700 hover:bg-white/10 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white',
        ].join(' ')
      }
      end={to === '/'}
    >
      {label}
    </NavLink>
  )
}

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const mobileItems = useMemo(() => navItems, [])

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass mt-4 flex items-center justify-between rounded-2xl px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="inline-block h-8 w-8 rounded-xl bg-brand-gradient shadow-neon" />
            <div className="leading-tight">
              <p className="font-heading text-sm sm:text-base">
                <span className="brand-text">MyWindsurf</span> Portfolio
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">Web Development Services</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavItem key={item.to} to={item.to} label={item.label} />
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="neon-hover rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs text-slate-800 dark:text-slate-100"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="neon-hover inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs text-slate-800 dark:text-slate-100 md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {open ? (
          <div className="glass mt-3 rounded-2xl p-3 md:hidden">
            <div className="grid gap-1">
              {mobileItems.map((item) => (
                <NavItem key={item.to} to={item.to} label={item.label} onClick={() => setOpen(false)} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  )
}
