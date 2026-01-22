import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, X } from 'lucide-react';
import { useIssueStore } from '@/store/issueStore';
import { getPriorityColor, getStatusColor, highlightKeyword, formatDate, cn } from '@/lib/utils';
import { mockProjects, mockSprints, mockUsers } from '@/data/mockData';
import type { Issue, Priority, IssueCategory } from '@/types';

type SortOption = 'high-priority' | 'recently-updated' | 'oldest' | 'story-points';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { issues } = useIssueStore();
  
  const initialQuery = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeQuery, setActiveQuery] = useState(initialQuery);
  
  // Filters
  const [selectedProject, setSelectedProject] = useState<string>('all');
  const [selectedSprint, setSelectedSprint] = useState<string>('all');
  const [selectedMember, setSelectedMember] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<Priority | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('high-priority');
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();
    setActiveQuery(searchQuery);
    if (searchQuery) {
      setSearchParams({ q: searchQuery });
    }
  };

  const clearFilters = (): void => {
    setSelectedProject('all');
    setSelectedSprint('all');
    setSelectedMember('all');
    setSelectedPriority('all');
  };

  // Filter and search logic
  const filteredIssues = useMemo(() => {
    let results = [...issues];

    // Search query filter
    if (activeQuery) {
      const query = activeQuery.toLowerCase();
      results = results.filter(
        (issue) =>
          issue.title.toLowerCase().includes(query) ||
          issue.description.toLowerCase().includes(query) ||
          issue.id.toLowerCase().includes(query)
      );
    }

    // Project filter
    if (selectedProject !== 'all') {
      results = results.filter((issue) => issue.projectId === selectedProject);
    }

    // Sprint filter
    if (selectedSprint !== 'all') {
      results = results.filter((issue) => issue.sprintId === selectedSprint);
    }

    // Member filter
    if (selectedMember !== 'all') {
      results = results.filter((issue) => issue.assignee?.id === selectedMember);
    }

    // Priority filter
    if (selectedPriority !== 'all') {
      results = results.filter((issue) => issue.priority === selectedPriority);
    }

    // Sorting
    results.sort((a, b) => {
      switch (sortBy) {
        case 'high-priority':
          const priorityOrder = { high: 0, medium: 1, low: 2 };
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        case 'recently-updated':
          return b.updatedAt.getTime() - a.updatedAt.getTime();
        case 'oldest':
          return a.createdAt.getTime() - b.createdAt.getTime();
        case 'story-points':
          return b.storyPoints - a.storyPoints;
        default:
          return 0;
      }
    });

    return results;
  }, [issues, activeQuery, selectedProject, selectedSprint, selectedMember, selectedPriority, sortBy]);

  const activeFiltersCount =
    (selectedProject !== 'all' ? 1 : 0) +
    (selectedSprint !== 'all' ? 1 : 0) +
    (selectedMember !== 'all' ? 1 : 0) +
    (selectedPriority !== 'all' ? 1 : 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      <div className="max-w-[1200px] mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Search Issues</h1>
          <p className="text-gray-600">
            {filteredIssues.length} {filteredIssues.length === 1 ? 'result' : 'results'}
            {activeQuery && ` for "${activeQuery}"`}
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, description, or issue ID..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
        </form>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Filters Sidebar - Desktop */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900 flex items-center space-x-2">
                  <Filter className="w-5 h-5" />
                  <span>Filters</span>
                  {activeFiltersCount > 0 && (
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                      {activeFiltersCount}
                    </span>
                  )}
                </h2>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* By Project */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">By Project</label>
                <select
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Projects</option>
                  {mockProjects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* By Sprint */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">By Sprint</label>
                <select
                  value={selectedSprint}
                  onChange={(e) => setSelectedSprint(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Sprints</option>
                  {mockSprints.map((sprint) => (
                    <option key={sprint.id} value={sprint.id}>
                      {sprint.name}
                    </option>
                  ))}
                  <option value="backlog">Backlog</option>
                </select>
              </div>

              {/* By Member */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">By Member</label>
                <select
                  value={selectedMember}
                  onChange={(e) => setSelectedMember(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Members</option>
                  {mockUsers.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* By Priority */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">By Priority</label>
                <div className="space-y-2">
                  {(['all', 'high', 'medium', 'low'] as const).map((priority) => (
                    <label key={priority} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="priority"
                        checked={selectedPriority === priority}
                        onChange={() => setSelectedPriority(priority)}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700 capitalize">{priority}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-9">
            {/* Sort Options */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
                {activeFiltersCount > 0 && (
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </button>

              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="high-priority">High Priority</option>
                  <option value="recently-updated">Recently Updated</option>
                  <option value="oldest">Oldest First</option>
                  <option value="story-points">Story Points</option>
                </select>
              </div>
            </div>

            {/* Mobile Filters */}
            {showFilters && (
              <div className="lg:hidden mb-6 bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Filters</h3>
                  <button onClick={() => setShowFilters(false)}>
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
                
                {/* Mobile filter controls (same as sidebar) */}
                <div className="space-y-4">
                  <select
                    value={selectedProject}
                    onChange={(e) => setSelectedProject(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="all">All Projects</option>
                    {mockProjects.map((project) => (
                      <option key={project.id} value={project.id}>
                        {project.name}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedSprint}
                    onChange={(e) => setSelectedSprint(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="all">All Sprints</option>
                    {mockSprints.map((sprint) => (
                      <option key={sprint.id} value={sprint.id}>
                        {sprint.name}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedMember}
                    onChange={(e) => setSelectedMember(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="all">All Members</option>
                    {mockUsers.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={clearFilters}
                  className="w-full mt-4 px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Results List */}
            <div className="space-y-4">
              {filteredIssues.length === 0 ? (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                  <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No results found</h3>
                  <p className="text-gray-600">
                    Try adjusting your search or filters to find what you're looking for.
                  </p>
                </div>
              ) : (
                filteredIssues.map((issue) => (
                  <Link
                    key={issue.id}
                    to={`/issue/${issue.id}`}
                    className="block bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-blue-300 transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-sm text-gray-500">{issue.id}</span>
                        <span
                          className={cn(
                            'px-2 py-0.5 text-xs font-medium rounded-full border',
                            getPriorityColor(issue.priority)
                          )}
                        >
                          {issue.priority.toUpperCase()}
                        </span>
                        <span
                          className={cn(
                            'px-2 py-0.5 text-xs font-medium rounded-full border',
                            getStatusColor(issue.status)
                          )}
                        >
                          {issue.status.replace('-', ' ').toUpperCase()}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">{formatDate(issue.updatedAt)}</span>
                    </div>

                    <h3
                      className="text-lg font-semibold text-gray-900 mb-2"
                      dangerouslySetInnerHTML={{
                        __html: highlightKeyword(issue.title, activeQuery),
                      }}
                    />

                    <p
                      className="text-gray-600 text-sm mb-4 line-clamp-2"
                      dangerouslySetInnerHTML={{
                        __html: highlightKeyword(
                          issue.description.replace(/[#*`]/g, '').substring(0, 150),
                          activeQuery
                        ),
                      }}
                    />

                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className="px-2 py-1 bg-gray-100 rounded text-xs">{issue.category}</span>
                      {issue.assignee && (
                        <div className="flex items-center space-x-1">
                          <img
                            src={issue.assignee.avatar}
                            alt={issue.assignee.name}
                            className="w-5 h-5 rounded-full"
                          />
                          <span>{issue.assignee.name}</span>
                        </div>
                      )}
                      <span>{issue.storyPoints} pts</span>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
