import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Mail, MapPin, Calendar, TrendingUp, Bookmark, FileText, Users, CheckCircle2 } from 'lucide-react';
import { mockUsers, mockIssues, mockDocumentationArticles } from '@/data/mockData';
import { formatDate, getPriorityColor, getStatusColor, cn } from '@/lib/utils';
import type { Issue } from '@/types';

type ProfileTab = 'assigned' | 'reported' | 'documentation' | 'bookmarked' | 'following';

export const MemberProfile: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const [activeTab, setActiveTab] = useState<ProfileTab>('assigned');

  const user = mockUsers.find((u) => u.username === username);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">User not found</h2>
          <Link to="/" className="text-blue-600 hover:text-blue-700">
            Go back to dashboard
          </Link>
        </div>
      </div>
    );
  }

  // Filter issues based on active tab
  const assignedIssues = mockIssues.filter((issue) => issue.assignee?.id === user.id);
  const reportedIssues = mockIssues.filter((issue) => issue.reporter.id === user.id);
  const bookmarkedIssues = mockIssues.filter((issue) => issue.watchers.includes(user.id));
  const documentationArticles = mockDocumentationArticles.filter(
    (doc) => doc.author.id === user.id
  );
  const followingUsers = mockUsers.filter((u) => user.following.includes(u.id));

  const renderIssueList = (issues: Issue[]): JSX.Element => {
    if (issues.length === 0) {
      return (
        <div className="text-center py-12">
          <p className="text-gray-500">No issues found</p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {issues.map((issue) => (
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

            <h3 className="text-lg font-semibold text-gray-900 mb-2">{issue.title}</h3>

            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {issue.description.replace(/[#*`]/g, '').substring(0, 150)}...
            </p>

            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span className="px-2 py-1 bg-gray-100 rounded text-xs">{issue.category}</span>
              <span>{issue.storyPoints} pts</span>
            </div>
          </Link>
        ))}
      </div>
    );
  };

  const renderTabContent = (): JSX.Element => {
    switch (activeTab) {
      case 'assigned':
        return renderIssueList(assignedIssues);
      case 'reported':
        return renderIssueList(reportedIssues);
      case 'bookmarked':
        return renderIssueList(bookmarkedIssues);
      case 'documentation':
        return (
          <div className="space-y-4">
            {documentationArticles.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">No documentation articles found</p>
              </div>
            ) : (
              documentationArticles.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{doc.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{doc.content}</p>
                  <div className="flex items-center space-x-2">
                    {doc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        );
      case 'following':
        return (
          <div className="space-y-4">
            {followingUsers.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Not following anyone yet</p>
              </div>
            ) : (
              followingUsers.map((followedUser) => (
                <Link
                  key={followedUser.id}
                  to={`/member/${followedUser.username}`}
                  className="block bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-blue-300 transition-all"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={followedUser.avatar}
                      alt={followedUser.name}
                      className="w-16 h-16 rounded-full"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{followedUser.name}</h3>
                      <p className="text-sm text-gray-600">{followedUser.role}</p>
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{followedUser.bio}</p>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        );
      default:
        return <div>Content not available</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      {/* Cover Image */}
      <div
        className="h-48 md:h-64 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${user.coverImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/50" />
      </div>

      <div className="max-w-[1200px] mx-auto px-4">
        {/* Profile Header */}
        <div className="relative -mt-20 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col md:flex-row md:items-start space-y-4 md:space-y-0 md:space-x-6">
              {/* Avatar */}
              <img
                src={user.avatar}
                alt={user.name}
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
              />

              {/* User Info */}
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                    <p className="text-gray-600">@{user.username}</p>
                  </div>
                  <button className="mt-4 md:mt-0 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Follow
                  </button>
                </div>

                <p className="text-gray-700 mb-4">{user.bio}</p>

                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Mail className="w-4 h-4" />
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{user.role}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <p className="text-2xl font-bold text-gray-900">{user.stats.storyPointsCompleted}</p>
                </div>
                <p className="text-sm text-gray-600">Story Points</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <p className="text-2xl font-bold text-gray-900">{user.stats.velocity}</p>
                </div>
                <p className="text-sm text-gray-600">Velocity</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <Users className="w-5 h-5 text-purple-600" />
                  <p className="text-2xl font-bold text-gray-900">{user.stats.currentWorkload}</p>
                </div>
                <p className="text-sm text-gray-600">Current Workload</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="flex overflow-x-auto border-b border-gray-200">
            <button
              onClick={() => setActiveTab('assigned')}
              className={cn(
                'flex items-center space-x-2 px-6 py-3 font-medium whitespace-nowrap transition-colors',
                activeTab === 'assigned'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              )}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Assigned Tasks</span>
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                {assignedIssues.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('reported')}
              className={cn(
                'flex items-center space-x-2 px-6 py-3 font-medium whitespace-nowrap transition-colors',
                activeTab === 'reported'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              )}
            >
              <FileText className="w-4 h-4" />
              <span>Reported Issues</span>
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                {reportedIssues.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('documentation')}
              className={cn(
                'flex items-center space-x-2 px-6 py-3 font-medium whitespace-nowrap transition-colors',
                activeTab === 'documentation'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              )}
            >
              <FileText className="w-4 h-4" />
              <span>Documentation</span>
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                {documentationArticles.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('bookmarked')}
              className={cn(
                'flex items-center space-x-2 px-6 py-3 font-medium whitespace-nowrap transition-colors',
                activeTab === 'bookmarked'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              )}
            >
              <Bookmark className="w-4 h-4" />
              <span>Bookmarked</span>
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                {bookmarkedIssues.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('following')}
              className={cn(
                'flex items-center space-x-2 px-6 py-3 font-medium whitespace-nowrap transition-colors',
                activeTab === 'following'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              )}
            >
              <Users className="w-4 h-4" />
              <span>Following</span>
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                {followingUsers.length}
              </span>
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div>{renderTabContent()}</div>
      </div>
    </div>
  );
};
