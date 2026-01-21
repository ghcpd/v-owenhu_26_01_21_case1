import { UserAvatar } from '@/components/shared/UserAvatar'
import { formatRelativeTime } from '@/lib/utils'
import type { IssueActivity } from '@/types'
import {
  GitPullRequest,
  AlertCircle,
  MessageCircle,
  CheckCircle,
  Flag,
  UserPlus,
  AtSign,
} from 'lucide-react'

interface IssueHistoryProps {
  history: IssueActivity[]
  sortBy: 'activity' | 'time'
}

const activityIcons = {
  'issue-created': GitPullRequest,
  'issue-updated': AlertCircle,
  'comment-added': MessageCircle,
  'status-changed': CheckCircle,
  'priority-changed': Flag,
  'assigned': UserPlus,
  'mentioned': AtSign,
}

export function IssueHistory({ history, sortBy }: IssueHistoryProps) {
  const sortedHistory = [...history].sort((a, b) => {
    if (sortBy === 'time') {
      return b.createdAt.getTime() - a.createdAt.getTime()
    }
    // Activity sort - group by type
    const typeOrder = [
      'status-changed',
      'priority-changed',
      'assigned',
      'comment-added',
      'issue-updated',
      'issue-created',
    ]
    return typeOrder.indexOf(a.type) - typeOrder.indexOf(b.type)
  })

  if (sortedHistory.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-4">
        No activity yet
      </p>
    )
  }

  return (
    <div className="space-y-4">
      {sortedHistory.map((activity) => {
        const Icon = activityIcons[activity.type]
        
        return (
          <div key={activity.id} className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <UserAvatar user={activity.user} size="sm" />
                <span className="text-sm">{activity.description}</span>
              </div>
              
              {/* Show old/new values for changes */}
              {activity.oldValue && activity.newValue && (
                <div className="mt-1 text-xs text-muted-foreground">
                  <span className="line-through">{activity.oldValue}</span>
                  {' → '}
                  <span className="font-medium text-foreground">{activity.newValue}</span>
                </div>
              )}
              
              <span className="text-xs text-muted-foreground mt-1 block">
                {formatRelativeTime(activity.createdAt)}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
