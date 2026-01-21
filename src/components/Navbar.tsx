import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Bell, ChevronDown, Menu, X, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

const workspaces = [
  { id: 'ws-1', name: 'AgileNexus Platform' },
  { id: 'ws-2', name: 'Mobile App Project' },
  { id: 'ws-3', name: 'API Gateway' },
];

export const Navbar: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isWorkspaceDropdownOpen, setIsWorkspaceDropdownOpen] = useState(false);
  const [selectedWorkspace, setSelectedWorkspace] = useState(workspaces[0]);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchExpanded(false);
      setSearchQuery('');
    }
  };

  const isActive = (path: string): boolean => {
    return location.pathname === path;
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Workspace Switcher */}
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="font-semibold text-xl hidden md:block">AgileNexus</span>
            </Link>

            {/* Workspace Switcher */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setIsWorkspaceDropdownOpen(!isWorkspaceDropdownOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="text-sm font-medium">{selectedWorkspace.name}</span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>

              {isWorkspaceDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsWorkspaceDropdownOpen(false)}
                  />
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-20">
                    {workspaces.map((workspace) => (
                      <button
                        key={workspace.id}
                        onClick={() => {
                          setSelectedWorkspace(workspace);
                          setIsWorkspaceDropdownOpen(false);
                        }}
                        className={cn(
                          'w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors',
                          selectedWorkspace.id === workspace.id && 'bg-blue-50 text-blue-600'
                        )}
                      >
                        {workspace.name}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              to="/"
              className={cn(
                'px-4 py-2 rounded-lg font-medium transition-colors',
                isActive('/') ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'
              )}
            >
              Dashboard
            </Link>
            <Link
              to="/board"
              className={cn(
                'px-4 py-2 rounded-lg font-medium transition-colors',
                isActive('/board') ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'
              )}
            >
              Board
            </Link>
            <Link
              to="/search"
              className={cn(
                'px-4 py-2 rounded-lg font-medium transition-colors',
                isActive('/search') ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'
              )}
            >
              Search
            </Link>
          </div>

          {/* Search and Actions */}
          <div className="flex items-center space-x-3">
            {/* Expandable Search Bar */}
            <form
              onSubmit={handleSearch}
              className={cn(
                'transition-all duration-300 ease-in-out',
                isSearchExpanded ? 'w-64' : 'w-10'
              )}
            >
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchExpanded(true)}
                  onBlur={() => !searchQuery && setIsSearchExpanded(false)}
                  placeholder="Search issues..."
                  className={cn(
                    'w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all',
                    !isSearchExpanded && 'opacity-0'
                  )}
                />
                <Search
                  className={cn(
                    'absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 cursor-pointer',
                    !isSearchExpanded && 'cursor-pointer'
                  )}
                  onClick={() => setIsSearchExpanded(true)}
                />
              </div>
            </form>

            {/* Create Issue Button */}
            <button
              onClick={() => navigate('/create')}
              className="hidden md:flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Create</span>
            </button>

            {/* Notifications */}
            <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Profile */}
            <Link to="/member/sarah.chen" className="flex items-center space-x-2">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
                alt="Profile"
                className="w-8 h-8 rounded-full"
              />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="space-y-2">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  'block px-4 py-2 rounded-lg font-medium transition-colors',
                  isActive('/') ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'
                )}
              >
                Dashboard
              </Link>
              <Link
                to="/board"
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  'block px-4 py-2 rounded-lg font-medium transition-colors',
                  isActive('/board') ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'
                )}
              >
                Board
              </Link>
              <Link
                to="/search"
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  'block px-4 py-2 rounded-lg font-medium transition-colors',
                  isActive('/search') ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'
                )}
              >
                Search
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
