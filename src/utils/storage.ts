import type {
  AnnouncementCategory,
  AnnouncementItem,
  Complaint,
  ComplaintCategory,
  ComplaintStatus,
} from '../types/campus'
import { assignComplaintPriority } from './priority'

const COMPLAINTS_STORAGE_KEY = 'campuspulse_complaints_v1'
const ANNOUNCEMENTS_STORAGE_KEY = 'campuspulse_announcements_v1'

export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'CP-1041',
    title: 'Main lecture hall projector & power socket tripping',
    description:
      'Power socket near the podium trips whenever the projector turns on during morning lectures.',
    category: 'Electricity',
    location: 'Block A • Lecture Hall 204',
    priority: 'High',
    priorityReason: 'Electrical infrastructure issues default to High priority',
    status: 'In Progress',
    submittedBy: 'Aarav Sharma (Demo Student)',
    createdAt: '2026-12-07T08:45:00.000Z',
    updatedAt: '2026-12-08T09:15:00.000Z',
  },
  {
    id: 'CP-1042',
    title: 'Wi-Fi dead zone in North Library 2nd floor',
    description:
      'Students cannot connect to eduroam or campus Wi-Fi near the quiet study pods; network is completely down.',
    category: 'Wi-Fi',
    location: 'Central Library • 2nd Floor West',
    priority: 'High',
    priorityReason: 'Network connectivity failure ("down") affects classes',
    status: 'Under Review',
    submittedBy: 'Meera Nair (Demo Student)',
    createdAt: '2026-12-07T14:20:00.000Z',
    updatedAt: '2026-12-08T08:30:00.000Z',
  },
  {
    id: 'CP-1043',
    title: 'Drinking water cooler tap leaking near Bio Lab',
    description:
      'Water is continuously leaking onto the corridor floor outside the wet laboratory entrance.',
    category: 'Water',
    location: 'Science Wing • Ground Floor',
    priority: 'High',
    priorityReason:
      'Water supply or leakage issue ("leak") impacts campus operations',
    status: 'Submitted',
    submittedBy: 'Rohan Patel (Demo Student)',
    createdAt: '2026-12-08T07:50:00.000Z',
    updatedAt: '2026-12-08T07:50:00.000Z',
  },
  {
    id: 'CP-1044',
    title: 'Broken laboratory oscilloscope probe at bench 4',
    description:
      'Signal probe connector is loose and needs replacement before Thursday electronics practicals.',
    category: 'Laboratory',
    location: 'ECE Building • Electronics Lab 2',
    priority: 'Medium',
    priorityReason: 'Laboratory facility request scheduled for technical review',
    status: 'Resolved',
    submittedBy: 'Priya Verma (Demo Student)',
    createdAt: '2026-12-05T11:10:00.000Z',
    updatedAt: '2026-12-07T16:40:00.000Z',
  },
  {
    id: 'CP-1045',
    title: 'Additional sweeping needed in Seminar Room corridor',
    description:
      'Dust and paper scraps accumulated after the weekend club orientation session.',
    category: 'Cleaning',
    location: 'Student Center • Room 108',
    priority: 'Low',
    priorityReason:
      'Routine cleaning request queued in standard housekeeping cycle',
    status: 'Submitted',
    submittedBy: 'Aarav Sharma (Demo Student)',
    createdAt: '2026-12-08T09:05:00.000Z',
    updatedAt: '2026-12-08T09:05:00.000Z',
  },
]

export const INITIAL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Mid-semester timetable updates published for Engineering & Sciences',
    message:
      'Updated room allocations for afternoon lab batches are live. Please check your department notice board before 4:00 PM today.',
    category: 'Academic',
    date: '2026-12-08',
    timestamp: 'Dec 8, 2026 • 09:15 AM',
    author: 'Office of Academic Affairs',
  },
  {
    id: 'ann-2',
    title: 'Smart Library quiet pods open for 24/7 exam prep reservations',
    message:
      'Individual study pods on Floors 2 and 3 can now be reserved in 3-hour blocks using your student ID card.',
    category: 'Operations',
    date: '2026-12-08',
    timestamp: 'Dec 8, 2026 • 08:20 AM',
    author: 'Campus Operations Team',
  },
  {
    id: 'ann-3',
    title: 'Scheduled electrical maintenance in Hostel Block C (11:00 PM)',
    message:
      'Backup generators will remain active during a 20-minute switchover tonight for transformer inspection.',
    category: 'Maintenance',
    date: '2026-12-07',
    timestamp: 'Dec 7, 2026 • 05:40 PM',
    author: 'Facilities & Utilities',
  },
  {
    id: 'ann-4',
    title: 'CampusPulse Innovation Demo Day registrations close Friday',
    message:
      'Student teams building campus sustainability or EdTech prototypes can submit abstracts at the Student Center desk.',
    category: 'Events',
    date: '2026-12-07',
    timestamp: 'Dec 7, 2026 • 01:30 PM',
    author: 'Student Council',
  },
]

