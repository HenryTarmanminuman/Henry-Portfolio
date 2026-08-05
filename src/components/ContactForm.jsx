import { useState } from 'react'
import { HiOutlinePaperAirplane } from 'react-icons/hi'
import { profile } from '../data/content'
import Reveal from './Reveal'

const initialState = { name: '', email: '', subject: '', message: '' }

export default function ContactForm() {
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email'
    if (!form.subject.trim()) next.subject = 'Please enter a subject'
    if (!form.message.trim()) next.message = 'Please write a message'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const body = `${form.message}\n\n— ${form.name} (${form.email})`
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto

    setStatus('sent')
    setForm(initialState)
  }

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white/70 px-4 py-3.5 text-sm text-ink placeholder:text-ink-soft/40 focus:outline-none focus:ring-2 focus:ring-accent/40 ${
      errors[field] ? 'border-red-400' : 'border-line'
    }`

  return (
    <Reveal as="form" onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <input
          type="text"
          placeholder="Your name"
          value={form.name}
          onChange={update('name')}
          className={inputClass('name')}
        />
        {errors.name && <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
      </div>
      <div>
        <input
          type="email"
          placeholder="Email address"
          value={form.email}
          onChange={update('email')}
          className={inputClass('email')}
        />
        {errors.email && <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
      </div>
      <div className="sm:col-span-2">
        <input
          type="text"
          placeholder="Subject"
          value={form.subject}
          onChange={update('subject')}
          className={inputClass('subject')}
        />
        {errors.subject && <p className="mt-1.5 text-xs text-red-500">{errors.subject}</p>}
      </div>
      <div className="sm:col-span-2">
        <textarea
          rows={5}
          placeholder="Your message"
          value={form.message}
          onChange={update('message')}
          className={inputClass('message')}
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-500">{errors.message}</p>}
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-accent"
        >
          Send Message <HiOutlinePaperAirplane className="rotate-90" />
        </button>
        {status === 'sent' && (
          <p className="text-sm text-accent">Your email app should now be open — thanks for reaching out!</p>
        )}
      </div>
    </Reveal>
  )
}
