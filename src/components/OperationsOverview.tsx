import { CheckCircle2, Layers } from 'lucide-react'
import { DEPARTMENT_PULSES } from '../data/campusData'

const WORKFLOW_HIGHLIGHTS = [
  'Instant attendance sync from classroom check-ins to deanery reports',
  'Conflict-free lab, seminar, and auditorium reservations in two clicks',
  'Dedicated student portal for schedules, notices, and event passes',
]

export function OperationsOverview() {
  return (
    <section
      id="operations"
      className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50 py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-slate-200">
              <Layers className="h-3.5 w-3.5" />
              <span>Real-Time Campus Visibility</span>
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Spot bottlenecks before they disrupt classes
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Whether you oversee a single department or an entire university
              campus, CampusPulse gives leadership real-time clarity into daily
              attendance, active sessions, and facility demand.
            </p>

            <ul className="mt-6 space-y-3">
              {WORKFLOW_HIGHLIGHTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Department Pulse Monitor
                  </h3>
                  <p className="text-xs text-slate-500">
                    Live attendance &amp; active classroom sessions
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  All Systems Healthy
                </span>
              </div>

              <div className="mt-5 space-y-5">
                {DEPARTMENT_PULSES.map((dept) => (
                  <div key={dept.name}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-800">
                        {dept.name}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {dept.activeSessions} sessions •{' '}
                        <strong className="text-slate-900">
                          {dept.attendanceRate}%
                        </strong>
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500"
                        style={{ width: `${dept.attendanceRate}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
