import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FilePlus2,
  Loader2,
  MapPin,
  Search,
  Sparkles,
  Tag,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import type {
  Complaint,
  ComplaintCategory,
  ComplaintStatus,
} from '../types/campus'
import {
  assignComplaintPriority,
  COMPLAINT_CATEGORIES,
  COMPLAINT_STATUSES,
} from '../utils/priority'
import { PriorityBadge, StatusBadge } from './StatusBadges'

interface StudentDashboardProps {
  complaints: Complaint[]
  onSubmitComplaint: (input: {
    title: string
    description: string
    category: ComplaintCategory
    location: string
  }) => Complaint
}

const QUICK_LOCATIONS = [
  'Block A • Room 204',
  'Central Library • 2nd Floor',
  'Hostel B • 3rd Floor',
  'ECE Lab 2 • Ground Floor',
]

export function StudentDashboard({
  complaints,
  onSubmitComplaint,
}: StudentDashboardProps) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<ComplaintCategory>('Electricity')
  const [location, setLocation] = useState('')
  const [description, setDescription] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successBanner, setSuccessBanner] = useState<string | null>(null)

  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | ComplaintStatus>(
    'All',
  )
  const [trackedId, setTrackedId] = useState<string>(
    complaints[0]?.id ?? '',
  )

  const livePriority = useMemo(
    () => assignComplaintPriority(category, description),
    [category, description],
  )

  const filteredComplaints = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return complaints.filter((item) => {
      const matchesStatus =
        statusFilter === 'All' || item.status === statusFilter
      const matchesSearch =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      return matchesStatus && matchesSearch
    })
  }, [complaints, searchQuery, statusFilter])

  const selectedComplaint = useMemo(
    () =>
      complaints.find((item) => item.id === trackedId) ??
      filteredComplaints[0] ??
      null,
    [complaints, filteredComplaints, trackedId],
  )

  const counts = useMemo(() => {
    const active = complaints.filter((c) => c.status !== 'Resolved').length
    const resolved = complaints.filter((c) => c.status === 'Resolved').length
    return { total: complaints.length, active, resolved }
  }, [complaints])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError(null)
    setSuccessBanner(null)

    if (!title.trim() || !location.trim() || !description.trim()) {
      setFormError(
        'Please complete the complaint title, campus location, and description.',
      )
      return
    }

    setIsSubmitting(true)
    window.setTimeout(() => {
      const created = onSubmitComplaint({
        title,
        description,
        category,
        location,
      })
      setTitle('')
      setLocation('')
      setDescription('')
      setCategory('Electricity')
      setIsSubmitting(false)
      setTrackedId(created.id)
      setSuccessBanner(
        `Complaint ${created.id} submitted with ${created.priority} priority and saved to localStorage.`,
      )
    }, 300)
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-600/20">
            <Sparkles className="h-3.5 w-3.5" />
            Student Portal • Demo Workspace
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Campus Complaint Desk &amp; Live Tracker
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Report facility or IT issues in seconds. Priority is automatically
            assigned from category and urgency cues, and statuses update live.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:w-auto">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-center">
            <p className="text-[11px] font-medium text-slate-500">Submitted</p>
            <p className="text-lg font-bold text-slate-900">{counts.total}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-center">
            <p className="text-[11px] font-medium text-slate-500">Active</p>
            <p className="text-lg font-bold text-indigo-600">{counts.active}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-center">
            <p className="text-[11px] font-medium text-slate-500">Resolved</p>
            <p className="text-lg font-bold text-emerald-600">
              {counts.resolved}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <FilePlus2 className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Submit a Campus Complaint
                </h2>
                <p className="text-xs text-slate-500">
                  Saved immediately to browser localStorage
                </p>
              </div>
            </div>

            {successBanner && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-800"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{successBanner}</span>
              </div>
            )}

            {formError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-medium text-rose-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="complaint-title"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Complaint Title
                </label>
                <input
                  id="complaint-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Flickering lights and spark near switchboard"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="complaint-category"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Category
                  </label>
                  <select
                    id="complaint-category"
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as ComplaintCategory)
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                  >
                    {COMPLAINT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="complaint-location"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Campus Location
                  </label>
                  <input
                    id="complaint-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Block B • Room 302"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {QUICK_LOCATIONS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setLocation(preset)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    + {preset}
                  </button>
                ))}
              </div>

              <div>
                <label
                  htmlFor="complaint-description"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Description
                </label>
                <textarea
                  id="complaint-description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue clearly (mention urgency such as power outage, leak, or broken equipment)..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-600">
                    Auto-Assigned Priority Preview
                  </span>
                  <PriorityBadge priority={livePriority.priority} />
                </div>
                <p className="mt-1.5 text-xs text-slate-600">
                  {livePriority.reason}
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Submitting Complaint...</span>
                  </>
                ) : (
                  <span>Submit Complaint</span>
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          {selectedComplaint && (
            <div className="rounded-2xl border border-indigo-200/80 bg-white p-5 shadow-xs sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-xs font-semibold text-white">
                      {selectedComplaint.id}
                    </span>
                    <PriorityBadge priority={selectedComplaint.priority} />
                    <StatusBadge status={selectedComplaint.status} />
                  </div>
                  <h2 className="mt-2.5 text-base font-bold text-slate-900">
                    Tracking: {selectedComplaint.title}
                  </h2>
                  <p className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Tag className="h-3.5 w-3.5" />
                      {selectedComplaint.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {selectedComplaint.location}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {COMPLAINT_STATUSES.map((step, index) => {
                  const currentIndex = COMPLAINT_STATUSES.indexOf(
                    selectedComplaint.status,
                  )
                  const isDone = index <= currentIndex
                  const isCurrent = index === currentIndex
                  return (
                    <div
                      key={step}
                      className={`rounded-xl border p-3 transition-colors ${
                        isCurrent
                          ? 'border-indigo-300 bg-indigo-50/80'
                          : isDone
                            ? 'border-emerald-200 bg-emerald-50/50'
                            : 'border-slate-200 bg-slate-50/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-slate-500">
                          Step {index + 1}
                        </span>
                        {isDone && (
                          <CheckCircle2
                            className={`h-4 w-4 ${
                              isCurrent ? 'text-indigo-600' : 'text-emerald-600'
                            }`}
                          />
                        )}
                      </div>
                      <p
                        className={`mt-1 text-xs font-bold ${
                          isDone ? 'text-slate-900' : 'text-slate-400'
                        }`}
                      >
                        {step}
                      </p>
                    </div>
                  )
                })}
              </div>

              <p className="mt-4 text-xs text-slate-600">
                <strong className="text-slate-800">Priority rule:</strong>{' '}
                {selectedComplaint.priorityReason} •{' '}
                <span className="text-slate-500">
                  Last updated{' '}
                  {new Date(selectedComplaint.updatedAt).toLocaleString()}
                </span>
              </p>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  My Submitted Complaints
                </h2>
                <p className="text-xs text-slate-500">
                  Click any complaint card to inspect its live 4-step tracker
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search ID, title, location..."
                  aria-label="Search student complaints"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pr-3 pl-9 text-xs text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {(['All', ...COMPLAINT_STATUSES] as const).map((status) => {
                const active = statusFilter === status
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {status}
                  </button>
                )
              })}
            </div>

            {filteredComplaints.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                <Clock className="mx-auto h-8 w-8 text-slate-400" />
                <p className="mt-2 text-sm font-semibold text-slate-800">
                  No complaints match your current filter
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Try clearing your search or switching back to All statuses.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('')
                    setStatusFilter('All')
                  }}
                  className="mt-4 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-indigo-600 ring-1 ring-slate-200 hover:bg-indigo-50"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {filteredComplaints.map((item) => {
                  const isSelected = selectedComplaint?.id === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTrackedId(item.id)}
                      className={`w-full rounded-xl border p-4 text-left transition-all ${
                        isSelected
                          ? 'border-indigo-400 bg-indigo-50/40 ring-1 ring-indigo-300'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-indigo-700">
                            {item.id}
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            {item.category}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <PriorityBadge priority={item.priority} />
                          <StatusBadge status={item.status} />
                        </div>
                      </div>

                      <p className="mt-2 text-sm font-bold text-slate-900">
                        {item.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                        {item.description}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                        <span>
                          Submitted{' '}
                          {new Date(item.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
