import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/card'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { PriorityBadge } from '@/components/shared/PrioritySelector'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { CategoryBadge } from '@/components/shared/CategoryBadge'
import { ExpandableText } from '@/components/shared/ExpandableText'
import { MessageCircle, Paperclip } from 'lucide-react'
import type { Issue } from '@/types'

interface IssueCardProps {
  issue: Issue
  highlightQuery?: string
}

export function IssueCard({ issue, highlightQuery }: IssueCardProps) {
  const highlightText = (text: string) => {
    if (!highlightQuery) return text
    const regex = new RegExp(`(${highlightQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    return text.replace(regex, '<mark class="search-highlight">$1</mark>')
  }

  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <Link to={`/issue/${issue.id}`} className="block">
        <div className="flex items-start gap-3">
          {/* Issue Key */}
          <span className="text-xs font-mono text-muted-foreground shrink-0 pt-1">
            {issue.key}
          </span>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Title */}
            <h3
              className="font-medium text-sm md:text-base"
              dangerouslySetInnerHTML={{ __html: highlightText(issue.title) }}
            />

            {/* Description Preview */}
            <div className="mt-2">
              <ExpandableText
                text={issue.description.replace(/[#*`\[\]]/g, '')}
                maxLength={150}
              />
            </div>

            {/* Meta Row */}
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <StatusBadge status={issue.status} />
              <PriorityBadge priority={issue.priority} />
              <CategoryBadge category={issue.category} />

              {/* Assignee */}
              {issue.assignee && (
                <div className="ml-auto">
                  <UserAvatar user={issue.assignee} size="sm" />
                </div>
              )}
            </div>

            {/* Footer Stats */}
            <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
              {issue.comments.length > 0 && (
                <div className="flex items-center gap-1">
                  <MessageCircle className="w-3 h-3" />
                  {issue.comments.length}
                </div>
              )}
              {issue.attachments.length > 0 && (
                <div className="flex items-center gap-1">
                  <Paperclip className="w-3 h-3" />
                  {issue.attachments.length}
                </div>
              )}
              <span className="ml-auto">{issue.storyPoints} pts</span>
            </div>
          </div>
        </div>
      </Link>
    </Card>
  )
}
