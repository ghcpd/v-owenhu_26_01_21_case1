import { Link } from 'react-router-dom'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { getInitials } from '@/lib/utils'
import type { User } from '@/types'

interface UserAvatarProps {
  user: User
  size?: 'sm' | 'default' | 'lg'
  showName?: boolean
  linked?: boolean
}

const sizeClasses = {
  sm: 'w-6 h-6',
  default: 'w-8 h-8',
  lg: 'w-12 h-12',
}

export function UserAvatar({
  user,
  size = 'default',
  showName = false,
  linked = true,
}: UserAvatarProps) {
  const content = (
    <div className="flex items-center gap-2">
      <Avatar className={sizeClasses[size]}>
        <AvatarImage src={user.avatarUrl} alt={user.displayName} />
        <AvatarFallback className="text-xs">
          {getInitials(user.displayName)}
        </AvatarFallback>
      </Avatar>
      {showName && (
        <span className="text-sm font-medium">{user.displayName}</span>
      )}
    </div>
  )

  if (linked) {
    return (
      <Link
        to={`/member/${user.username}`}
        className="hover:opacity-80 transition-opacity"
      >
        {content}
      </Link>
    )
  }

  return content
}
