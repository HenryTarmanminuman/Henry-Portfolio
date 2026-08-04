import { useState } from 'react'
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi'
import { contact } from '../data/content.js'

const initialForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const body = `${form.message}\n\n— ${form.name} (${form.email})`
    const mailto = `mailto:${contact.emails[0]}?subject=${encodeURIComponent(
      form.subject || `Message from ${form.name || 'your site'}`,
    )}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  return (
    <div className="container-page py-16 sm:py-20">
      <p className="font-display text-sm text-emerald mb-3">
        <span className="text-cyan">$</span> ./contact --send
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-14">Contact</h1>

      <div className="grid gap-12 lg:grid-cols-[280px_1fr]">
        <div className="space-y-6">
          <div className="card-surface rounded-xl p-5">
            <HiOutlineLocationMarker className="text-cyan mb-2" size={20} />
            <h3 className="text-ink font-semibold text-sm">Location</h3>
            {contact.addressLines.map((line) => (
              <p key={line} className="text-sm text-muted">{line}</p>
            ))}
          </div>
          <div className="card-surface rounded-xl p-5">
            <HiOutlinePhone className="text-cyan mb-2" size={20} />
            <h3 className="text-ink font-semibold text-sm">Phone</h3>
            {contact.phones.map((phone) => (
              <p key={phone}>
                <a href={`tel:${phone.replace(/\s/g, '')}`} className="text-sm text-muted hover:text-ink">
                  {phone}
                </a>
              </p>
            ))}
          </div>
          <div className="card-surface rounded-xl p-5">
            <HiOutlineMail className="text-cyan mb-2" size={20} />
            <h3 className="text-ink font-semibold text-sm">Email</h3>
            {contact.emails.map((email) => (
              <p key={email}>
                <a href={`mailto:${email}`} className="text-sm text-muted hover:text-ink break-all">
                  {email}
                </a>
              </p>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card-surface rounded-xl p-6 sm:p-8 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="font-display text-xs text-muted uppercase tracking-widest">
                Name
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={update('name')}
                placeholder="Your name"
                className="mt-2 w-full rounded-lg bg-surface-2 border border-border px-4 py-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-cyan/60"
              />
            </div>
            <div>
              <label htmlFor="email" className="font-display text-xs text-muted uppercase tracking-widest">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={update('email')}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-lg bg-surface-2 border border-border px-4 py-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-cyan/60"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="font-display text-xs text-muted uppercase tracking-widest">
              Subject
            </label>
            <input
              id="subject"
              value={form.subject}
              onChange={update('subject')}
              placeholder="What's this about?"
              className="mt-2 w-full rounded-lg bg-surface-2 border border-border px-4 py-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-cyan/60"
            />
          </div>

          <div>
            <label htmlFor="message" className="font-display text-xs text-muted uppercase tracking-widest">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={form.message}
              onChange={update('message')}
              placeholder="Tell me about your project..."
              className="mt-2 w-full rounded-lg bg-surface-2 border border-border px-4 py-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-cyan/60 resize-none"
            />
          </div>

          <button
            type="submit"
            className="font-display w-full sm:w-auto rounded-lg bg-cyan text-bg px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Send message
          </button>
          <p className="text-xs text-muted">This opens your email app with the message pre-filled.</p>
        </form>
      </div>
    </div>
  )
}
