import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import {
  ArrowLeft,
  Clock,
  User,
  UserPlus,
  MessageCircle,
  Paperclip,
  Calendar,
  Activity,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { PrioritySelector } from '@/components/shared/PrioritySelector'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { CategoryBadge } from '@/components/shared/CategoryBadge'
import { IssueHistory } from './IssueHistory'
import { IssueComments } from './IssueComments'
import { FloatingActionBar } from './FloatingActionBar'
import { useIssueStore } from '@/stores'
import { formatRelativeTime } from '@/lib/utils'

type HistorySort = 'activity' | 'time'

export function IssueDetail() {
  const { id } = useParams<{ id: string }>()
  const [historySort, setHistorySort] = useState<HistorySort>('activity')
  const getIssueById = useIssueStore((state) => state.getIssueById)
  const updateStatus = useIssueStore((state) => state.updateStatus)
  const assignIssue = useIssueStore((state) => state.assignIssue)

  const issue = id ? getIssueById(id) : undefined

  if (!issue) {
    return (
      <div className="py-12 text-center">
        <h2 className="text-xl font-semibold">Issue not found</h2>
        <p className="text-muted-foreground mt-2">
          The issue you're looking for doesn't exist.
        </p>
        <Link to="/">
          <Button variant="link" className="mt-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
      </div>
    )
  }

  const handleAssignToMe = () => {
    assignIssue(issue.id, 'user-1')
  }

  const handleStatusChange = (status: typeof issue.status) => {
    updateStatus(issue.id, status)
  }

  return (
    <div className="py-6">
      {/* Back Button */}
      <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to Dashboard
      </Link>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Content - 70% */}
        <div className="flex-1 lg:w-[70%]">
          <Card>
            <CardHeader className="pb-4">
              {/* Issue Header */}
              <div className="flex flex-col gap-4">
                {/* Key and Meta */}
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-mono text-sm text-muted-foreground">
                    {issue.key}
                  </span>
                  <CategoryBadge category={issue.category} />
                  <StatusBadge
                    status={issue.status}
                    interactive
                    onStatusChange={handleStatusChange}
                  />
                </div>

                {/* Title */}
                <h1 className="text-2xl font-bold">{issue.title}</h1>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 flex-wrap">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAssignToMe}
                    className="gap-2"
                  >
                    <UserPlus className="w-4 h-4" />
                    Assign to Me
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Clock className="w-4 h-4" />
                    Log Work
                  </Button>
                </div>

                {/* Priority Selector */}
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">Priority:</span>
                  <PrioritySelector
                    issueId={issue.id}
                    currentPriority={issue.priority}
                    size="sm"
                  />
                </div>
              </div>
            </CardHeader>

            <Separator />

            <CardContent className="pt-6">
              {/* Issue Description - Rich Text / Markdown */}
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown>{issue.description}</ReactMarkdown>
              </div>

              {/* Attachments */}
              {issue.attachments.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-sm font-medium flex items-center gap-2 mb-3">
                    <Paperclip className="w-4 h-4" />
                    Attachments ({issue.attachments.length})
                  </h3>
                  <div className="flex gap-3 flex-wrap">
                    {issue.attachments.map((attachment) => (
                      <div
                        key={attachment.id}
                        className="flex items-center gap-2 p-2 border rounded-lg hover:bg-muted transition-colors cursor-pointer"
                      >
                        {attachment.thumbnailUrl ? (
                          <img
                            src={attachment.thumbnailUrl}
                            alt={attachment.name}
                            className="w-10 h-10 rounded object-cover"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded bg-muted flex items-center justify-center text-xs">
                            {attachment.type === 'document' ? 'PDF' : 'File'}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium truncate max-w-[150px]">
                            {attachment.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {(attachment.size / 1024).toFixed(0)} KB
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* History / Activity Section */}
          <Card className="mt-6">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  History
                </h2>
                <Tabs value={historySort} onValueChange={(v) => setHistorySort(v as HistorySort)}>
                  <TabsList className="h-8">
                    <TabsTrigger value="activity" className="text-xs px-2 h-6">
                      Activity
                    </TabsTrigger>
                    <TabsTrigger value="time" className="text-xs px-2 h-6">
                      Time
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent>
              <IssueHistory history={issue.history} sortBy={historySort} />
            </CardContent>
          </Card>

          {/* Comments Section */}
          <Card className="mt-6">
            <CardHeader className="pb-3">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Comments ({issue.comments.length})
              </h2>
            </CardHeader>
            <CardContent>
              <IssueComments comments={issue.comments} issueId={issue.id} />
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar - 30% */}
        <div className="lg:w-[30%] space-y-6">
          {/* Details Card */}
          <Card>
            <CardHeader className="pb-3">
              <h3 className="font-semibold">Details</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Assignee */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Assignee
                </span>
                {issue.assignee ? (
                  <UserAvatar user={issue.assignee} size="sm" showName />
                ) : (
                  <span className="text-sm text-muted-foreground">Unassigned</span>
                )}
              </div>

              {/* Reporter */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Reporter
                </span>
                <UserAvatar user={issue.reporter} size="sm" showName />
              </div>

              {/* Story Points */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Story Points</span>
                <span className="text-sm font-medium">{issue.storyPoints}</span>
              </div>

              <Separator />

              {/* Created */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Created
                </span>
                <span className="text-sm">
                  {formatRelativeTime(issue.createdAt)}
                </span>
              </div>

              {/* Updated */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Updated
                </span>
                <span className="text-sm">
                  {formatRelativeTime(issue.updatedAt)}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Floating Action Bar for Mobile */}
      <FloatingActionBar issue={issue} />
    </div>
  )
}
