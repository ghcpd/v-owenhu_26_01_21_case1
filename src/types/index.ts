// ============================================================
// AgileNexus Type Definitions
// Strictly typed data structures for the Scrum Management System
// ============================================================

/**
 * Priority levels for issues - mutually exclusive
 */
export type Priority = 'high' | 'medium' | 'low'

/**
 * Issue status in the Kanban workflow
 */
export type IssueStatus = 'todo' | 'in-progress' | 'done'

/**
 * Category of the issue for filtering
 */
export type IssueCategory = 'frontend' | 'backend' | 'devops' | 'qa'

/**
 * User roles in the Agile team
 */
export type UserRole = 'lead-developer' | 'product-manager' | 'qa-engineer' | 'scrum-master' | 'developer'

/**
 * Feed tab types for the dashboard
 */
export type FeedTab = 'team-updates' | 'my-tasks' | 'mentions'

/**
 * Activity types for the feed
 */
export type ActivityType = 
  | 'issue-created'
  | 'issue-updated'
  | 'comment-added'
  | 'status-changed'
  | 'priority-changed'
  | 'assigned'
  | 'mentioned'

/**
 * User profile interface
 */
export interface User {
  id: string
  username: string
  displayName: string
  email: string
  avatarUrl: string
  coverUrl: string
  role: UserRole
  bio: string
  stats: UserStats
  createdAt: Date
}

/**
 * User performance statistics
 */
export interface UserStats {
  storyPointsCompleted: number
  velocity: number
  currentWorkload: number
  issuesResolved: number
  documentsWritten: number
}

/**
 * Comment on an issue with nested replies
 */
export interface Comment {
  id: string
  issueId: string
  authorId: string
  author: User
  content: string
  createdAt: Date
  updatedAt: Date
  replies: Comment[]
}

/**
 * Issue/Ticket in the backlog
 */
export interface Issue {
  id: string
  key: string
  title: string
  description: string
  status: IssueStatus
  priority: Priority
  category: IssueCategory
  storyPoints: number
  assigneeId: string | null
  assignee: User | null
  reporterId: string
  reporter: User
  sprintId: string | null
  projectId: string
  attachments: Attachment[]
  comments: Comment[]
  history: IssueActivity[]
  createdAt: Date
  updatedAt: Date
}

/**
 * Attachment on an issue
 */
export interface Attachment {
  id: string
  name: string
  url: string
  thumbnailUrl: string | null
  type: 'image' | 'document' | 'other'
  size: number
}

/**
 * Activity history entry for an issue
 */
export interface IssueActivity {
  id: string
  issueId: string
  userId: string
  user: User
  type: ActivityType
  description: string
  oldValue: string | null
  newValue: string | null
  createdAt: Date
}

/**
 * Sprint definition
 */
export interface Sprint {
  id: string
  name: string
  projectId: string
  startDate: Date
  endDate: Date
  goal: string
  status: 'planned' | 'active' | 'completed'
  totalPoints: number
  completedPoints: number
}

/**
 * Project definition
 */
export interface Project {
  id: string
  name: string
  key: string
  description: string
  leadId: string
}

/**
 * Workspace for multi-tenant support
 */
export interface Workspace {
  id: string
  name: string
  slug: string
  logoUrl: string
}

/**
 * Feed item for the dashboard activity stream
 */
export interface FeedItem {
  id: string
  type: ActivityType
  issue: Issue
  user: User
  content: string
  timestamp: Date
  isRead: boolean
}

/**
 * Search result with match highlighting info
 */
export interface SearchResult {
  issue: Issue
  matchedFields: ('title' | 'description')[]
  relevanceScore: number
}

/**
 * Filter options for search
 */
export interface SearchFilters {
  projectId: string | null
  sprintId: string | null
  memberId: string | null
  priority: Priority | null
}

/**
 * Sort options for search results
 */
export type SearchSort = 'priority' | 'recently-updated'
