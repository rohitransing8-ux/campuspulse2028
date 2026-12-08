export type CampusRole = 'admin' | 'faculty' | 'student'

export type AppView = 'overview' | 'student' | 'admin' | 'announcements'

export type ComplaintCategory =
  | 'Electricity'
  | 'Water'
  | 'Wi-Fi'
  | 'Classroom'
  | 'Laboratory'
  | 'Washroom'
  | 'Cleaning'
  | 'Other'

export type ComplaintStatus =
  | 'Submitted'
  | 'Under Review'
  | 'In Progress'
  | 'Resolved'

export type ComplaintPriority = 'Critical' | 'High' | 'Medium' | 'Low'

export interface Complaint {
  id: string
  title: string
  description: string
  category: ComplaintCategory
  location: string
  priority: ComplaintPriority
  priorityReason: string
  status: ComplaintStatus
  submittedBy: string
  createdAt: string
  updatedAt: string
}

export type AnnouncementCategory =
  | 'Academic'
  | 'Events'
  | 'Operations'
  | 'Maintenance'
  | 'Emergency'

export interface DashboardMetric {
  id: string
  label: string
  value: string
  change: string
  trend: 'up' | 'neutral'
}

export interface ScheduleItem {
  id: string
  time: string
  title: string
  location: string
  department: string
  status: 'Live Now' | 'Upcoming' | 'Completed'
}

export interface AnnouncementItem {
  id: string
  title: string
  message: string
  category: AnnouncementCategory
  date: string
  timestamp: string
  author: string
}

export interface CampusModule {
  id: string
  title: string
  description: string
  highlight: string
  iconName:
    | 'calendar'
    | 'users'
    | 'bell'
    | 'barChart'
    | 'shield'
    | 'building'
}

export interface DepartmentPulse {
  name: string
  attendanceRate: number
  activeSessions: number
}
