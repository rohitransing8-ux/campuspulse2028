import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Eye,
  Flame,
  Wrench,
} from 'lucide-react'
import type { ReactNode } from 'react'
import type {
  AnnouncementCategory,
  ComplaintPriority,
  ComplaintStatus,
} from '../types/campus'

const STATUS_BADGE_MAP: Record<
  ComplaintStatus,
  { classes: string; icon: ReactNode }
> = {
  Submitted: {
    classes: 'bg-slate-100 text-slate-700 ring-1 ring-slate-300/80',
    icon: <Clock className="h-3.5 w-3.5" />,
  },
  'Under Review': {
    classes: 'bg-amber-50 text-amber-800 ring-1 ring-amber-600/20',
    icon: <Eye className="h-3.5 w-3.5" />,
  },
  'In Progress': {
    classes: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20',
    icon: <Wrench className="h-3.5 w-3.5" />,
  },
  Resolved: {
    classes: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20',
    icon: <CheckCircle2 className="h-3.5 w-3.5" />,
  },
}

const PRIORITY_BADGE_MAP: Record<
  ComplaintPriority,
  { classes: string; icon: ReactNode }
> = {
  Critical: {
    classes: 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/25',
    icon: <Flame className="h-3.5 w-3.5" />,
  },
  High: {
    classes: 'bg-orange-50 text-orange-700 ring-1 ring-orange-600/25',
    icon: <AlertTriangle className="h-3.5 w-3.5" />,
  },
  Medium: {
    classes: 'bg-sky-50 text-sky-700 ring-1 ring-sky-600/20',
    icon: null,
  },
  Low: {
    classes: 'bg-slate-100 text-slate-600 ring-1 ring-slate-300/70',
    icon: null,
  },
}

const ANNOUNCEMENT_CATEGORY_STYLES: Record<AnnouncementCategory, string> = {
  Academic: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20',
  Events: 'bg-violet-50 text-violet-700 ring-1 ring-violet-600/20',
  Operations: 'bg-cyan-50 text-cyan-800 ring-1 ring-cyan-600/20',
  Maintenance: 'bg-amber-50 text-amber-800 ring-1 ring-amber-600/20',
  Emergency: 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/25',
}

export function StatusBadge({ status }: { status: ComplaintStatus }) {
  const config = STATUS_BADGE_MAP[status]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${config.classes}`}
    >
      {config.icon}
      <span>{status}</span>
    </span>
  )
}

export function PriorityBadge({ priority }: { priority: ComplaintPriority }) {
  const config = PRIORITY_BADGE_MAP[priority]
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${config.classes}`}
    >
      {config.icon}
      <span>{priority} Priority</span>
    </span>
  )
}

export function AnnouncementCategoryBadge({
  category,
}: {
  category: AnnouncementCategory
}) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${ANNOUNCEMENT_CATEGORY_STYLES[category]}`}
    >
      {category}
    </span>
  )
}
