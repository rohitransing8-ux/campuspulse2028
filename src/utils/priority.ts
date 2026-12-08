import type { ComplaintCategory, ComplaintPriority } from '../types/campus'

export const COMPLAINT_CATEGORIES: ComplaintCategory[] = [
  'Electricity',
  'Water',
  'Wi-Fi',
  'Classroom',
  'Laboratory',
  'Washroom',
  'Cleaning',
  'Other',
]

export const COMPLAINT_STATUSES = [
  'Submitted',
  'Under Review',
  'In Progress',
  'Resolved',
] as const

const CRITICAL_KEYWORDS = [
  'fire',
  'smoke',
  'spark',
  'short circuit',
  'electric shock',
  'flood',
  'burst pipe',
  'gas leak',
  'chemical',
  'hazard',
  'emergency',
  'unsafe',
  'blackout',
  'exposed wire',
]

const HIGH_KEYWORDS = [
  'no power',
  'power outage',
  'no water',
  'leak',
  'overflow',
  'clogged',
  'broken',
  'not working',
  'down',
  'offline',
  'urgent',
  'exam',
  'projector',
  'ac failure',
  'locked',
  'stuck',
]

const MEDIUM_KEYWORDS = [
  'slow',
  'intermittent',
  'flicker',
  'noise',
  'dirty',
  'dust',
  'chair',
  'desk',
  'fan',
  'light',
  'smell',
]

export interface PriorityEvaluation {
  priority: ComplaintPriority
  reason: string
}

/**
 * Automatically assigns complaint priority from category baseline and
 * urgency/safety cues inside the description.
 */
export function assignComplaintPriority(
  category: ComplaintCategory,
  description: string,
): PriorityEvaluation {
  const text = description.toLowerCase()

  const criticalMatch = CRITICAL_KEYWORDS.find((kw) => text.includes(kw))
  if (criticalMatch) {
    return {
      priority: 'Critical',
      reason: `Safety or severe outage keyword detected ("${criticalMatch}")`,
    }
  }

  const highMatch = HIGH_KEYWORDS.find((kw) => text.includes(kw))
  const mediumMatch = MEDIUM_KEYWORDS.find((kw) => text.includes(kw))

  switch (category) {
    case 'Electricity':
      return {
        priority: 'High',
        reason: highMatch
          ? `Electricity outage/fault ("${highMatch}") requires rapid dispatch`
          : 'Electrical infrastructure issues default to High priority',
      }

    case 'Water':
      return {
        priority: 'High',
        reason: highMatch
          ? `Water supply or leakage issue ("${highMatch}") impacts campus operations`
          : 'Essential water utility issues default to High priority',
      }

    case 'Laboratory':
      if (highMatch) {
        return {
          priority: 'High',
          reason: `Active lab equipment fault ("${highMatch}") disrupts coursework`,
        }
      }
      return {
        priority: 'Medium',
        reason: 'Laboratory facility request scheduled for technical review',
      }

    case 'Wi-Fi':
      if (highMatch) {
        return {
          priority: 'High',
          reason: `Network connectivity failure ("${highMatch}") affects classes`,
        }
      }
      return {
        priority: 'Medium',
        reason: mediumMatch
          ? `Wi-Fi performance issue ("${mediumMatch}") queued for IT team`
          : 'Campus network issue assigned Medium priority',
      }

    case 'Washroom':
      if (highMatch) {
        return {
          priority: 'High',
          reason: `Sanitation disruption ("${highMatch}") requires prompt maintenance`,
        }
      }
      return {
        priority: 'Medium',
        reason: 'Washroom maintenance request assigned Medium priority',
      }

    case 'Classroom':
      if (highMatch) {
        return {
          priority: 'High',
          reason: `Teaching disruption ("${highMatch}") escalated for same-day fix`,
        }
      }
      return {
        priority: 'Medium',
        reason: 'Classroom upkeep request queued for facilities team',
      }

    case 'Cleaning':
      if (highMatch) {
        return {
          priority: 'High',
          reason: `Urgent sanitation concern ("${highMatch}") escalated`,
        }
      }
      if (mediumMatch) {
        return {
          priority: 'Medium',
          reason: `Cleaning request ("${mediumMatch}") scheduled for housekeeping`,
        }
      }
      return {
        priority: 'Low',
        reason: 'Routine cleaning request queued in standard housekeeping cycle',
      }

    case 'Other':
    default:
      if (highMatch) {
        return {
          priority: 'High',
          reason: `Urgency indicator ("${highMatch}") raised priority to High`,
        }
      }
      if (mediumMatch) {
        return {
          priority: 'Medium',
          reason: `Issue detail ("${mediumMatch}") assigned Medium priority`,
        }
      }
      return {
        priority: 'Low',
        reason: 'General campus request assigned Low priority for standard triage',
      }
  }
}
