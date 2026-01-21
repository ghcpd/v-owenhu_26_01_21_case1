import { Badge } from '@/components/ui/badge'
import type { IssueCategory } from '@/types'

interface CategoryBadgeProps {
  category: IssueCategory
}

const categoryConfig: Record<IssueCategory, { label: string; className: string }> = {
  frontend: { label: 'Frontend', className: 'bg-purple-100 text-purple-700 border-purple-200' },
  backend: { label: 'Backend', className: 'bg-green-100 text-green-700 border-green-200' },
  devops: { label: 'DevOps', className: 'bg-orange-100 text-orange-700 border-orange-200' },
  qa: { label: 'QA', className: 'bg-pink-100 text-pink-700 border-pink-200' },
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const config = categoryConfig[category]
  
  return (
    <Badge variant="outline" className={config.className}>
      {config.label}
    </Badge>
  )
}
