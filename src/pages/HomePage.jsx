import { Link } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import PageShell from '../components/PageShell.jsx'
import Typewriter from '../components/Typewriter.jsx'

function Stat({ label, value }) {
  return (
    <div className="glass rounded-2xl px-5 py-4">
      <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">{label}</p>
      <p className="mt-2 font-heading text-2xl">{value}</p>
    </div>
  )
}

function useCountUp(target, durationMs = 900) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    const start = performance.now()
    let raf = 0

    const tick = (now) => {
      const t = Math.min(1, (now - start) / durationMs)
      setValue(Math.floor(target * t))
      if (t < 1) raf = window.requestAnimationFrame(tick)
    }

    raf = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(raf)
  }, [durationMs, target])

  return value
}

export default function HomePage() {
  const headlineWords = useMemo(() => ['Web Development', 'UI/UX', 'React Apps', 'Modern Design'], [])
  const projects = useCountUp(48)
  const clients = useCountUp(22)
  const audits = useCountUp(110)

  return (
    <PageShell
      title="Home"
      description="MyWindsurf Portfolio — elegant web development services with modern serif design."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-slate-700 dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-brand-500 shadow-neon" />
            Available for projects
          </div>

          <h1 className="mt-5 font-heading text-4xl leading-tight sm:text-5xl">
            Elegant sites that feel
            <span className="brand-text"> premium</span>.
          </h1>

          <p className="mt-4 text-lg text-slate-700 dark:text-slate-200">
            I design and build <span className="font-semibold">fast</span>, <span className="font-semibold">responsive</span>, and
            <span className="font-semibold"> conversion-friendly</span> web experiences.
          </p>

          <div className="mt-5 text-slate-700 dark:text-slate-200">
            <span className="text-sm text-slate-600 dark:text-slate-300">Specializing in </span>
            <span className="font-heading text-lg">
              <Typewriter words={headlineWords} />
            </span>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="neon-hover inline-flex items-center justify-center rounded-2xl bg-brand-gradient px-6 py-3 text-sm font-semibold text-white"
            >
              Start a project
            </Link>
            <Link
              to="/portfolio"
              className="neon-hover inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100"
            >
              View portfolio
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Stat label="Projects shipped" value={`${projects}+`} />
            <Stat label="Happy clients" value={`${clients}+`} />
            <Stat label="Performance audits" value={`${audits}+`} />
          </div>
        </div>

        <div className="lg:col-span-5">
          <motion.div
            className="glass neon-hover relative overflow-hidden rounded-3xl p-6"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl" />
            <div className="absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

            <p className="font-heading text-2xl">Signature stack</p>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
              React 18 + Vite • Router v6 • Tailwind Typography • Framer Motion
            </p>

            <div className="mt-6 grid gap-3">
              {[
                { k: 'Design', v: 'Serif-led, glass + neon accents' },
                { k: 'Build', v: 'Component-driven, maintainable code' },
                { k: 'Ship', v: 'SEO + performance + accessibility' },
              ].map((row) => (
                <div key={row.k} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">{row.k}</p>
                  <p className="mt-1 text-sm text-slate-800 dark:text-slate-100">{row.v}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {[{
          title: 'Landing pages',
          body: 'High-converting marketing pages with premium typography and motion.',
          to: '/services',
        }, {
          title: 'Web apps',
          body: 'Dynamic routing, code splitting, and clean architecture for growth.',
          to: '/portfolio',
        }, {
          title: 'UI/UX refresh',
          body: 'Upgrade visual hierarchy, accessibility, and brand polish.',
          to: '/about',
        }].map((card) => (
          <Link key={card.title} to={card.to} className="glass neon-hover rounded-3xl p-6">
            <p className="font-heading text-xl">{card.title}</p>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{card.body}</p>
            <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">Learn more →</p>
          </Link>
        ))}
      </div>
    </PageShell>
  )
}
