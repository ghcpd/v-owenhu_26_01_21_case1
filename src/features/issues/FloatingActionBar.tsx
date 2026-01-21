import { CheckCircle, Clock, PlayCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useIssueStore } from '@/stores'
import type { Issue, IssueStatus } from '@/types'
import { cn } from '@/lib/utils'

interface FloatingActionBarProps {
  issue: Issue
}

const statusActions: { status: IssueStatus; label: string; icon: typeof CheckCircle }[] = [
  { status: 'todo', label: 'To Do', icon: Clock },
  { status: 'in-progress', label: 'Start', icon: PlayCircle },
  { status: 'done', label: 'Done', icon: CheckCircle },
]

export function FloatingActionBar({ issue }: FloatingActionBarProps) {
  const updateStatus = useIssueStore((state) => state.updateStatus)

  const handleStatusChange = (status: IssueStatus) => {
    if (status !== issue.status) {
      updateStatus(issue.id, status)
    }
  }

  return (
    <div className="fixed bottom-20 left-4 right-4 md:hidden bg-background border rounded-lg shadow-lg p-2 flex justify-around z-40">
      {statusActions.map(({ status, label, icon: Icon }) => (
        <Button
          key={status}
          variant={issue.status === status ? 'default' : 'ghost'}
          size="sm"
          onClick={() => handleStatusChange(status)}
          className={cn(
            'flex-col h-auto py-2 gap-1',
            issue.status === status && 'bg-primary'
          )}
        >
          <Icon className="w-5 h-5" />
          <span className="text-xs">{label}</span>
        </Button>
      ))}
    </div>
  )
}
