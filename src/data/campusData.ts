import type {
  CampusModule,
  CampusRole,
  DashboardMetric,
  DepartmentPulse,
  ScheduleItem,
} from '../types/campus'

export const ROLE_METRICS: Record<CampusRole, DashboardMetric[]> = {
  admin: [
    {
      id: 'students',
      label: 'Active Students',
      value: '4,820',
      change: '+3.8% this term',
      trend: 'up',
    },
    {
      id: 'attendance',
      label: 'Campus Attendance',
      value: '93.4%',
      change: '+1.9% vs last week',
      trend: 'up',
    },
    {
      id: 'rooms',
      label: 'Rooms Utilized',
      value: '64 / 72',
      change: '88% capacity active',
      trend: 'neutral',
    },
    {
      id: 'requests',
      label: 'Pending Approvals',
      value: '14',
      change: '5 event permits today',
      trend: 'neutral',
    },
  ],
  faculty: [
    {
      id: 'classes',
      label: 'Classes Today',
      value: '4',
      change: 'Next at 11:00 AM',
      trend: 'neutral',
    },
    {
      id: 'present',
      label: 'Section Attendance',
      value: '95.2%',
      change: '+2.4% this month',
      trend: 'up',
    },
    {
      id: 'submissions',
      label: 'Lab Submissions',
      value: '118 / 124',
      change: '95% graded',
      trend: 'up',
    },
    {
      id: 'advising',
      label: 'Office Hour Slots',
      value: '6 Booked',
      change: '2 slots open',
      trend: 'neutral',
    },
  ],
  student: [
    {
      id: 'attendance',
      label: 'My Attendance',
      value: '96.0%',
      change: 'All courses on track',
      trend: 'up',
    },
    {
      id: 'credits',
      label: 'Current Credits',
      value: '20',
      change: '5 active courses',
      trend: 'neutral',
    },
    {
      id: 'tasks',
      label: 'Due This Week',
      value: '3',
      change: '1 lab, 2 quizzes',
      trend: 'neutral',
    },
    {
      id: 'events',
      label: 'Registered Events',
      value: '2',
      change: 'Hackathon on Friday',
      trend: 'up',
    },
  ],
}

export const TODAY_SCHEDULE: ScheduleItem[] = [
  {
    id: 'sch-1',
    time: '09:30 AM',
    title: 'CS-301 Data Structures & Algorithms',
    location: 'Block A • Room 204',
    department: 'Computer Science',
    status: 'Completed',
  },
  {
    id: 'sch-2',
    time: '11:00 AM',
    title: 'Deanery Operations Sync & Room Audit',
    location: 'Admin Wing • Conf. 2',
    department: 'Administration',
    status: 'Live Now',
  },
  {
    id: 'sch-3',
    time: '02:00 PM',
    title: 'Annual Tech Symposium Briefing',
    location: 'Main Auditorium',
    department: 'Student Council',
    status: 'Upcoming',
  },
]

export const CAMPUS_MODULES: CampusModule[] = [
  {
    id: 'attendance',
    title: 'Real-Time Attendance & Rosters',
    description:
      'Capture lecture and lab attendance in seconds with instant department-level compliance alerts.',
    highlight: '99.2% sync accuracy',
    iconName: 'users',
  },
  {
    id: 'scheduling',
    title: 'Smart Timetables & Room Booking',
    description:
      'Eliminate double-booked lecture halls with automated conflict checks across labs, studios, and auditoriums.',
    highlight: 'Zero room conflicts',
    iconName: 'calendar',
  },
  {
    id: 'announcements',
    title: 'Targeted Campus Broadcasts',
    description:
      'Deliver verified academic circulars, exam schedules, and emergency notices to exact cohorts or clubs.',
    highlight: 'Instant cohort reach',
    iconName: 'bell',
  },
  {
    id: 'analytics',
    title: 'Department Pulse Analytics',
    description:
      'Track attendance trends, facility utilization, and student engagement from a single executive dashboard.',
    highlight: 'Live KPI insights',
    iconName: 'barChart',
  },
  {
    id: 'facilities',
    title: 'Hostel, Lab & Facility Ops',
    description:
      'Manage maintenance tickets, lab equipment checkouts, and campus service SLAs with clear ownership.',
    highlight: '3x faster resolution',
    iconName: 'building',
  },
  {
    id: 'governance',
    title: 'Role-Based Access & Audits',
    description:
      'Dedicated workspaces for deans, faculty, coordinators, and students with secure permission boundaries.',
    highlight: 'SOC-ready controls',
    iconName: 'shield',
  },
]

export const DEPARTMENT_PULSES: DepartmentPulse[] = [
  { name: 'Computer Science & AI', attendanceRate: 95, activeSessions: 18 },
  { name: 'Electrical Engineering', attendanceRate: 92, activeSessions: 14 },
  { name: 'Business & Management', attendanceRate: 90, activeSessions: 12 },
  { name: 'Applied Sciences', attendanceRate: 94, activeSessions: 11 },
]
