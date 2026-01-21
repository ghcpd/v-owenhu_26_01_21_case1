import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { Users } from 'lucide-react'
import { mockUsers } from '@/data/mockData'
import { formatRelativeTime } from '@/lib/utils'

interface TeamMemberActivity {
  user: typeof mockUsers[0]
  lastActive: Date
  currentTask: string
}

const teamActivity: TeamMemberActivity[] = mockUsers.slice(0, 5).map((user, index) => ({
  user,
  lastActive: new Date(Date.now() - index * 3600000),
  currentTask: [
    'Working on CORE-101',
    'Reviewing PR #234',
    'In standup meeting',
    'Writing documentation',
    'Testing DASH-206',
  ][index],
}))

export function TeamActivity() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Users className="w-5 h-5 text-primary" />
          Team Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {teamActivity.map((activity) => (
            <div
              key={activity.user.id}
              className="flex items-center gap-3 pb-3 border-b last:border-0 last:pb-0"
            >
              <UserAvatar user={activity.user} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {activity.user.displayName}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {activity.currentTask}
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-muted-foreground">
                  {formatRelativeTime(activity.lastActive)}
                </span>
                <div className="w-2 h-2 bg-green-500 rounded-full ml-auto mt-1" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
