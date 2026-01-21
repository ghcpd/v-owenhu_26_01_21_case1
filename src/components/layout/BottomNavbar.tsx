import { Link, useLocation } from 'react-router-dom'
import { Home, LayoutGrid, Bell, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { mockUsers } from '@/data/mockData'

const currentUser = mockUsers[0]

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: LayoutGrid, label: 'Board', path: '/search' },
  { icon: Bell, label: 'Alerts', path: '/notifications' },
  { icon: User, label: 'Profile', path: `/member/${currentUser.username}` },
]

export function BottomNavbar() {
  const location = useLocation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t h-16 md:hidden">
      <div className="h-full flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex flex-col items-center justify-center gap-1 w-16 py-2 transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
