import {
  BarChart3,
  Bell,
  Building2,
  Calendar,
  ShieldCheck,
  Users,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { CAMPUS_MODULES } from '../data/campusData'
import type { CampusModule } from '../types/campus'

const MODULE_ICONS: Record<CampusModule['iconName'], ReactNode> = {
  users: <Users className="h-5 w-5" />,
  calendar: <Calendar className="h-5 w-5" />,
  bell: <Bell className="h-5 w-5" />,
  barChart: <BarChart3 className="h-5 w-5" />,
  building: <Building2 className="h-5 w-5" />,
  shield: <ShieldCheck className="h-5 w-5" />,
}

export function ModulesSection() {
  return (
    <section
      id="modules"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-wider text-indigo-600 uppercase">
            Core Platform Modules
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Designed for every department on campus
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Replace scattered spreadsheets and group chats with structured,
            auditable tools across academics, student life, and facilities.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CAMPUS_MODULES.map((module) => (
            <div
              key={module.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white hover:shadow-lg hover:shadow-indigo-950/5"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                  {MODULE_ICONS[module.iconName]}
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {module.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {module.description}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-200/70 pt-4">
                <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                  {module.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
