import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Search,
  Plus,
  Bell,
  ChevronDown,
  Settings,
  LogOut,
  User,
  Layers,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useUIStore } from '@/stores'
import { mockUsers, mockIssues } from '@/data/mockData'
import { cn, debounce } from '@/lib/utils'

const currentUser = mockUsers[0]

export function TopNavbar() {
  const navigate = useNavigate()
  const searchInputRef = useRef<HTMLInputElement>(null)
  const [searchResults, setSearchResults] = useState<typeof mockIssues>([])
  const [showResults, setShowResults] = useState(false)
  
  const {
    currentWorkspace,
    workspaces,
    setCurrentWorkspace,
    isSearchExpanded,
    setSearchExpanded,
    searchQuery,
    setSearchQuery,
    openIssueCreator,
  } = useUIStore()

  // Focus input when search is expanded
  useEffect(() => {
    if (isSearchExpanded && searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [isSearchExpanded])

  // Debounced search function for instant results as user types
  const performSearch = debounce((query: string) => {
    if (query.trim()) {
      const results = mockIssues.filter(
        (issue) =>
          issue.title.toLowerCase().includes(query.toLowerCase()) ||
          issue.key.toLowerCase().includes(query.toLowerCase()) ||
          issue.description.toLowerCase().includes(query.toLowerCase())
      )
      setSearchResults(results.slice(0, 5))
      setShowResults(true)
    } else {
      setSearchResults([])
      setShowResults(false)
    }
  }, 150)

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value
    setSearchQuery(query)
    performSearch(query)
  }

  const handleSearchFocus = () => {
    setSearchExpanded(true)
    if (searchQuery) {
      setShowResults(true)
    }
  }

  const handleSearchBlur = () => {
    // Delay hiding results to allow clicking on them
    setTimeout(() => {
      setShowResults(false)
      if (!searchQuery) {
        setSearchExpanded(false)
      }
    }, 200)
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
      setShowResults(false)
    }
  }

  const handleResultClick = (issueId: string) => {
    navigate(`/issue/${issueId}`)
    setShowResults(false)
    setSearchQuery('')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b h-16 hidden md:block">
      <div className="max-w-[1200px] mx-auto px-4 h-full flex items-center justify-between gap-4">
        {/* Left: Logo & Workspace Switcher */}
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Layers className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg hidden lg:block">AgileNexus</span>
          </Link>

          {/* Workspace Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <img
                  src={currentWorkspace.logoUrl}
                  alt={currentWorkspace.name}
                  className="w-5 h-5 rounded"
                />
                <span className="max-w-[120px] truncate">
                  {currentWorkspace.name}
                </span>
                <ChevronDown className="w-4 h-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {workspaces.map((ws) => (
                <DropdownMenuItem
                  key={ws.id}
                  onClick={() => setCurrentWorkspace(ws)}
                  className={cn(
                    'gap-2 cursor-pointer',
                    ws.id === currentWorkspace.id && 'bg-accent'
                  )}
                >
                  <img
                    src={ws.logoUrl}
                    alt={ws.name}
                    className="w-5 h-5 rounded"
                  />
                  {ws.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Center: Global Search */}
        <div className="flex-1 max-w-md relative">
          <form onSubmit={handleSearchSubmit}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                ref={searchInputRef}
                type="text"
                placeholder="Search issues, projects..."
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={handleSearchFocus}
                onBlur={handleSearchBlur}
                className={cn(
                  'pl-10 transition-all duration-200',
                  isSearchExpanded ? 'w-full' : 'w-64'
                )}
              />
            </div>
          </form>

          {/* Instant Search Results Dropdown */}
          {showResults && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-popover border rounded-md shadow-lg overflow-hidden z-50">
              {searchResults.map((issue) => (
                <button
                  key={issue.id}
                  onClick={() => handleResultClick(issue.id)}
                  className="w-full px-4 py-3 text-left hover:bg-accent transition-colors flex items-start gap-3"
                >
                  <span className="text-xs font-mono text-muted-foreground shrink-0">
                    {issue.key}
                  </span>
                  <span className="text-sm truncate">{issue.title}</span>
                </button>
              ))}
              <div className="px-4 py-2 bg-muted text-xs text-muted-foreground">
                Press Enter to see all results
              </div>
            </div>
          )}
        </div>

        {/* Right: Actions & Profile */}
        <div className="flex items-center gap-2">
          <Button
            variant="default"
            size="sm"
            className="gap-2"
            onClick={openIssueCreator}
          >
            <Plus className="w-4 h-4" />
            <span className="hidden lg:inline">Create Issue</span>
          </Button>

          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
          </Button>

          {/* User Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-2 px-2">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={currentUser.avatarUrl} />
                  <AvatarFallback>SC</AvatarFallback>
                </Avatar>
                <ChevronDown className="w-4 h-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="flex flex-col">
                <span>{currentUser.displayName}</span>
                <span className="font-normal text-muted-foreground text-xs">
                  {currentUser.email}
                </span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="gap-2 cursor-pointer"
                onClick={() => navigate(`/member/${currentUser.username}`)}
              >
                <User className="w-4 h-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="gap-2 cursor-pointer">
                <Settings className="w-4 h-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="gap-2 cursor-pointer text-destructive">
                <LogOut className="w-4 h-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  )
}
