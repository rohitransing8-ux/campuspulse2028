import { Info, Loader2, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { AdminDashboard } from './components/AdminDashboard'
import { AnnouncementsBoard } from './components/AnnouncementsBoard'
import { FooterCTA } from './components/FooterCTA'
import { HeroDashboardPreview } from './components/HeroDashboardPreview'
import { ModulesSection } from './components/ModulesSection'
import { Navbar } from './components/Navbar'
import { OperationsOverview } from './components/OperationsOverview'
import { StudentDashboard } from './components/StudentDashboard'
import type {
  AnnouncementCategory,
  AnnouncementItem,
  AppView,
  Complaint,
  ComplaintCategory,
  ComplaintStatus,
} from './types/campus'
import {
  createAnnouncementRecord,
  createComplaintRecord,
  loadAnnouncements,
  loadComplaints,
  resetDemoStorage,
  saveAnnouncements,
  saveComplaints,
} from './utils/storage'

export function App() {
  const [activeView, setActiveView] = useState<AppView>('overview')
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([])
  const [isHydrating, setIsHydrating] = useState(true)
  const [demoNotice, setDemoNotice] = useState<string | null>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setComplaints(loadComplaints())
      setAnnouncements(loadAnnouncements())
      setIsHydrating(false)
    }, 150)

    return () => window.clearTimeout(timer)
  }, [])

  const handleSubmitComplaint = (input: {
    title: string
    description: string
    category: ComplaintCategory
    location: string
  }): Complaint => {
    const created = createComplaintRecord({
      ...input,
      existingComplaints: complaints,
    })
    const next = [created, ...complaints]
    setComplaints(next)
    saveComplaints(next)
    return created
  }

  const handleUpdateComplaintStatus = (
    id: string,
    status: ComplaintStatus,
  ) => {
    const updatedAt = new Date().toISOString()
    const next = complaints.map((item) =>
      item.id === id ? { ...item, status, updatedAt } : item,
    )
    setComplaints(next)
    saveComplaints(next)
  }

  const handleAddAnnouncement = (input: {
    title: string
    message: string
    category: AnnouncementCategory
    date: string
  }): AnnouncementItem => {
    const created = createAnnouncementRecord(input)
    const next = [created, ...announcements]
    setAnnouncements(next)
    saveAnnouncements(next)
    return created
  }

  const handleResetDemo = () => {
    const fresh = resetDemoStorage()
    setComplaints(fresh.complaints)
    setAnnouncements(fresh.announcements)
    setDemoNotice('Sample demo data restored in browser localStorage.')
    window.setTimeout(() => setDemoNotice(null), 4000)
  }

  const pendingCount = complaints.filter(
    (c) => c.status === 'Submitted' || c.status === 'Under Review',
  ).length

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        activeView={activeView}
        onSelectView={setActiveView}
        pendingCount={pendingCount}
        announcementCount={announcements.length}
      />

      <div className="border-b border-indigo-100 bg-indigo-50/70">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-2 text-xs text-indigo-950 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Info className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
            <span>
              <strong>Demo Mode:</strong> Simulated Student &amp; Admin roles
              with no real authentication or backend — all data persists in
              your browser&apos;s <code className="font-mono">localStorage</code>.
            </span>
          </div>
          <div className="flex items-center gap-3">
            {demoNotice && (
              <span className="font-semibold text-emerald-700">
                {demoNotice}
              </span>
            )}
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200 transition-colors hover:bg-slate-100"
            >
              <RotateCcw className="h-3 w-3" />
              Reset Demo Data
            </button>
          </div>
        </div>
      </div>

      <main>
        {isHydrating ? (
          <div className="flex min-h-[55vh] flex-col items-center justify-center gap-3 px-4 text-center">
            <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
            <p className="text-sm font-medium text-slate-600">
              Loading CampusPulse workspace from localStorage...
            </p>
          </div>
        ) : (
          <>
            {activeView === 'overview' && (
              <>
                <HeroDashboardPreview
                  complaints={complaints}
                  announcements={announcements}
                  onNavigate={setActiveView}
                />
                <ModulesSection />
                <OperationsOverview />
              </>
            )}

            {activeView === 'student' && (
              <StudentDashboard
                complaints={complaints}
                onSubmitComplaint={handleSubmitComplaint}
              />
            )}

            {activeView === 'admin' && (
              <AdminDashboard
                complaints={complaints}
                onUpdateStatus={handleUpdateComplaintStatus}
                onAddAnnouncement={handleAddAnnouncement}
              />
            )}

            {activeView === 'announcements' && (
              <AnnouncementsBoard
                announcements={announcements}
                onAddAnnouncement={handleAddAnnouncement}
              />
            )}
          </>
        )}
      </main>

      <FooterCTA />
    </div>
  )
}

export default App
