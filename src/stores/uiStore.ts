// ============================================================
// UI Store - Global UI state management
// ============================================================

import { create } from 'zustand'
import type { Workspace, FeedTab } from '@/types'
import { mockWorkspaces } from '@/data/mockData'

interface UIState {
  // Workspace
  currentWorkspace: Workspace
  workspaces: Workspace[]
  
  // Navigation
  isMobileMenuOpen: boolean
  isSearchExpanded: boolean
  searchQuery: string
  
  // Feed
  activeFeedTab: FeedTab
  
  // Issue Creator Modal
  isIssueCreatorOpen: boolean
  
  // Scroll
  showBackToTop: boolean
}

interface UIActions {
  // Workspace
  setCurrentWorkspace: (workspace: Workspace) => void
  
  // Navigation
  toggleMobileMenu: () => void
  setMobileMenuOpen: (isOpen: boolean) => void
  setSearchExpanded: (isExpanded: boolean) => void
  setSearchQuery: (query: string) => void
  
  // Feed
  setActiveFeedTab: (tab: FeedTab) => void
  
  // Issue Creator
  openIssueCreator: () => void
  closeIssueCreator: () => void
  
  // Scroll
  setShowBackToTop: (show: boolean) => void
}

type UIStore = UIState & UIActions

export const useUIStore = create<UIStore>((set) => ({
  // Initial state
  currentWorkspace: mockWorkspaces[0],
  workspaces: mockWorkspaces,
  isMobileMenuOpen: false,
  isSearchExpanded: false,
  searchQuery: '',
  activeFeedTab: 'team-updates',
  isIssueCreatorOpen: false,
  showBackToTop: false,

  // Actions
  setCurrentWorkspace: (workspace) => set({ currentWorkspace: workspace }),
  
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  setMobileMenuOpen: (isOpen) => set({ isMobileMenuOpen: isOpen }),
  
  setSearchExpanded: (isExpanded) => set({ isSearchExpanded: isExpanded }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setActiveFeedTab: (tab) => set({ activeFeedTab: tab }),
  
  openIssueCreator: () => set({ isIssueCreatorOpen: true }),
  closeIssueCreator: () => set({ isIssueCreatorOpen: false }),
  
  setShowBackToTop: (show) => set({ showBackToTop: show }),
}))
