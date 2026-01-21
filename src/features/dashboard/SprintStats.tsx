import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Calendar, Target, TrendingUp } from 'lucide-react'
import type { Sprint } from '@/types'

interface SprintStatsProps {
  sprint: Sprint
}

export function SprintStats({ sprint }: SprintStatsProps) {
  const progressPercentage = Math.round(
    (sprint.completedPoints / sprint.totalPoints) * 100
  )
  
  const daysRemaining = Math.ceil(
    (sprint.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  )

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Target className="w-5 h-5 text-primary" />
          {sprint.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Sprint Goal */}
        <p className="text-sm text-muted-foreground">
          {sprint.goal}
        </p>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span className="font-medium">{progressPercentage}%</span>
          </div>
          <Progress value={progressPercentage} />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{sprint.completedPoints} pts done</span>
            <span>{sprint.totalPoints - sprint.completedPoints} pts remaining</span>
          </div>
        </div>

        {/* Sprint Stats */}
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Days Left</p>
              <p className="text-sm font-medium">{daysRemaining}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Velocity</p>
              <p className="text-sm font-medium">
                {Math.round(sprint.completedPoints / Math.max(1, 14 - daysRemaining))} pts/day
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
