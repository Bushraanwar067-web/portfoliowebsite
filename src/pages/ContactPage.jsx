import { useMemo, useState } from 'react'
import emailjs from '@emailjs/browser'
import PageShell from '../components/PageShell.jsx'

function validate(values) {
  const next = {}
  if (!values.name.trim()) next.name = 'Name is required.'
  if (!values.email.trim()) next.email = 'Email is required.'
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Enter a valid email.'
  if (!values.message.trim()) next.message = 'Message is required.'
  return next
}

export default function ContactPage() {
  const socials = useMemo(
    () => [
      { label: 'GitHub', href: 'https://github.com/' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
      { label: 'Email', href: 'mailto:hello@example.com' },
    ],
    [],
  )

  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const onSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setStatus('sending')

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS env vars are missing. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY.')
      }

      await emailjs.send(
        serviceId,
        templateId,
        { from_name: values.name, reply_to: values.email, message: values.message },
        { publicKey },
      )

      setStatus('sent')
      setValues({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
      setErrors((prev) => ({ ...prev, form: err?.message || 'Failed to send message.' }))
    }
  }

  return (
    <PageShell title="Contact" description="Contact MyWindsurf Portfolio for web development services.">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="glass rounded-3xl p-6">
            <h1 className="font-heading text-3xl">Contact</h1>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
              Send a message—this demo uses EmailJS. Add your keys in <code>.env</code> to enable sending.
            </p>

            <form className="mt-6 grid gap-4" onSubmit={onSubmit}>
              {errors.form ? <p className="text-sm text-red-500">{errors.form}</p> : null}

              <div>
                <label className="text-sm">Name</label>
                <input
                  value={values.name}
                  onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm outline-none focus:border-white/30"
                  placeholder="Your name"
                />
                {errors.name ? <p className="mt-1 text-xs text-red-500">{errors.name}</p> : null}
              </div>

              <div>
                <label className="text-sm">Email</label>
                <input
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm outline-none focus:border-white/30"
                  placeholder="you@example.com"
                />
                {errors.email ? <p className="mt-1 text-xs text-red-500">{errors.email}</p> : null}
              </div>

              <div>
                <label className="text-sm">Message</label>
                <textarea
                  rows={5}
                  value={values.message}
                  onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm outline-none focus:border-white/30"
                  placeholder="Tell me about your project…"
                />
                {errors.message ? <p className="mt-1 text-xs text-red-500">{errors.message}</p> : null}
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="neon-hover rounded-2xl bg-brand-gradient px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent!' : 'Send message'}
              </button>
            </form>
          </div>

          <div className="mt-6 glass rounded-3xl p-6">
            <p className="text-xs uppercase tracking-widest text-slate-600 dark:text-slate-300">Social</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="neon-hover rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-sm"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="glass overflow-hidden rounded-3xl">
            <iframe
              title="Map"
              loading="lazy"
              className="h-[520px] w-full"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8438211368!2d144.95373631531586!3d-37.81627917975195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43f1f0f0f3%3A0x5045675218ce6e0!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sus!4v1640000000000"
            />
          </div>
        </div>
      </div>
    </PageShell>
  )
}
