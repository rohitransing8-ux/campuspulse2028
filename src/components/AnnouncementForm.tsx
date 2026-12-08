import { AlertCircle, CheckCircle2, Loader2, Megaphone } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import type { AnnouncementCategory, AnnouncementItem } from '../types/campus'

const ANNOUNCEMENT_CATEGORIES: AnnouncementCategory[] = [
  'Academic',
  'Events',
  'Operations',
  'Maintenance',
  'Emergency',
]

interface AnnouncementFormProps {
  onAddAnnouncement: (input: {
    title: string
    message: string
    category: AnnouncementCategory
    date: string
  }) => AnnouncementItem
}

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10)
}

export function AnnouncementForm({ onAddAnnouncement }: AnnouncementFormProps) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<AnnouncementCategory>('Operations')
  const [date, setDate] = useState(getTodayIso)
  const [message, setMessage] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isPublishing, setIsPublishing] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setSuccessMessage(null)

    if (!title.trim() || !message.trim() || !date) {
      setError('Please enter an announcement title, date, and message.')
      return
    }

    setIsPublishing(true)
    window.setTimeout(() => {
      const created = onAddAnnouncement({ title, message, category, date })
      setTitle('')
      setMessage('')
      setCategory('Operations')
      setDate(getTodayIso())
      setIsPublishing(false)
      setSuccessMessage(
        `Published "${created.title}" (${created.category}) to campus feed.`,
      )
    }, 250)
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
          <Megaphone className="h-4 w-4" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Publish Campus Announcement
          </h3>
          <p className="text-xs text-slate-500">
            Demo Admin Action • Saved to localStorage
          </p>
        </div>
      </div>

      {successMessage && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-800"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label
            htmlFor="announcement-title"
            className="block text-xs font-semibold text-slate-700"
          >
            Announcement Title
          </label>
          <input
            id="announcement-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Library extended hours during finals week"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="announcement-category"
              className="block text-xs font-semibold text-slate-700"
            >
              Category
            </label>
            <select
              id="announcement-category"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as AnnouncementCategory)
              }
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
            >
              {ANNOUNCEMENT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="announcement-date"
              className="block text-xs font-semibold text-slate-700"
            >
              Announcement Date
            </label>
            <input
              id="announcement-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="announcement-message"
            className="block text-xs font-semibold text-slate-700"
          >
            Message Details
          </label>
          <textarea
            id="announcement-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share timings, affected buildings, or student instructions..."
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isPublishing}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isPublishing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Publishing...</span>
            </>
          ) : (
            <span>Publish Announcement</span>
          )}
        </button>
      </form>
    </div>
  )
}
