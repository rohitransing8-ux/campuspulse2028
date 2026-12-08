import {
  Activity,
  Bell,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  User,
  X,
} from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import type { AppView } from '../types/campus'

interface NavbarProps {
  activeView: AppView
  onSelectView: (view: AppView) => void
  pendingCount: number
  announcementCount: number
}

const VIEW_TABS: {
  id: AppView
  label: string
  icon: ReactNode
}[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: <LayoutDashboard className="h-4 w-4" />,
  },
  {
    id: 'student',
    label: 'Student Portal',
    icon: <User className="h-4 w-4" />,
  },
  {
    id: 'admin',
    label: 'Admin Console',
    icon: <ShieldCheck className="h-4 w-4" />,
  },
  {
    id: 'announcements',
    label: 'Announcements',
    icon: <Bell className="h-4 w-4" />,
  },
]

export function Navbar({
  activeView,
  onSelectView,
  pendingCount,
  announcementCount,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleSelect = (view: AppView) => {
    onSelectView(view)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="flex items-center gap-2.5 text-left text-slate-900 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/30">
            <Activity className="h-5 w-5" />
          </span>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight leading-none">
              CampusPulse
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              Smart Campus OS
            </span>
          </div>
        </button>

        <nav className="hidden items-center gap-1.5 md:flex" aria-label="Primary">
          {VIEW_TABS.map((tab) => {
            const isActive = activeView === tab.id
            const badgeCount =
              tab.id === 'admin'
                ? pendingCount
                : tab.id === 'announcements'
                  ? announcementCount
                  : null

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelect(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {badgeCount !== null && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {badgeCount}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => handleSelect('student')}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Report Issue
          </button>
          <button
            type="button"
            onClick={() => handleSelect('admin')}
            className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700"
          >
            Admin Triage
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile">
            {VIEW_TABS.map((tab) => {
              const isActive = activeView === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelect(tab.id)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {tab.icon}
                    {tab.label}
                  </span>
                  {tab.id === 'admin' && (
                    <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs text-slate-700">
                      {pendingCount} pending
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
