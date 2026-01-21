# AgileNexus - Enterprise Scrum Management System

A professional-grade Agile project management tool designed for software engineering teams. AgileNexus enables product owners, scrum masters, and developers to manage product backlogs, track active sprints via Kanban boards, analyze team velocity, and maintain a centralized knowledge base for technical requirements and documentation.

![AgileNexus Dashboard](https://via.placeholder.com/800x400?text=AgileNexus+Dashboard)

## 🚀 Project Overview

AgileNexus is built with modern web technologies to provide a seamless Agile/Scrum workflow optimization experience. The platform focuses on:

- **Sprint Management**: Track active sprints with real-time progress visualization
- **Issue Tracking**: Comprehensive issue management with priority, status, and category organization
- **Team Collaboration**: Activity feeds, comments with nested threads, and team member profiles
- **Performance Analytics**: Velocity tracking, story point completion, and workload monitoring

## ✨ Key Features

### 1. Dashboard & Activity Feed
- Infinite scroll activity feed with three tabs: Team Updates, My Tasks, Mentions
- Real-time sprint statistics with progress tracking
- Team activity sidebar showing current member status

### 2. Issue Detail View
- Full Markdown support for technical specifications
- Issue history with Activity/Time sorting options
- Two-level nested comment threads
- Floating action bar for mobile status updates

### 3. Priority Interaction System
**Mutually Exclusive Priority Selector with Optimistic UI Updates**

The priority system uses a unique interaction pattern:
- Three priority levels: High (red), Medium (yellow), Low (blue)
- Selecting one priority automatically deselects others
- **Optimistic Update Flow**:
  1. User clicks a priority button
  2. UI immediately updates (before server response)
  3. API call happens in background
  4. If API fails, the UI reverts to previous state

```typescript
// Example: Optimistic update implementation
const handlePriorityChange = async (newPriority: Priority) => {
  const previousPriority = currentPriority
  
  // Optimistic update - immediate UI change
  setPriority(newPriority)
  
  try {
    await api.updatePriority(issueId, newPriority)
  } catch (error) {
    // Rollback on failure
    setPriority(previousPriority)
    showErrorToast('Failed to update priority')
  }
}
```

### 4. Board Feed Logic
The activity feed implements smart filtering and infinite scroll:
- **Tab Filtering**: Each tab shows relevant content
  - Team Updates: All team activity
  - My Tasks: Issues assigned to current user
  - Mentions: Comments mentioning current user
- **Virtualized Rendering**: Efficiently handles 1000+ items
- **Pull-to-Refresh**: Mobile-friendly refresh pattern

### 5. Search & Filter
- Global instant search with real-time results
- Advanced filters: Project, Sprint, Member, Priority
- Keyword highlighting in search results
- Sort by Priority or Recently Updated

### 6. Member Profiles
- Cover image and professional bio
- Performance statistics dashboard
- Content tabs: Assigned, Reported, Docs, Bookmarks, Following

## 📁 Project Architecture

```
src/
├── components/
│   ├── layout/          # MainLayout, TopNavbar, BottomNavbar
│   ├── shared/          # PrioritySelector, StatusBadge, UserAvatar
│   └── ui/              # shadcn/ui components (Button, Card, Dialog, etc.)
├── data/
│   └── mockData.ts      # Comprehensive mock data (Users, Issues, Sprints)
├── features/
│   ├── dashboard/       # Dashboard, FeedItem, SprintStats, TeamActivity
│   ├── issues/          # IssueDetail, IssueCard, IssueCreatorModal
│   ├── members/         # MemberProfile
│   └── search/          # SearchPage with filters
├── stores/
│   ├── issueStore.ts    # Zustand store for issue state
│   └── uiStore.ts       # Global UI state (modals, search, navigation)
├── types/
│   └── index.ts         # TypeScript type definitions
├── lib/
│   └── utils.ts         # Utility functions (cn, formatRelativeTime, etc.)
├── App.tsx              # Route definitions
└── main.tsx             # Application entry point
```

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 18 |
| Language | TypeScript (strict mode) |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Components | shadcn/ui + Radix UI |
| Icons | Lucide React |
| State Management | Zustand |
| Data Fetching | TanStack Query |
| Routing | React Router v6 |
| Markdown | react-markdown |

## 📱 Responsive Design

### Mobile (< 768px)
- Bottom navigation bar (Home, Board, Notifications, Profile)
- Hamburger menu for additional options
- Simplified action bar with icon-only status updates
- Single-column layout for optimal readability

### Desktop (> 1024px)
- Fixed width container (~1200px)
- Two-column layout (70% main workspace / 30% sidebar)
- Full navigation bar with workspace switcher
- Floating "Back to Top" button

## 🚦 Getting Started

### Prerequisites

- **Node.js**: Version 18 or higher
- **pnpm**: Package manager (recommended)

To install pnpm:
```bash
npm install -g pnpm
```

### Quick Start (Windows)

Simply run the startup script:

```bash
start.bat
```

This will:
1. Install all dependencies
2. Start the development server
3. Open your browser to http://localhost:5173

### Manual Setup

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## 📊 Mock Data Structure

The application includes comprehensive mock data:

- **Users**: 5 team members with roles (Lead Developer, Product Manager, QA Engineer, Scrum Master, Developer)
- **Issues**: 12 tickets across categories (Frontend, Backend, DevOps, QA)
- **Comments**: 3-5 per issue with two-level nested replies
- **Sprints**: Active and completed sprints with progress tracking
- **Activity Feed**: 10+ feed items demonstrating various activity types

### Type Definitions

All data structures are strictly typed:

```typescript
interface Issue {
  id: string
  key: string
  title: string
  description: string
  status: 'todo' | 'in-progress' | 'done'
  priority: 'high' | 'medium' | 'low'
  category: 'frontend' | 'backend' | 'devops' | 'qa'
  storyPoints: number
  assignee: User | null
  reporter: User
  comments: Comment[]
  history: IssueActivity[]
  // ...
}
```

## ✅ Success Criteria Checklist

- [x] Active Sprint/Feed tab switching updates UI without full reload
- [x] "Read More" on long descriptions expands with smooth CSS transitions
- [x] Priority state updates instantly before "server" acknowledgment
- [x] Desktop layout centered at 1200px; Mobile shows bottom-nav icons
- [x] Global search bar provides instant results as user types

## 🎨 Design Principles

- **Enterprise-Clean Aesthetic**: Professional look suitable for business environments
- **High-Density Information Display**: Maximum data visibility without clutter
- **Clear Visual Hierarchy**: Priority indicators, status badges, and category colors
- **Consistent Spacing**: 4px base unit system with Tailwind utilities
- **Accessible Colors**: Sufficient contrast ratios for readability

## 📝 Code Standards

- Clean, intuitive naming conventions (`IssueCard`, `SprintStore`, `useTaskAssignment`)
- Comments explaining complex logic (optimistic updates, infinite scroll)
- Feature-based folder structure for scalability
- No `any` types - strict TypeScript enforcement
- Modular, reusable components

## 🔧 Development

### Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Run ESLint |

### Environment Requirements

- Node.js 18+
- Modern browser (Chrome, Firefox, Safari, Edge)

## 📄 License

MIT License - feel free to use this project as a starting point for your own Agile management tools.

---

Built with ❤️ for Agile teams everywhere.
