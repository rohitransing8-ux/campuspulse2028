import { Activity, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

export function FooterCTA() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <>
      <section
        id="cta"
        className="scroll-mt-20 border-t border-slate-200/80 bg-white py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-900 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to modernize campus operations?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Start with CampusPulse for your department or pilot program. Leave
              your institutional email to preview onboarding workflows.
            </p>

            {submitted ? (
              <div className="mx-auto mt-8 inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 px-5 py-3 text-sm font-medium text-emerald-300 ring-1 ring-emerald-400/30">
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  Request recorded locally — CampusPulse onboarding preview
                  ready.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="campus-email" className="sr-only">
                  Institutional email
                </label>
                <input
                  id="campus-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="dean@university.edu"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white placeholder-slate-400 focus:border-indigo-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-400"
                >
                  Request Access
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-50 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-semibold text-slate-800">
            <Activity className="h-4 w-4 text-indigo-600" />
            <span>CampusPulse</span>
          </div>
          <p>Built with React, TypeScript, Vite &amp; Tailwind CSS.</p>
          <div className="flex items-center gap-5">
            <a href="#dashboard-preview" className="hover:text-slate-900">
              Dashboard
            </a>
            <a href="#modules" className="hover:text-slate-900">
              Modules
            </a>
            <a href="#operations" className="hover:text-slate-900">
              Operations
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
