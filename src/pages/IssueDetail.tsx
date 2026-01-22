import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, User, Clock, Tag, MessageSquare, Paperclip, MoreVertical } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useIssueStore } from '@/store/issueStore';
import { formatDate, getPriorityColor, getStatusColor, cn } from '@/lib/utils';
import { mockUsers } from '@/data/mockData';
import type { Priority, IssueStatus } from '@/types';

export const IssueDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { issues, updateIssuePriority, updateIssueStatus, assignIssueToMe } = useIssueStore();
  
  const issue = issues.find((i) => i.id === id);
  const [sortBy, setSortBy] = useState<'activity' | 'time'>('activity');
  const [newComment, setNewComment] = useState('');

  if (!issue) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Issue not found</h2>
          <button
            onClick={() => navigate('/')}
            className="text-blue-600 hover:text-blue-700"
          >
            Go back to dashboard
          </button>
        </div>
      </div>
    );
  }

  // Handle priority button click with mutually exclusive selection and optimistic update
  const handlePriorityChange = (priority: Priority): void => {
    updateIssuePriority(issue.id, priority);
  };

  const handleStatusChange = (status: IssueStatus): void => {
    updateIssueStatus(issue.id, status);
  };

  const handleAssignToMe = (): void => {
    assignIssueToMe(issue.id, 'user-1');
  };

  const handleAddComment = (): void => {
    if (newComment.trim()) {
      // This would normally call the API via the store
      console.log('Adding comment:', newComment);
      setNewComment('');
    }
  };

  // Sort comments based on selected option
  const sortedComments = [...issue.comments].sort((a, b) => {
    if (sortBy === 'time') {
      return b.createdAt.getTime() - a.createdAt.getTime();
    }
    return 0; // Activity sort (default order)
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      {/* Floating Action Bar - Mobile */}
      <div className="md:hidden fixed bottom-16 left-0 right-0 bg-white border-t border-gray-200 shadow-lg p-4 z-40">
        <div className="flex space-x-2">
          <button
            onClick={() => handleStatusChange('in-progress')}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Start Progress
          </button>
          <button
            onClick={() => handleStatusChange('done')}
            className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Mark Done
          </button>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 py-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Content - 70% */}
          <div className="lg:col-span-8">
            {/* Issue Header */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-sm text-gray-500">{issue.id}</span>
                  <span
                    className={cn(
                      'px-2 py-0.5 text-xs font-medium rounded-full border',
                      getStatusColor(issue.status)
                    )}
                  >
                    {issue.status.replace('-', ' ').toUpperCase()}
                  </span>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <MoreVertical className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">{issue.title}</h1>

              {/* Priority Ranking System - Mutually Exclusive */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handlePriorityChange('high')}
                    className={cn(
                      'px-4 py-2 rounded-lg font-medium transition-all border-2',
                      issue.priority === 'high'
                        ? 'bg-red-100 text-red-800 border-red-300 shadow-sm'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-red-300'
                    )}
                  >
                    High
                  </button>
                  <button
                    onClick={() => handlePriorityChange('medium')}
                    className={cn(
                      'px-4 py-2 rounded-lg font-medium transition-all border-2',
                      issue.priority === 'medium'
                        ? 'bg-yellow-100 text-yellow-800 border-yellow-300 shadow-sm'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-yellow-300'
                    )}
                  >
                    Medium
                  </button>
                  <button
                    onClick={() => handlePriorityChange('low')}
                    className={cn(
                      'px-4 py-2 rounded-lg font-medium transition-all border-2',
                      issue.priority === 'low'
                        ? 'bg-blue-100 text-blue-800 border-blue-300 shadow-sm'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300'
                    )}
                  >
                    Low
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleAssignToMe}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>{issue.assignee ? 'Unassign' : 'Assign to Me'}</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Clock className="w-4 h-4" />
                  <span>Log Work</span>
                </button>
                <button className="hidden md:flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Tag className="w-4 h-4" />
                  <span>Add Label</span>
                </button>
              </div>
            </div>

            {/* Issue Description - Markdown Support */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Description</h2>
              <div className="prose max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {issue.description}
                </ReactMarkdown>
              </div>

              {/* Attachments */}
              {issue.attachments.length > 0 && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center space-x-2">
                    <Paperclip className="w-4 h-4" />
                    <span>Attachments ({issue.attachments.length})</span>
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {issue.attachments.map((attachment) => (
                      <a
                        key={attachment.id}
                        href={attachment.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-gray-200 rounded-lg overflow-hidden hover:border-blue-300 transition-colors"
                      >
                        {attachment.thumbnail && (
                          <img
                            src={attachment.thumbnail}
                            alt={attachment.name}
                            className="w-full h-32 object-cover"
                          />
                        )}
                        <div className="p-2">
                          <p className="text-xs text-gray-600 truncate">{attachment.name}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Comments Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                  <MessageSquare className="w-5 h-5" />
                  <span>Activity ({issue.comments.length})</span>
                </h2>
                
                {/* Sort Options */}
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSortBy('activity')}
                    className={cn(
                      'px-3 py-1 text-sm rounded-lg transition-colors',
                      sortBy === 'activity'
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    )}
                  >
                    Activity
                  </button>
                  <button
                    onClick={() => setSortBy('time')}
                    className={cn(
                      'px-3 py-1 text-sm rounded-lg transition-colors',
                      sortBy === 'time'
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    )}
                  >
                    Time
                  </button>
                </div>
              </div>

              {/* Add Comment */}
              <div className="mb-6">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment... (Markdown supported)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={3}
                />
                <div className="flex justify-end mt-2">
                  <button
                    onClick={handleAddComment}
                    disabled={!newComment.trim()}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Comment
                  </button>
                </div>
              </div>

              {/* Comment Thread */}
              <div className="space-y-6">
                {sortedComments.map((comment) => (
                  <div key={comment.id} className="flex space-x-3">
                    <Link to={`/member/${comment.author.username}`}>
                      <img
                        src={comment.author.avatar}
                        alt={comment.author.name}
                        className="w-10 h-10 rounded-full"
                      />
                    </Link>
                    <div className="flex-1">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Link
                            to={`/member/${comment.author.username}`}
                            className="font-semibold text-gray-900 hover:text-blue-600"
                          >
                            {comment.author.name}
                          </Link>
                          <span className="text-xs text-gray-500">{formatDate(comment.createdAt)}</span>
                        </div>
                        <p className="text-gray-700">{comment.content}</p>
                      </div>

                      {/* Nested Replies (Two-level) */}
                      {comment.replies.length > 0 && (
                        <div className="ml-6 mt-4 space-y-4">
                          {comment.replies.map((reply) => (
                            <div key={reply.id} className="flex space-x-3">
                              <Link to={`/member/${reply.author.username}`}>
                                <img
                                  src={reply.author.avatar}
                                  alt={reply.author.name}
                                  className="w-8 h-8 rounded-full"
                                />
                              </Link>
                              <div className="flex-1">
                                <div className="bg-gray-50 rounded-lg p-3">
                                  <div className="flex items-center space-x-2 mb-2">
                                    <Link
                                      to={`/member/${reply.author.username}`}
                                      className="font-semibold text-sm text-gray-900 hover:text-blue-600"
                                    >
                                      {reply.author.name}
                                    </Link>
                                    <span className="text-xs text-gray-500">{formatDate(reply.createdAt)}</span>
                                  </div>
                                  <p className="text-sm text-gray-700">{reply.content}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - 30% */}
          <div className="lg:col-span-4 space-y-6">
            {/* Issue Details */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Details</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Assignee</p>
                  {issue.assignee ? (
                    <Link
                      to={`/member/${issue.assignee.username}`}
                      className="flex items-center space-x-2 hover:text-blue-600"
                    >
                      <img
                        src={issue.assignee.avatar}
                        alt={issue.assignee.name}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-sm font-medium">{issue.assignee.name}</span>
                    </Link>
                  ) : (
                    <p className="text-sm text-gray-500">Unassigned</p>
                  )}
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">Reporter</p>
                  <Link
                    to={`/member/${issue.reporter.username}`}
                    className="flex items-center space-x-2 hover:text-blue-600"
                  >
                    <img
                      src={issue.reporter.avatar}
                      alt={issue.reporter.name}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="text-sm font-medium">{issue.reporter.name}</span>
                  </Link>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">Category</p>
                  <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                    {issue.category}
                  </span>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">Story Points</p>
                  <p className="text-sm font-medium text-gray-900">{issue.storyPoints} points</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">Created</p>
                  <p className="text-sm text-gray-900">{formatDate(issue.createdAt)}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">Updated</p>
                  <p className="text-sm text-gray-900">{formatDate(issue.updatedAt)}</p>
                </div>
              </div>
            </div>

            {/* Tags */}
            {issue.tags.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {issue.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Watchers */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Watchers ({issue.watchers.length})</h3>
              <div className="space-y-3">
                {issue.watchers.map((watcherId) => {
                  const watcher = mockUsers.find((u) => u.id === watcherId);
                  if (!watcher) return null;
                  return (
                    <Link
                      key={watcherId}
                      to={`/member/${watcher.username}`}
                      className="flex items-center space-x-2 hover:text-blue-600"
                    >
                      <img src={watcher.avatar} alt={watcher.name} className="w-6 h-6 rounded-full" />
                      <span className="text-sm">{watcher.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
