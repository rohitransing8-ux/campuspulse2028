import {
  CheckCircle2,
  ClipboardList,
  Clock,
  Filter,
  MapPin,
  Search,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import type {
  AnnouncementCategory,
  AnnouncementItem,
  Complaint,
  ComplaintCategory,
  ComplaintPriority,
  ComplaintStatus,
} from '../types/campus'
import { COMPLAINT_CATEGORIES, COMPLAINT_STATUSES } from '../utils/priority'
import { AnnouncementForm } from './AnnouncementForm'
import { PriorityBadge, StatusBadge } from './StatusBadges'

interface AdminDashboardProps {
  complaints: Complaint[]
  onUpdateStatus: (id: string, status: ComplaintStatus) => void
  onAddAnnouncement: (input: {
    title: string
    message: string
    category: AnnouncementCategory
    date: string
  }) => AnnouncementItem
}

const PRIORITIES: ComplaintPriority[] = ['Critical', 'High', 'Medium', 'Low']

export function AdminDashboard({
  complaints,
  onUpdateStatus,
  onAddAnnouncement,
}: AdminDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | ComplaintStatus>(
    'All',
  )
  const [categoryFilter, setCategoryFilter] = useState<
    'All' | ComplaintCategory
  >('All')
  const [priorityFilter, setPriorityFilter] = useState<
    'All' | ComplaintPriority
  >('All')
  const [statusToast, setStatusToast] = useState<string | null>(null)

  const metrics = useMemo(() => {
    const total = complaints.length
    const pending = complaints.filter(
      (c) => c.status === 'Submitted' || c.status === 'Under Review',
    ).length
    const inProgress = complaints.filter(
      (c) => c.status === 'In Progress',
    ).length
    const resolved = complaints.filter((c) => c.status === 'Resolved').length
    return { total, pending, inProgress, resolved }
  }, [complaints])

  const filteredComplaints = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return complaints.filter((item) => {
      const matchesStatus =
        statusFilter === 'All' || item.status === statusFilter
      const matchesCategory =
        categoryFilter === 'All' || item.category === categoryFilter
      const matchesPriority =
        priorityFilter === 'All' || item.priority === priorityFilter
      const matchesQuery =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.submittedBy.toLowerCase().includes(q)

      return (
        matchesStatus && matchesCategory && matchesPriority && matchesQuery
      )
    })
  }, [complaints, searchQuery, statusFilter, categoryFilter, priorityFilter])

  const handleStatusChange = (id: string, nextStatus: ComplaintStatus) => {
    onUpdateStatus(id, nextStatus)
    setStatusToast(`Updated ${id} status to "${nextStatus}".`)
  }

  const clearFilters = () => {
    setSearchQuery('')
    setStatusFilter('All')
    setCategoryFilter('All')
    setPriorityFilter('All')
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
            <ShieldCheck className="h-3.5 w-3.5 text-indigo-300" />
            Admin Console • Demo Operations Mode
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Campus Operations &amp; Complaint Triage
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Review student complaints, prioritize dispatches, update resolution
            statuses, and publish campus announcements.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Total Complaints
            </span>
            <ClipboardList className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {metrics.total}
          </p>
          <p className="mt-1 text-xs text-slate-500">All campus reports</p>
        </div>

        <div className="rounded-2xl border border-amber-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-800">
              Pending Complaints
            </span>
            <Clock className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {metrics.pending}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Submitted or Under Review
          </p>
        </div>

        <div className="rounded-2xl border border-indigo-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-indigo-700">
              In-Progress Complaints
            </span>
            <Wrench className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {metrics.inProgress}
          </p>
          <p className="mt-1 text-xs text-slate-500">Assigned to teams</p>
        </div>

        <div className="rounded-2xl border border-emerald-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-700">
              Resolved Complaints
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {metrics.resolved}
          </p>
          <p className="mt-1 text-xs text-slate-500">Closed &amp; verified</p>
        </div>
      </div>

      {statusToast && (
        <div
          role="status"
          className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>{statusToast}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusToast(null)}
            className="text-xs font-semibold text-emerald-700 hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-col gap-4 border-b border-slate-100 pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    All Submitted Complaints
                  </h2>
                  <p className="text-xs text-slate-500">
                    Showing {filteredComplaints.length} of {complaints.length}{' '}
                    complaints
                  </p>
                </div>
                {(searchQuery ||
                  statusFilter !== 'All' ||
                  categoryFilter !== 'All' ||
                  priorityFilter !== 'All') && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                  >
                    Reset Filters
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="relative sm:col-span-2 lg:col-span-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search complaints..."
                    aria-label="Search all complaints"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pr-3 pl-9 text-xs text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="admin-status-filter" className="sr-only">
                    Filter by status
                  </label>
                  <select
                    id="admin-status-filter"
                    value={statusFilter}
                    onChange={(e) =>
                      setStatusFilter(
                        e.target.value as 'All' | ComplaintStatus,
                      )
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="All">All Statuses</option>
                    {COMPLAINT_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="admin-category-filter" className="sr-only">
                    Filter by category
                  </label>
                  <select
                    id="admin-category-filter"
                    value={categoryFilter}
                    onChange={(e) =>
                      setCategoryFilter(
                        e.target.value as 'All' | ComplaintCategory,
                      )
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="All">All Categories</option>
                    {COMPLAINT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="admin-priority-filter" className="sr-only">
                    Filter by priority
                  </label>
                  <select
                    id="admin-priority-filter"
                    value={priorityFilter}
                    onChange={(e) =>
                      setPriorityFilter(
                        e.target.value as 'All' | ComplaintPriority,
                      )
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="All">All Priorities</option>
                    {PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {filteredComplaints.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
                <Filter className="mx-auto h-8 w-8 text-slate-400" />
                <p className="mt-2 text-sm font-semibold text-slate-800">
                  No complaints match those filters
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Adjust your search query or clear the filters above.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-indigo-600 ring-1 ring-slate-200 hover:bg-indigo-50"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {filteredComplaints.map((complaint) => (
                  <article
                    key={complaint.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 transition-colors hover:bg-white"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-xs font-semibold text-white">
                            {complaint.id}
                          </span>
                          <PriorityBadge priority={complaint.priority} />
                          <StatusBadge status={complaint.status} />
                          <span className="rounded-md bg-white px-2 py-0.5 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
                            {complaint.category}
                          </span>
                        </div>

                        <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                          {complaint.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-slate-600">
                          {complaint.description}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          <strong className="text-slate-700">
                            Priority rationale:
                          </strong>{' '}
                          {complaint.priorityReason}
                        </p>
                      </div>

                      <div className="shrink-0 sm:w-44">
                        <label
                          htmlFor={`status-${complaint.id}`}
                          className="block text-[11px] font-semibold text-slate-600"
                        >
                          Update Status
                        </label>
                        <select
                          id={`status-${complaint.id}`}
                          value={complaint.status}
                          onChange={(e) =>
                            handleStatusChange(
                              complaint.id,
                              e.target.value as ComplaintStatus,
                            )
                          }
                          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none"
                        >
                          {COMPLAINT_STATUSES.map((statusOption) => (
                            <option key={statusOption} value={statusOption}>
                              {statusOption}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3 text-[11px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {complaint.location}
                      </span>
                      <span>
                        {complaint.submittedBy} • Updated{' '}
                        {new Date(complaint.updatedAt).toLocaleString()}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4">
          <AnnouncementForm onAddAnnouncement={onAddAnnouncement} />
        </div>
      </div>
    </section>
  )
}
