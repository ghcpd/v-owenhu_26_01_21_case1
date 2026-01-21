// ============================================================
// Issue Store - Zustand state management for issues
// Handles priority updates with optimistic UI
// ============================================================

import { create } from 'zustand'
import type { Issue, Priority, IssueStatus } from '@/types'
import { mockIssues } from '@/data/mockData'

interface IssueState {
  issues: Issue[]
  selectedIssueId: string | null
  isLoading: boolean
  error: string | null
}

interface IssueActions {
  // Fetch operations
  getIssueById: (id: string) => Issue | undefined
  getIssuesByStatus: (status: IssueStatus) => Issue[]
  getIssuesByAssignee: (userId: string) => Issue[]
  
  // Mutations with optimistic updates
  updatePriority: (issueId: string, priority: Priority) => Promise<void>
  updateStatus: (issueId: string, status: IssueStatus) => Promise<void>
  assignIssue: (issueId: string, assigneeId: string | null) => Promise<void>
  
  // Selection
  setSelectedIssue: (issueId: string | null) => void
  
  // Issue creation
  createIssue: (issue: Omit<Issue, 'id' | 'key' | 'createdAt' | 'updatedAt' | 'history' | 'comments'>) => Promise<Issue>
}

type IssueStore = IssueState & IssueActions

/**
 * Simulates an API call with a delay
 * In production, this would be replaced with actual API calls
 */
const simulateApiCall = <T>(data: T, delay = 500, shouldFail = false): Promise<T> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('API call failed'))
      } else {
        resolve(data)
      }
    }, delay)
  })
}

export const useIssueStore = create<IssueStore>((set, get) => ({
  // Initial state - load from mock data
  issues: mockIssues,
  selectedIssueId: null,
  isLoading: false,
  error: null,

  // Get a single issue by ID
  getIssueById: (id: string) => {
    return get().issues.find(issue => issue.id === id)
  },

  // Get issues filtered by status
  getIssuesByStatus: (status: IssueStatus) => {
    return get().issues.filter(issue => issue.status === status)
  },

  // Get issues assigned to a specific user
  getIssuesByAssignee: (userId: string) => {
    return get().issues.filter(issue => issue.assigneeId === userId)
  },

  /**
   * Update issue priority with optimistic UI update
   * 
   * Flow:
   * 1. Store current state for potential rollback
   * 2. Immediately update UI (optimistic)
   * 3. Make API call in background
   * 4. If API fails, rollback to previous state
   */
  updatePriority: async (issueId: string, priority: Priority) => {
    const previousIssues = get().issues
    const issue = previousIssues.find(i => i.id === issueId)
    
    if (!issue) return

    // Optimistic update - immediately reflect in UI
    set({
      issues: previousIssues.map(i =>
        i.id === issueId
          ? { ...i, priority, updatedAt: new Date() }
          : i
      ),
    })

    try {
      // Simulate API call
      await simulateApiCall({ issueId, priority })
      // API succeeded, optimistic update remains
    } catch {
      // API failed - rollback to previous state
      set({ issues: previousIssues, error: 'Failed to update priority' })
      // In production, show toast notification here
      console.error('Failed to update priority, reverting...')
    }
  },

  // Update issue status
  updateStatus: async (issueId: string, status: IssueStatus) => {
    const previousIssues = get().issues

    // Optimistic update
    set({
      issues: previousIssues.map(i =>
        i.id === issueId
          ? { ...i, status, updatedAt: new Date() }
          : i
      ),
    })

    try {
      await simulateApiCall({ issueId, status })
    } catch {
      set({ issues: previousIssues, error: 'Failed to update status' })
    }
  },

  // Assign issue to a user
  assignIssue: async (issueId: string, assigneeId: string | null) => {
    const previousIssues = get().issues

    set({
      issues: previousIssues.map(i =>
        i.id === issueId
          ? { ...i, assigneeId, updatedAt: new Date() }
          : i
      ),
    })

    try {
      await simulateApiCall({ issueId, assigneeId })
    } catch {
      set({ issues: previousIssues, error: 'Failed to assign issue' })
    }
  },

  // Set selected issue for detail view
  setSelectedIssue: (issueId: string | null) => {
    set({ selectedIssueId: issueId })
  },

  // Create a new issue
  createIssue: async (issueData) => {
    const issues = get().issues
    const projectKey = 'CORE' // Default project key
    const issueNumber = issues.length + 100

    const newIssue: Issue = {
      ...issueData,
      id: `issue-${Date.now()}`,
      key: `${projectKey}-${issueNumber}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      history: [],
      comments: [],
    }

    set({ issues: [...issues, newIssue] })

    try {
      await simulateApiCall(newIssue)
      return newIssue
    } catch {
      // Rollback on failure
      set({ issues, error: 'Failed to create issue' })
      throw new Error('Failed to create issue')
    }
  },
}))
