import { Link } from 'react-router-dom'
import {
  MessageCircle,
  GitPullRequest,
  CheckCircle,
  AlertCircle,
  AtSign,
  UserPlus,
  Flag,
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { PriorityBadge } from '@/components/shared/PrioritySelector'
import { formatRelativeTime, truncateText } from '@/lib/utils'
import type { FeedItem as FeedItemType, ActivityType } from '@/types'
import { cn } from '@/lib/utils'

interface FeedItemProps {
  item: FeedItemType
}

const activityIcons: Record<ActivityType, typeof MessageCircle> = {
  'issue-created': GitPullRequest,
  'issue-updated': AlertCircle,
  'comment-added': MessageCircle,
  'status-changed': CheckCircle,
  'priority-changed': Flag,
  'assigned': UserPlus,
  'mentioned': AtSign,
}

export function FeedItem({ item }: FeedItemProps) {
  const Icon = activityIcons[item.type]

  return (
    <Card
      className={cn(
        'p-4 hover:shadow-md transition-shadow',
        !item.isRead && 'border-l-4 border-l-primary'
      )}
    >
      <div className="flex gap-3">
        {/* User Avatar */}
        <UserAvatar user={item.user} size="default" />

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Activity Header */}
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Icon className="w-4 h-4 text-muted-foreground shrink-0" />
              <span className="text-sm">
                <span className="font-medium">{item.user.displayName}</span>{' '}
                <span
                  className="text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: item.content }}
                />
              </span>
            </div>
            <span className="text-xs text-muted-foreground shrink-0">
              {formatRelativeTime(item.timestamp)}
            </span>
          </div>

          {/* Issue Card */}
          <Link
            to={`/issue/${item.issue.id}`}
            className="block mt-3 p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
          >
            <div className="flex items-start gap-3">
              {/* Issue Key */}
              <span className="text-xs font-mono text-muted-foreground shrink-0">
                {item.issue.key}
              </span>

              {/* Issue Details */}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium truncate">
                  {item.issue.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {truncateText(item.issue.description.replace(/[#*`\[\]]/g, ''), 100)}
                </p>
              </div>
            </div>

            {/* Issue Meta */}
            <div className="flex items-center gap-3 mt-3">
              <StatusBadge status={item.issue.status} />
              <PriorityBadge priority={item.issue.priority} />
              
              {/* Comment count */}
              {item.issue.comments.length > 0 && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground ml-auto">
                  <MessageCircle className="w-3 h-3" />
                  {item.issue.comments.length}
                </div>
              )}
            </div>

            {/* Attachments preview */}
            {item.issue.attachments.length > 0 && (
              <div className="flex gap-2 mt-3">
                {item.issue.attachments.slice(0, 3).map((attachment) => (
                  <div
                    key={attachment.id}
                    className="w-12 h-12 rounded bg-background border flex items-center justify-center overflow-hidden"
                  >
                    {attachment.thumbnailUrl ? (
                      <img
                        src={attachment.thumbnailUrl}
                        alt={attachment.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        {attachment.type === 'document' ? 'PDF' : 'File'}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Link>
        </div>
      </div>
    </Card>
  )
}
