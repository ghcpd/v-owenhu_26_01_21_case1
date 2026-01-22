import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Paperclip, ChevronDown, TrendingUp, Users, CheckCircle2 } from 'lucide-react';
import { mockActivities, mockSprints, mockUsers } from '@/data/mockData';
import { formatDate, getPriorityColor, getStatusColor, truncateText, cn } from '@/lib/utils';
import type { Activity } from '@/types';

type FeedTab = 'team' | 'my-tasks' | 'mentions';

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FeedTab>('team');
  const [activities, setActivities] = useState<Activity[]>(mockActivities.slice(0, 5));
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef<HTMLDivElement>(null);
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());

  // Infinite scroll implementation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMoreActivities();
        }
      },
      { threshold: 0.1 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        observer.unobserve(observerRef.current);
      }
    };
  }, [isLoading, hasMore]);

  const loadMoreActivities = (): void => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const currentLength = activities.length;
      const newActivities = mockActivities.slice(currentLength, currentLength + 5);
      
      if (newActivities.length > 0) {
        setActivities([...activities, ...newActivities]);
      } else {
        setHasMore(false);
      }
      
      setIsLoading(false);
    }, 500);
  };

  const toggleExpanded = (cardId: string): void => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(cardId)) {
      newExpanded.delete(cardId);
    } else {
      newExpanded.add(cardId);
    }
    setExpandedCards(newExpanded);
  };

  const getFilteredActivities = (): Activity[] => {
    switch (activeTab) {
      case 'my-tasks':
        return activities.filter((a) => a.issue.assignee?.username === 'sarah.chen');
      case 'mentions':
        return activities.filter((a) => a.type === 'mentioned');
      default:
        return activities;
    }
  };

  const filteredActivities = getFilteredActivities();
  const currentSprint = mockSprints[0];
  const completionPercentage = Math.round((currentSprint.completedPoints / currentSprint.totalPoints) * 100);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      <div className="max-w-[1200px] mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Feed - 70% */}
          <div className="lg:col-span-8">
            {/* Page Header */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-1">Stay updated with your team's activity</p>
            </div>

            {/* Tab Navigation */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
              <div className="flex border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('team')}
                  className={cn(
                    'flex-1 px-6 py-3 font-medium transition-colors',
                    activeTab === 'team'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  )}
                >
                  Team Updates
                </button>
                <button
                  onClick={() => setActiveTab('my-tasks')}
                  className={cn(
                    'flex-1 px-6 py-3 font-medium transition-colors',
                    activeTab === 'my-tasks'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  )}
                >
                  My Tasks
                </button>
                <button
                  onClick={() => setActiveTab('mentions')}
                  className={cn(
                    'flex-1 px-6 py-3 font-medium transition-colors',
                    activeTab === 'mentions'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  )}
                >
                  Mentions
                </button>
              </div>
            </div>

            {/* Activity Feed */}
            <div className="space-y-4">
              {filteredActivities.map((activity) => {
                const isExpanded = expandedCards.has(activity.id);
                const shouldTruncate = activity.issue.description.length > 200;

                return (
                  <div
                    key={activity.id}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                  >
                    <div className="p-6">
                      {/* Activity Header */}
                      <div className="flex items-start space-x-3 mb-4">
                        <img
                          src={activity.actor.avatar}
                          alt={activity.actor.name}
                          className="w-10 h-10 rounded-full"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <Link
                              to={`/member/${activity.actor.username}`}
                              className="font-semibold text-gray-900 hover:text-blue-600"
                            >
                              {activity.actor.name}
                            </Link>
                            <span className="text-gray-500 text-sm">{activity.description}</span>
                          </div>
                          <p className="text-xs text-gray-500">{formatDate(activity.timestamp)}</p>
                        </div>
                      </div>

                      {/* Issue Card */}
                      <Link
                        to={`/issue/${activity.issueId}`}
                        className="block border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="font-mono text-sm text-gray-500">{activity.issueId}</span>
                            <span
                              className={cn(
                                'px-2 py-0.5 text-xs font-medium rounded-full border',
                                getPriorityColor(activity.issue.priority)
                              )}
                            >
                              {activity.issue.priority.toUpperCase()}
                            </span>
                            <span
                              className={cn(
                                'px-2 py-0.5 text-xs font-medium rounded-full border',
                                getStatusColor(activity.issue.status)
                              )}
                            >
                              {activity.issue.status.replace('-', ' ').toUpperCase()}
                            </span>
                          </div>
                        </div>

                        <h3 className="font-semibold text-gray-900 mb-2">{activity.issue.title}</h3>

                        <p className="text-gray-600 text-sm">
                          {isExpanded || !shouldTruncate
                            ? activity.issue.description.split('\n')[0]
                            : truncateText(activity.issue.description, 200)}
                        </p>

                        {shouldTruncate && (
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              toggleExpanded(activity.id);
                            }}
                            className="text-blue-600 text-sm font-medium mt-2 hover:text-blue-700 flex items-center space-x-1"
                          >
                            <span>{isExpanded ? 'Show less' : 'Read more'}</span>
                            <ChevronDown
                              className={cn(
                                'w-4 h-4 transition-transform',
                                isExpanded && 'rotate-180'
                              )}
                            />
                          </button>
                        )}

                        {/* Issue Footer */}
                        <div className="flex items-center space-x-4 mt-4 text-sm text-gray-500">
                          {activity.issue.comments.length > 0 && (
                            <div className="flex items-center space-x-1">
                              <MessageSquare className="w-4 h-4" />
                              <span>{activity.issue.comments.length}</span>
                            </div>
                          )}
                          {activity.issue.attachments.length > 0 && (
                            <div className="flex items-center space-x-1">
                              <Paperclip className="w-4 h-4" />
                              <span>{activity.issue.attachments.length}</span>
                            </div>
                          )}
                          {activity.issue.assignee && (
                            <div className="flex items-center space-x-1">
                              <img
                                src={activity.issue.assignee.avatar}
                                alt={activity.issue.assignee.name}
                                className="w-5 h-5 rounded-full"
                              />
                              <span>{activity.issue.assignee.name}</span>
                            </div>
                          )}
                        </div>
                      </Link>
                    </div>
                  </div>
                );
              })}

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              )}

              {/* Infinite Scroll Trigger */}
              <div ref={observerRef} className="h-4" />

              {!hasMore && (
                <p className="text-center text-gray-500 py-8">No more activities to load</p>
              )}
            </div>
          </div>

          {/* Sidebar - 30% */}
          <div className="lg:col-span-4 space-y-6">
            {/* Sprint Progress */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900">Current Sprint</h2>
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              
              <h3 className="text-lg font-medium text-gray-900 mb-2">{currentSprint.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{currentSprint.goal}</p>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-semibold text-gray-900">{completionPercentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">{currentSprint.completedPoints}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Total Points</p>
                  <p className="text-2xl font-bold text-gray-900">{currentSprint.totalPoints}</p>
                </div>
              </div>
            </div>

            {/* Team Activity Summary */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900">Team Activity</h2>
                <Users className="w-5 h-5 text-blue-600" />
              </div>

              <div className="space-y-4">
                {mockUsers.slice(0, 5).map((user) => (
                  <Link
                    key={user.id}
                    to={`/member/${user.username}`}
                    className="flex items-center space-x-3 hover:bg-gray-50 p-2 rounded-lg transition-colors"
                  >
                    <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{user.stats.velocity}</p>
                      <p className="text-xs text-gray-500">velocity</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900">Quick Stats</h2>
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Issues Closed This Week</span>
                  <span className="font-semibold text-gray-900">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Active Issues</span>
                  <span className="font-semibold text-gray-900">8</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Team Velocity</span>
                  <span className="font-semibold text-gray-900">115 pts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
