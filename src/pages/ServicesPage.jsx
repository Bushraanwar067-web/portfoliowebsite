import { motion } from 'framer-motion'
import PageShell from '../components/PageShell.jsx'

const services = [
  {
    title: 'Premium Landing Pages',
    body: 'Elegant serif typography, glass cards, and conversion-ready structure.',
    price: '$499+',
  },
  {
    title: 'React Web Apps',
    body: 'Dynamic routing, code splitting, and reusable components for scale.',
    price: '$1,499+',
  },
  {
    title: 'UI/UX Redesign',
    body: 'Upgrade hierarchy, accessibility, and microinteractions with Framer Motion.',
    price: '$899+',
  },
  {
    title: 'Performance & SEO',
    body: 'Lighthouse improvements, meta tags, and loading strategy upgrades.',
    price: '$299+',
  },
]

const pricing = [
  {
    name: 'Starter',
    price: '$499',
    features: ['Single page', 'Responsive design', 'Basic SEO', 'Contact section'],
  },
  {
    name: 'Growth',
    price: '$1,499',
    features: ['Multi-page', 'Animations', 'Blog/portfolio structure', 'Performance pass'],
  },
  {
    name: 'Pro',
    price: '$2,999',
    features: ['Custom design system', 'Advanced routes', 'Integrations', 'Ongoing support'],
  },
]

export default function ServicesPage() {
  return (
    <PageShell title="Services" description="Web development services: React apps, landing pages, UI/UX, performance and SEO.">
      <div className="flex flex-col gap-10">
        <div className="glass rounded-3xl p-6">
          <h1 className="font-heading text-3xl">Services</h1>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
            A calm process, premium design, and modern engineering—tailored to your goals.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <motion.div
              key={s.title}
              className="glass neon-hover rounded-3xl p-6"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <p className="font-heading text-xl">{s.title}</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{s.body}</p>
              <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">From {s.price}</p>
            </motion.div>
          ))}
        </div>

        <div className="glass rounded-3xl p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">Pricing</p>
              <p className="mt-2 font-heading text-2xl">Simple tiers, premium execution</p>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200">Custom quotes available</p>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {pricing.map((p) => (
              <div key={p.name} className="neon-hover rounded-3xl border border-white/15 bg-white/10 p-6">
                <p className="font-heading text-lg">{p.name}</p>
                <p className="mt-2 text-3xl font-semibold">{p.price}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-1 inline-block h-2 w-2 rounded-full bg-brand-500" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  )
}
