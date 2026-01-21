// ============================================================
// Priority Selector Component
// Mutually exclusive priority buttons with optimistic UI updates
// ============================================================

import { useState } from 'react'
import { Flag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Priority } from '@/types'
import { useIssueStore } from '@/stores'

interface PrioritySelectorProps {
  issueId: string
  currentPriority: Priority
  size?: 'sm' | 'default'
  showLabels?: boolean
}

const priorityConfig: Record<Priority, { label: string; className: string; activeClassName: string }> = {
  high: {
    label: 'High',
    className: 'hover:bg-red-100 hover:text-red-700 hover:border-red-300',
    activeClassName: 'bg-red-100 text-red-700 border-red-300',
  },
  medium: {
    label: 'Medium',
    className: 'hover:bg-yellow-100 hover:text-yellow-700 hover:border-yellow-300',
    activeClassName: 'bg-yellow-100 text-yellow-700 border-yellow-300',
  },
  low: {
    label: 'Low',
    className: 'hover:bg-blue-100 hover:text-blue-700 hover:border-blue-300',
    activeClassName: 'bg-blue-100 text-blue-700 border-blue-300',
  },
}

/**
 * PrioritySelector - A mutually exclusive priority button group
 * 
 * Features:
 * - Clicking a priority instantly updates the UI (optimistic update)
 * - Only one priority can be active at a time
 * - Uses CSS transitions for smooth feedback
 * - Supports different sizes for various contexts
 */
export function PrioritySelector({
  issueId,
  currentPriority,
  size = 'default',
  showLabels = true,
}: PrioritySelectorProps) {
  // Track if we're in a "pending" state for visual feedback
  const [isPending, setIsPending] = useState(false)
  const updatePriority = useIssueStore((state) => state.updatePriority)

  /**
   * Handle priority change with optimistic update
   * 
   * Flow:
   * 1. User clicks a priority button
   * 2. UI immediately updates (optimistic)
   * 3. API call happens in background
   * 4. If API fails, store reverts (handled in issueStore)
   */
  const handlePriorityChange = async (newPriority: Priority) => {
    if (newPriority === currentPriority) return
    
    setIsPending(true)
    
    try {
      // This triggers optimistic update in the store
      await updatePriority(issueId, newPriority)
    } finally {
      setIsPending(false)
    }
  }

  const priorities: Priority[] = ['high', 'medium', 'low']

  return (
    <div className={cn('flex gap-1', isPending && 'opacity-80')}>
      {priorities.map((priority) => {
        const config = priorityConfig[priority]
        const isActive = priority === currentPriority
        
        return (
          <Button
            key={priority}
            variant="outline"
            size={size === 'sm' ? 'sm' : 'default'}
            onClick={() => handlePriorityChange(priority)}
            disabled={isPending}
            className={cn(
              'priority-btn transition-all duration-200 border',
              size === 'sm' && !showLabels && 'px-2',
              isActive ? config.activeClassName : config.className,
              isActive && 'active'
            )}
          >
            <Flag className={cn('w-4 h-4', showLabels && 'mr-1')} />
            {showLabels && config.label}
          </Button>
        )
      })}
    </div>
  )
}

/**
 * Compact priority badge for display only (non-interactive)
 */
export function PriorityBadge({ priority }: { priority: Priority }) {
  const config = priorityConfig[priority]
  
  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
        config.activeClassName
      )}
    >
      <Flag className="w-3 h-3" />
      {config.label}
    </div>
  )
}
