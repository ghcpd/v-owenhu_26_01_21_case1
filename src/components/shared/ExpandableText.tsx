import { useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface ExpandableTextProps {
  text: string
  maxLength?: number
  className?: string
}

export function ExpandableText({
  text,
  maxLength = 200,
  className,
}: ExpandableTextProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [needsTruncation, setNeedsTruncation] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setNeedsTruncation(text.length > maxLength)
  }, [text, maxLength])

  const displayText = isExpanded ? text : text.slice(0, maxLength)

  return (
    <div className={className}>
      <div
        ref={contentRef}
        className={cn(
          'expand-transition overflow-hidden',
          isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-[100px]'
        )}
      >
        <p className="text-sm text-muted-foreground whitespace-pre-wrap">
          {displayText}
          {!isExpanded && needsTruncation && '...'}
        </p>
      </div>

      {needsTruncation && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-sm text-primary hover:underline mt-1 font-medium"
        >
          {isExpanded ? 'Show less' : 'Read more'}
        </button>
      )}
    </div>
  )
}
