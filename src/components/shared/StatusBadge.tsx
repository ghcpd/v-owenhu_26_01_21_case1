import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import type { IssueStatus } from '@/types'

interface StatusBadgeProps {
  status: IssueStatus
  interactive?: boolean
  onStatusChange?: (status: IssueStatus) => void
}

const statusConfig: Record<IssueStatus, { label: string; variant: 'todo' | 'in-progress' | 'done' }> = {
  'todo': { label: 'To Do', variant: 'todo' },
  'in-progress': { label: 'In Progress', variant: 'in-progress' },
  'done': { label: 'Done', variant: 'done' },
}

export function StatusBadge({ status, interactive = false, onStatusChange }: StatusBadgeProps) {
  const [isOpen, setIsOpen] = useState(false)
  const config = statusConfig[status]

  const handleStatusClick = (newStatus: IssueStatus) => {
    if (onStatusChange && newStatus !== status) {
      onStatusChange(newStatus)
    }
    setIsOpen(false)
  }

  if (!interactive) {
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  return (
    <div className="relative">
      <Badge
        variant={config.variant}
        className="cursor-pointer hover:opacity-80 transition-opacity"
        onClick={() => setIsOpen(!isOpen)}
      >
        {config.label}
      </Badge>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-1 bg-popover border rounded-md shadow-lg overflow-hidden z-50 min-w-[120px]">
            {(Object.keys(statusConfig) as IssueStatus[]).map((s) => (
              <button
                key={s}
                onClick={() => handleStatusClick(s)}
                className={cn(
                  'w-full px-3 py-2 text-left text-sm hover:bg-accent transition-colors flex items-center gap-2',
                  s === status && 'bg-accent'
                )}
              >
                <Badge variant={statusConfig[s].variant} className="text-xs">
                  {statusConfig[s].label}
                </Badge>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
