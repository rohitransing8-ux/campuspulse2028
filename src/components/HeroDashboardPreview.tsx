import {
  ArrowRight,
  Bell,
  CalendarClock,
  CheckCircle2,
  Clock,
  LayoutDashboard,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { useState } from 'react'
import { ROLE_METRICS, TODAY_SCHEDULE } from '../data/campusData'
import type {
  AnnouncementItem,
  AppView,
  CampusRole,
  Complaint,
} from '../types/campus'
import { AnnouncementCategoryBadge } from './StatusBadges'

interface HeroDashboardPreviewProps {
  complaints: Complaint[]
  announcements: AnnouncementItem[]
  onNavigate: (view: AppView) => void
}

const ROLE_LABELS: { id: CampusRole; label: string }[] = [
  { id: 'admin', label: 'Admin View' },
  { id: 'faculty', label: 'Faculty View' },
  { id: 'student', label: 'Student View' },
]

const STATUS_STYLES: Record<string, string> = {
  'Live Now': 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20',
  Upcoming: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20',
  Completed: 'bg-slate-100 text-slate-600 ring-1 ring-slate-500/20',
}

export function HeroDashboardPreview({
  complaints,
  announcements,
  onNavigate,
}: HeroDashboardPreviewProps) {
  const [activeRole, setActiveRole] = useState<CampusRole>('admin')

  const pendingCount = complaints.filter(
    (c) => c.status === 'Submitted' || c.status === 'Under Review',
  ).length
  const resolvedCount = complaints.filter(
    (c) => c.status === 'Resolved',
  ).length

  const metrics = ROLE_METRICS[activeRole].map((metric) => {
    if (activeRole === 'admin' && metric.id === 'requests') {
      return {
        ...metric,
        label: 'Pending Complaints',
        value: String(pendingCount),
        change: `${resolvedCount} resolved in demo`,
      }
    }
    if (activeRole === 'student' && metric.id === 'tasks') {
      return {
        ...metric,
        label: 'Tracked Complaints',
        value: String(complaints.length),
        change: `${pendingCount} awaiting action`,
      }
    }
    return metric
  })

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-white to-slate-50 pt-12 pb-20 sm:pt-16 lg:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Smart Campus Management System • Interactive Demo</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Every campus heartbeat,{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent">
              one live command center.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Submit and track student complaints with automatic priority routing,
            manage campus operations in the Admin Console, and publish verified
            campus announcements — persisted locally in your browser.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate('student')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition-all hover:bg-indigo-700 sm:w-auto"
            >
              Open Student Portal
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:w-auto"
            >
              <ShieldCheck className="h-4 w-4 text-indigo-600" />
              Open Admin Console
            </button>
          </div>
        </div>

        <div
          id="dashboard-preview"
          className="mt-14 scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xl shadow-slate-900/5 sm:p-6"
        >
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                <LayoutDashboard className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  CampusPulse Control Center
                </h2>
                <p className="text-xs text-slate-500">
                  Fall Semester • Northview Institute of Technology
                </p>
              </div>
            </div>

            <div
              className="inline-flex rounded-xl bg-slate-100 p-1"
              role="tablist"
              aria-label="Dashboard role switcher"
            >
              {ROLE_LABELS.map((role) => {
                const isActive = activeRole === role.id
                return (
                  <button
                    key={role.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveRole(role.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                      isActive
                        ? 'bg-white text-indigo-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {role.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric) => (
              <div
                key={metric.id}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:bg-white"
              >
                <p className="text-xs font-medium text-slate-500">
                  {metric.label}
                </p>
                <p className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900">
                  {metric.value}
                </p>
                <div className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                  {metric.trend === 'up' ? (
                    <TrendingUp className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600" />
                  )}
                  <span
                    className={
                      metric.trend === 'up'
                        ? 'text-emerald-700'
                        : 'text-slate-600'
                    }
                  >
                    {metric.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200/80 bg-white p-4 lg:col-span-7">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CalendarClock className="h-4 w-4 text-indigo-600" />
                  <h3 className="text-sm font-bold text-slate-900">
                    Today&apos;s Live Campus Schedule
                  </h3>
                </div>
                <span className="text-xs font-medium text-slate-500">
                  3 key sessions
                </span>
              </div>

              <div className="space-y-3">
                {TODAY_SCHEDULE.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/60 p-3 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700">
                          <Clock className="h-3.5 w-3.5" />
                          {item.time}
                        </span>
                        <span className="text-xs text-slate-400">•</span>
                        <span className="text-xs font-medium text-slate-500">
                          {item.department}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <p className="inline-flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </p>
                    </div>
                    <span
                      className={`inline-flex w-fit shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold ${
                        STATUS_STYLES[item.status]
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white p-4 lg:col-span-5">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-indigo-600" />
                  <h3 className="text-sm font-bold text-slate-900">
                    Verified Campus Feed
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('announcements')}
                  className="text-xs font-semibold text-indigo-600 hover:underline"
                >
                  View all ({announcements.length})
                </button>
              </div>

              <div className="space-y-3">
                {announcements.slice(0, 3).map((notice) => (
                  <article
                    key={notice.id}
                    className="rounded-xl border border-slate-100 bg-slate-50/60 p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <AnnouncementCategoryBadge category={notice.category} />
                      <span className="text-[11px] text-slate-500">
                        {notice.date}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-medium leading-snug text-slate-800">
                      {notice.title}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
