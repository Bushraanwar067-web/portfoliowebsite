import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import PageShell from '../components/PageShell.jsx'

function ProgressBar({ label, value }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <p className="text-slate-800 dark:text-slate-100">{label}</p>
        <p className="text-slate-600 dark:text-slate-300">{value}%</p>
      </div>
      <div className="mt-2 h-2 rounded-full bg-white/10">
        <div className="h-2 rounded-full bg-brand-gradient" style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

function Testimonial({ quote, name, role }) {
  return (
    <div className="glass rounded-3xl p-6">
      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">“{quote}”</p>
      <div className="mt-4">
        <p className="font-heading text-base">{name}</p>
        <p className="text-xs text-slate-600 dark:text-slate-300">{role}</p>
      </div>
    </div>
  )
}

export default function AboutPage() {
  const skills = useMemo(
    () => [
      { label: 'React / SPA Architecture', value: 92 },
      { label: 'UI/UX Systems', value: 88 },
      { label: 'Performance + SEO', value: 90 },
      { label: 'Forms + Integrations', value: 84 },
    ],
    [],
  )

  const timeline = useMemo(
    () => [
      { year: '2021', title: 'Frontend foundations', body: 'Built reusable UI patterns and component libraries.' },
      { year: '2022', title: 'Freelance product work', body: 'Shipped landing pages and dashboards for startups.' },
      { year: '2023', title: 'Design systems focus', body: 'Established tokens, typography, and accessibility pipelines.' },
      { year: '2024', title: 'Performance-first builds', body: 'Lean bundles, lazy loading, and measurable web vitals wins.' },
    ],
    [],
  )

  const testimonials = useMemo(
    () => [
      {
        quote: 'The typography and motion polish made our brand feel instantly premium.',
        name: 'Ayesha Khan',
        role: 'Founder, Studio Aurora',
      },
      {
        quote: 'Clean code, fast delivery, and the site scores great on Lighthouse.',
        name: 'Hamid Raza',
        role: 'CTO, Neon Commerce',
      },
      {
        quote: 'Our conversions increased after the UX refresh and better page flow.',
        name: 'Sara Malik',
        role: 'Marketing Lead, Wind Analytics',
      },
    ],
    [],
  )

  const [active, setActive] = useState(0)

  return (
    <PageShell title="About" description="About MyWindsurf Portfolio: skills, timeline, and client testimonials.">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="glass neon-hover rounded-3xl p-6">
            <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">Profile</p>
            <h1 className="mt-3 font-heading text-3xl">Elegant web development, delivered.</h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              I craft modern websites and web apps with a focus on typography, performance, and calm user experiences.
              My approach blends design systems with engineering discipline.
            </p>
            <div className="mt-6 grid gap-3">
              {skills.map((s) => (
                <ProgressBar key={s.label} label={s.label} value={s.value} />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="glass rounded-3xl p-6">
            <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">Timeline</p>
            <div className="mt-5 grid gap-4">
              {timeline.map((t) => (
                <div key={t.year} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-heading text-lg">{t.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{t.year}</p>
                  </div>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{t.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 glass rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">Testimonials</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="neon-hover rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs"
                  onClick={() => setActive((i) => (i - 1 + testimonials.length) % testimonials.length)}
                >
                  Prev
                </button>
                <button
                  type="button"
                  className="neon-hover rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs"
                  onClick={() => setActive((i) => (i + 1) % testimonials.length)}
                >
                  Next
                </button>
              </div>
            </div>

            <div className="mt-5 overflow-hidden">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.25 }}
              >
                <Testimonial {...testimonials[active]} />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
