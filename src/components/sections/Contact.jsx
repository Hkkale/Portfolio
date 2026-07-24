import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  FiCheck,
  FiCheckCircle,
  FiCopy,
  FiDownload,
  FiMapPin,
  FiSend,
} from 'react-icons/fi'
import { profile, socials } from '@/data'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/animations/Reveal'
import { cn } from '@/utils/cn'

// EmailJS config via environment variables (see .env.example / README).
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const EMAILJS_READY = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm text-muted-foreground">{label}</label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 text-xs text-red-400"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [copied, setCopied] = useState(false)

  const inputCls = (hasError) =>
    cn(
      'w-full rounded-xl border bg-[var(--glass-bg)] px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-subtle focus:border-primary',
      hasError ? 'border-red-400/60' : 'border-border'
    )

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name.'
    if (!form.email.trim()) e.email = 'Please enter your email.'
    else if (!EMAIL_RE.test(form.email)) e.email = 'That email looks invalid.'
    if (!form.message.trim()) e.message = 'Please enter a message.'
    else if (form.message.trim().length < 10)
      e.message = 'A little more detail, please (10+ characters).'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const update = (key) => (ev) => {
    setForm((f) => ({ ...f, [key]: ev.target.value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard blocked — ignore */
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')
    try {
      if (EMAILJS_READY) {
        await emailjs.send(
          SERVICE_ID,
          TEMPLATE_ID,
          {
            from_name: form.name,
            reply_to: form.email,
            message: form.message,
          },
          { publicKey: PUBLIC_KEY }
        )
      } else {
        // Fallback: open the visitor's mail client with a prefilled message.
        const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
        const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      }
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build something <span className="text-gradient">together</span>
          </>
        }
        description="Have a role, a project, or just want to say hi? My inbox is always open."
      />

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Left — details */}
        <Reveal className="flex flex-col gap-6">
          <p className="text-lg leading-relaxed text-muted-foreground">
            I&apos;m currently{' '}
            <span className="text-foreground">{profile.availability.toLowerCase()}</span>.
            Whether you have a question or an opportunity, I&apos;ll do my best to
            get back to you.
          </p>

          {/* Email + copy */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-[var(--glass-bg)] p-4">
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wider text-subtle">Email</p>
              <p className="truncate text-sm text-foreground">{profile.email}</p>
            </div>
            <button
              onClick={copyEmail}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              aria-label="Copy email address"
            >
              {copied ? <FiCheck className="text-emerald-400" /> : <FiCopy />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-[var(--glass-bg)] p-4">
            <div className="grid h-10 w-10 place-items-center rounded-xl border border-border text-primary">
              <FiMapPin />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-subtle">Based in</p>
              <p className="text-sm text-foreground">{profile.location}</p>
            </div>
          </div>

          {/* Socials + resume */}
          <div className="flex flex-wrap items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={s.name}
                className="grid h-11 w-11 place-items-center rounded-full border border-border bg-[var(--glass-bg)] text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <s.icon className="text-lg" />
              </a>
            ))}
            <Button
              variant="outline"
              size="sm"
              href={profile.resumeUrl}
              icon={FiDownload}
              iconPosition="left"
              external
            >
              Résumé
            </Button>
          </div>
        </Reveal>

        {/* Right — form */}
        <Reveal delay={0.1}>
          <div className="glass rounded-3xl p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center gap-4 py-12 text-center"
                >
                  <div className="grid h-16 w-16 place-items-center rounded-full border border-emerald-400/40 bg-emerald-400/10 text-emerald-400">
                    <FiCheckCircle className="text-3xl" />
                  </div>
                  <h3 className="text-xl font-semibold">Message on its way!</h3>
                  <p className="max-w-xs text-sm text-muted-foreground">
                    Thanks for reaching out, {form.name || 'friend'}. I&apos;ll get
                    back to you as soon as I can.
                  </p>
                  <Button variant="secondary" size="sm" onClick={() => setStatus('idle')}>
                    Send another
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-5"
                >
                  <Field label="Name" error={errors.name}>
                    <input
                      type="text"
                      value={form.name}
                      onChange={update('name')}
                      placeholder="Your name"
                      className={inputCls(errors.name)}
                    />
                  </Field>
                  <Field label="Email" error={errors.email}>
                    <input
                      type="email"
                      value={form.email}
                      onChange={update('email')}
                      placeholder="you@example.com"
                      className={inputCls(errors.email)}
                    />
                  </Field>
                  <Field label="Message" error={errors.message}>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={update('message')}
                      placeholder="Tell me about your project or opportunity…"
                      className={cn(inputCls(errors.message), 'resize-none')}
                    />
                  </Field>

                  {status === 'error' && (
                    <p className="text-sm text-red-400">
                      Something went wrong. Please email me directly at {profile.email}.
                    </p>
                  )}

                  <Button
                    type="submit"
                    icon={FiSend}
                    magnetic={false}
                    disabled={status === 'sending'}
                    className="w-full"
                  >
                    {status === 'sending' ? 'Sending…' : 'Send message'}
                  </Button>

                  {import.meta.env.DEV && !EMAILJS_READY && (
                    <p className="text-center text-xs text-subtle">
                      Dev note: EmailJS isn&apos;t configured — submissions open your
                      mail client. Add keys to <code>.env</code> to send directly.
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
