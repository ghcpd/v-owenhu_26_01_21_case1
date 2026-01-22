import { create } from 'zustand';
import type { Issue, Priority } from '@/types';
import { mockIssues } from '@/data/mockData';

interface IssueStore {
  issues: Issue[];
  updateIssuePriority: (issueId: string, priority: Priority) => void;
  updateIssueStatus: (issueId: string, status: 'todo' | 'in-progress' | 'done') => void;
  assignIssueToMe: (issueId: string, userId: string) => void;
  addComment: (issueId: string, comment: string, userId: string) => void;
  getIssueById: (issueId: string) => Issue | undefined;
}

// Zustand store for managing issue state with optimistic updates
export const useIssueStore = create<IssueStore>((set, get) => ({
  issues: mockIssues,

  // Optimistic UI update for priority changes
  // This updates the UI immediately before "server" acknowledgment
  updateIssuePriority: (issueId: string, priority: Priority) => {
    set((state) => ({
      issues: state.issues.map((issue) =>
        issue.id === issueId
          ? { ...issue, priority, updatedAt: new Date() }
          : issue
      ),
    }));

    // Simulate API call with delay
    setTimeout(() => {
      console.log(`Priority updated for ${issueId} to ${priority}`);
    }, 500);
  },

  updateIssueStatus: (issueId: string, status: 'todo' | 'in-progress' | 'done') => {
    set((state) => ({
      issues: state.issues.map((issue) =>
        issue.id === issueId
          ? { ...issue, status, updatedAt: new Date() }
          : issue
      ),
    }));
  },

  assignIssueToMe: (issueId: string, userId: string) => {
    set((state) => ({
      issues: state.issues.map((issue) => {
        if (issue.id === issueId) {
          const user = issue.assignee?.id === userId ? null : { id: userId } as Issue['assignee'];
          return { ...issue, assignee: user, updatedAt: new Date() };
        }
        return issue;
      }),
    }));
  },

  addComment: (issueId: string, content: string, userId: string) => {
    // This would normally call an API
    console.log(`Comment added to ${issueId}: ${content}`);
  },

  getIssueById: (issueId: string) => {
    return get().issues.find((issue) => issue.id === issueId);
  },
}));