export function loadComplaints(): Complaint[] {
  try {
    const raw = window.localStorage.getItem(COMPLAINTS_STORAGE_KEY)
    if (!raw) {
      window.localStorage.setItem(
        COMPLAINTS_STORAGE_KEY,
        JSON.stringify(INITIAL_COMPLAINTS),
      )
      return INITIAL_COMPLAINTS
    }
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return INITIAL_COMPLAINTS
    }
    return parsed as Complaint[]
  } catch {
    return INITIAL_COMPLAINTS
  }
}

export function saveComplaints(complaints: Complaint[]): void {
  try {
    window.localStorage.setItem(
      COMPLAINTS_STORAGE_KEY,
      JSON.stringify(complaints),
    )
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export function loadAnnouncements(): AnnouncementItem[] {
  try {
    const raw = window.localStorage.getItem(ANNOUNCEMENTS_STORAGE_KEY)
    if (!raw) {
      window.localStorage.setItem(
        ANNOUNCEMENTS_STORAGE_KEY,
        JSON.stringify(INITIAL_ANNOUNCEMENTS),
      )
      return INITIAL_ANNOUNCEMENTS
    }
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return INITIAL_ANNOUNCEMENTS
    }
    return parsed as AnnouncementItem[]
  } catch {
    return INITIAL_ANNOUNCEMENTS
  }
}

export function saveAnnouncements(announcements: AnnouncementItem[]): void {
  try {
    window.localStorage.setItem(
      ANNOUNCEMENTS_STORAGE_KEY,
      JSON.stringify(announcements),
    )
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export function resetDemoStorage(): {
  complaints: Complaint[]
  announcements: AnnouncementItem[]
} {
  saveComplaints(INITIAL_COMPLAINTS)
  saveAnnouncements(INITIAL_ANNOUNCEMENTS)
  return {
    complaints: INITIAL_COMPLAINTS,
    announcements: INITIAL_ANNOUNCEMENTS,
  }
}

export function createComplaintRecord(input: {
  title: string
  description: string
  category: ComplaintCategory
  location: string
  submittedBy?: string
  existingComplaints: Complaint[]
}): Complaint {
  const nowIso = new Date().toISOString()
  const { priority, reason } = assignComplaintPriority(
    input.category,
    input.description,
  )

  const maxNumber = input.existingComplaints.reduce((max, item) => {
    const match = /^CP-(\d+)$/.exec(item.id)
    if (!match) return max
    const parsed = Number.parseInt(match[1], 10)
    return parsed > max ? parsed : max
  }, 1040)

  const status: ComplaintStatus = 'Submitted'

  return {
    id: `CP-${maxNumber + 1}`,
    title: input.title.trim(),
    description: input.description.trim(),
    category: input.category,
    location: input.location.trim(),
    priority,
    priorityReason: reason,
    status,
    submittedBy: input.submittedBy?.trim() || 'Demo Student',
    createdAt: nowIso,
    updatedAt: nowIso,
  }
}

export function createAnnouncementRecord(input: {
  title: string
  message: string
  category: AnnouncementCategory
  date: string
  author?: string
}): AnnouncementItem {
  const formattedDate = new Date(`${input.date}T09:00:00`).toLocaleDateString(
    'en-US',
    {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    },
  )
  const timeLabel = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return {
    id: `ann-${Date.now()}`,
    title: input.title.trim(),
    message: input.message.trim(),
    category: input.category,
    date: input.date,
    timestamp: `${formattedDate} • ${timeLabel}`,
    author: input.author?.trim() || 'Campus Admin (Demo)',
  }
}
