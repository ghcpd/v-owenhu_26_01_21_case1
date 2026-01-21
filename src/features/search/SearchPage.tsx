import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { IssueCard } from '@/features/issues/IssueCard'
import { mockIssues, mockProjects, mockSprints, mockUsers } from '@/data/mockData'
import type { Priority, SearchFilters, SearchSort } from '@/types'

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') ?? ''
  
  const [query, setQuery] = useState(initialQuery)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<SearchFilters>({
    projectId: null,
    sprintId: null,
    memberId: null,
    priority: null,
  })
  const [sortBy, setSortBy] = useState<SearchSort>('recently-updated')

  // Update URL when query changes
  useEffect(() => {
    if (query) {
      setSearchParams({ q: query })
    } else {
      setSearchParams({})
    }
  }, [query, setSearchParams])

  // Filter and sort issues
  const filteredIssues = useMemo(() => {
    let results = [...mockIssues]

    // Text search
    if (query) {
      const lowerQuery = query.toLowerCase()
      results = results.filter(
        (issue) =>
          issue.title.toLowerCase().includes(lowerQuery) ||
          issue.description.toLowerCase().includes(lowerQuery) ||
          issue.key.toLowerCase().includes(lowerQuery)
      )
    }

    // Apply filters
    if (filters.projectId) {
      results = results.filter((issue) => issue.projectId === filters.projectId)
    }
    if (filters.sprintId) {
      results = results.filter((issue) => issue.sprintId === filters.sprintId)
    }
    if (filters.memberId) {
      results = results.filter(
        (issue) =>
          issue.assigneeId === filters.memberId ||
          issue.reporterId === filters.memberId
      )
    }
    if (filters.priority) {
      results = results.filter((issue) => issue.priority === filters.priority)
    }

    // Sort results
    results.sort((a, b) => {
      if (sortBy === 'priority') {
        const priorityOrder = { high: 0, medium: 1, low: 2 }
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      }
      // recently-updated
      return b.updatedAt.getTime() - a.updatedAt.getTime()
    })

    return results
  }, [query, filters, sortBy])

  const clearFilters = () => {
    setFilters({
      projectId: null,
      sprintId: null,
      memberId: null,
      priority: null,
    })
  }

  const hasActiveFilters = Object.values(filters).some((v) => v !== null)

  return (
    <div className="py-6">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Search Area */}
        <div className="flex-1 lg:w-[70%]">
          {/* Search Header */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search issues by title, description, or key..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-10 h-12 text-lg"
                />
                {query && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2"
                    onClick={() => setQuery('')}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>

              {/* Filter Toggle & Sort */}
              <div className="flex items-center justify-between mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="gap-2"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                  {hasActiveFilters && (
                    <span className="w-2 h-2 bg-primary rounded-full" />
                  )}
                </Button>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Sort by:</span>
                  <Select
                    value={sortBy}
                    onValueChange={(value: SearchSort) => setSortBy(value)}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="priority">High Priority</SelectItem>
                      <SelectItem value="recently-updated">Recently Updated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Expandable Filters */}
              {showFilters && (
                <div className="mt-4 pt-4 border-t">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {/* By Project */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Project</label>
                      <Select
                        value={filters.projectId ?? 'all'}
                        onValueChange={(value) =>
                          setFilters({
                            ...filters,
                            projectId: value === 'all' ? null : value,
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="All Projects" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Projects</SelectItem>
                          {mockProjects.map((project) => (
                            <SelectItem key={project.id} value={project.id}>
                              {project.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* By Sprint */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Sprint</label>
                      <Select
                        value={filters.sprintId ?? 'all'}
                        onValueChange={(value) =>
                          setFilters({
                            ...filters,
                            sprintId: value === 'all' ? null : value,
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="All Sprints" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Sprints</SelectItem>
                          {mockSprints.map((sprint) => (
                            <SelectItem key={sprint.id} value={sprint.id}>
                              {sprint.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* By Member */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Member</label>
                      <Select
                        value={filters.memberId ?? 'all'}
                        onValueChange={(value) =>
                          setFilters({
                            ...filters,
                            memberId: value === 'all' ? null : value,
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="All Members" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Members</SelectItem>
                          {mockUsers.map((user) => (
                            <SelectItem key={user.id} value={user.id}>
                              {user.displayName}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* By Priority */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Priority</label>
                      <Select
                        value={filters.priority ?? 'all'}
                        onValueChange={(value) =>
                          setFilters({
                            ...filters,
                            priority: value === 'all' ? null : (value as Priority),
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="All Priorities" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Priorities</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {hasActiveFilters && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearFilters}
                      className="mt-4"
                    >
                      <X className="w-4 h-4 mr-1" />
                      Clear all filters
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {filteredIssues.length} {filteredIssues.length === 1 ? 'result' : 'results'}
                {query && ` for "${query}"`}
              </h2>
            </div>

            {filteredIssues.length > 0 ? (
              <div className="space-y-4">
                {filteredIssues.map((issue) => (
                  <IssueCard
                    key={issue.id}
                    issue={issue}
                    highlightQuery={query}
                  />
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">
                  No issues found matching your criteria.
                </p>
                {hasActiveFilters && (
                  <Button
                    variant="link"
                    onClick={clearFilters}
                    className="mt-2"
                  >
                    Clear filters
                  </Button>
                )}
              </Card>
            )}
          </div>
        </div>

        {/* Right Sidebar - Search Tips */}
        <div className="lg:w-[30%] hidden lg:block">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Search Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="font-medium">Quick Search</p>
                <p className="text-muted-foreground">
                  Type any keyword to search across titles, descriptions, and issue keys.
                </p>
              </div>
              <Separator />
              <div>
                <p className="font-medium">Issue Key</p>
                <p className="text-muted-foreground">
                  Search by exact issue key like "CORE-101" for quick access.
                </p>
              </div>
              <Separator />
              <div>
                <p className="font-medium">Filters</p>
                <p className="text-muted-foreground">
                  Combine multiple filters to narrow down results by project, sprint, member, or priority.
                </p>
              </div>
              <Separator />
              <div>
                <p className="font-medium">Keyboard Shortcuts</p>
                <p className="text-muted-foreground">
                  Press <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">/</kbd> anywhere to focus the global search.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
