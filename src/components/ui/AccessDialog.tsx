import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Check, X } from 'lucide-react'
import type { AccessIntent } from '../../types'

interface AccessDialogProps {
  open: boolean
  intent: AccessIntent
  onClose: () => void
}

const copy: Record<AccessIntent, { title: string; description: string; cta: string }> = {
  access: {
    title: 'Request access to Finch',
    description: 'Join the waitlist and get the desktop app as soon as it’s available for your team.',
    cta: 'Request access',
  },
  download: {
    title: 'Download the desktop app',
    description: 'Leave your email and we’ll send you the download link as soon as it’s ready.',
    cta: 'Email me the link',
  },
  signin: {
    title: 'Sign in to Finch',
    description: 'Sign-in is available to early-access teams. Leave your email and we’ll get you set up.',
    cta: 'Continue',
  },
}

export function AccessDialog({ open, intent, onClose }: AccessDialogProps) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    setSubmitted(false)
    setError('')
    setEmail('')
    inputRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const value = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError('Please enter a valid email address.')
      return
    }
    setSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-dialog-title"
    >
      <div className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-md rounded-2xl border border-ink-200 bg-white p-7 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-lg text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900"
        >
          <X size={18} />
        </button>
        {submitted ? (
          <div className="py-4 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand-700">
              <Check size={22} />
            </div>
            <h2 id="access-dialog-title" className="mt-5 text-xl font-semibold tracking-tight text-ink-950">You’re on the list</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">
              Thanks for your interest in Finch. We’ll be in touch at <span className="font-medium text-ink-900">{email}</span> as soon as your workspace is ready.
            </p>
            <button type="button" onClick={onClose} className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700">Done</button>
          </div>
        ) : (
          <>
            <div className="eyebrow">Early access</div>
            <h2 id="access-dialog-title" className="mt-4 text-2xl font-semibold tracking-tight text-ink-950">{copy[intent].title}</h2>
            <p className="mt-3 text-sm leading-6 text-ink-600">{copy[intent].description}</p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="access-email" className="sr-only">Email address</label>
                <input
                  id="access-email"
                  ref={inputRef}
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(event) => { setEmail(event.target.value); if (error) setError('') }}
                  className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink-900 outline-none transition-colors placeholder:text-ink-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/30 ${error ? 'border-error' : 'border-ink-200'}`}
                />
                {error && <p className="mt-2 text-xs font-medium text-error">{error}</p>}
              </div>
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700">
                {copy[intent].cta}
              </button>
              <p className="text-center text-xs leading-5 text-ink-500">No spam. Unsubscribe anytime.</p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
