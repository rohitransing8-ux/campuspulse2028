import { Bell, Calendar, Search, UserCheck } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { AnnouncementCategory, AnnouncementItem } from '../types/campus'
import { AnnouncementForm } from './AnnouncementForm'
import { AnnouncementCategoryBadge } from './StatusBadges'

interface AnnouncementsBoardProps {
  announcements: AnnouncementItem[]
  onAddAnnouncement: (input: {
    title: string
    message: string
    category: AnnouncementCategory
    date: string
  }) => AnnouncementItem
}

const CATEGORIES: ('All' | AnnouncementCategory)[] = [
  'All',
  'Academic',
  'Events',
  'Operations',
  'Maintenance',
  'Emergency',
]

export function AnnouncementsBoard({
  announcements,
  onAddAnnouncement,
}: AnnouncementsBoardProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | AnnouncementCategory
  >('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [showAdminComposer, setShowAdminComposer] = useState(false)

  const filteredAnnouncements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return announcements.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q)
      return matchesCat && matchesSearch
    })
  }, [announcements, selectedCategory, searchQuery])

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-600/20">
            <Bell className="h-3.5 w-3.5" />
            Verified Campus Circulars
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Campus Announcements
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Stay up to date with academic notices, facility maintenance, and
            campus events.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAdminComposer((prev) => !prev)}
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
        >
          <UserCheck className="h-4 w-4 text-indigo-300" />
          <span>
            {showAdminComposer
              ? 'Hide Demo Admin Composer'
              : 'Demo Admin: Add Announcement'}
          </span>
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div
          className={showAdminComposer ? 'lg:col-span-7' : 'lg:col-span-12'}
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>

              <div className="relative w-full sm:w-60">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search notices..."
                  aria-label="Search campus announcements"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pr-3 pl-9 text-xs text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {filteredAnnouncements.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
                <Bell className="mx-auto h-8 w-8 text-slate-400" />
                <p className="mt-2 text-sm font-semibold text-slate-800">
                  No announcements in this view
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Switch back to All categories or clear your search term.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All')
                    setSearchQuery('')
                  }}
                  className="mt-4 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-indigo-600 ring-1 ring-slate-200 hover:bg-indigo-50"
                >
                  Show All Announcements
                </button>
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {filteredAnnouncements.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-5 transition-colors hover:bg-white"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <AnnouncementCategoryBadge category={item.category} />
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                          <Calendar className="h-3.5 w-3.5" />
                          {item.date}
                        </span>
                      </div>

                      <h2 className="mt-3 text-base font-bold text-slate-900">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.message}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 text-xs text-slate-500">
                      <span className="font-medium text-slate-700">
                        {item.author}
                      </span>
                      <span>{item.timestamp}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>

        {showAdminComposer && (
          <div className="lg:col-span-5">
            <AnnouncementForm onAddAnnouncement={onAddAnnouncement} />
          </div>
        )}
      </div>
    </section>
  )
}
