# AgileNexus - Enterprise Scrum Management System

![AgileNexus](https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&h=400&fit=crop)

A professional-grade Agile project management tool designed for software engineering teams. AgileNexus empowers product owners, scrum masters, and developers to manage product backlogs, track active sprints via Kanban boards, analyze team velocity, and maintain a centralized knowledge base for technical requirements and documentation.

## 🎯 Project Overview

AgileNexus is built to optimize Agile/Scrum workflows by providing:

- **Real-time Collaboration**: Track team activity and updates in real-time
- **Intelligent Task Management**: Manage issues with rich text support, priority ranking, and status tracking
- **Advanced Search**: Find issues quickly with powerful filtering and keyword highlighting
- **Team Analytics**: Monitor sprint velocity, story points, and team performance
- **Knowledge Base**: Centralized documentation for technical specs and best practices

## ✨ Key Features

### 1. Feed / Dashboard Homepage (`/`)
- **Infinite Scroll Activity Feed**: Seamlessly loads more activities as you scroll
- **Tab System**: Switch between Team Updates, My Tasks, and Mentions without page reload
- **Rich Issue Cards**: Display titles, descriptions, priority indicators, attachments, and comment counts
- **Sprint Progress Widget**: Real-time visualization of current sprint completion
- **Team Activity Sidebar**: Monitor team member velocity and workload

### 2. Issue Detail Page (`/issue/:id`)
- **Mutually Exclusive Priority Ranking**: High/Medium/Low buttons with optimistic UI updates
  - Selecting one priority automatically deselects others
  - UI updates instantly before server acknowledgment
  - Visual feedback with color-coded buttons and smooth transitions
- **Status Management**: Quick action buttons (Assign to Me, Log Work, Change Status)
- **Rich Text Support**: Full Markdown rendering for technical specifications and acceptance criteria
- **Nested Comment Threads**: Two-level discussion threads with timestamps
- **Floating Action Bar**: Mobile-optimized quick actions (Start Progress, Mark Done)
- **Sortable History**: View activity by Activity or Time

### 3. Search & Filter Page (`/search?q=keyword`)
- **Advanced Filters**: Filter by Project, Sprint, Team Member, and Priority
- **Multiple Sort Options**: High Priority, Recently Updated, Oldest First, Story Points
- **Keyword Highlighting**: Matched keywords are highlighted in yellow in search results
- **Real-time Results**: Instant filtering as you adjust search parameters
- **Mobile-Responsive Filters**: Collapsible filter panel for mobile devices

### 4. Team Member Profile Page (`/member/:username`)
- **Professional Profile Header**: Cover image, avatar, bio, and contact information
- **Performance Statistics**: Story points completed, velocity metrics, current workload
- **Content Tabs**:
  - Assigned Tasks: All issues assigned to the member
  - Reported Issues: Issues created by the member
  - Documentation Articles: Technical docs authored
  - Bookmarked Tickets: Watched/bookmarked issues
  - Team Following: Team members being followed

### 5. Global Functionality
- **Sticky Top Navbar**: Always accessible navigation with workspace switcher
- **Expandable Global Search**: Search bar expands on focus with smooth animations
- **Workspace Switcher**: Dropdown to switch between different project workspaces
- **Bottom Navigation (Mobile)**: Icon-only navigation bar for mobile devices
- **Back to Top Button**: Floating button on desktop (appears after scrolling 300px)
- **Responsive Design**: Optimized layouts for mobile (< 768px) and desktop (> 1024px)

## 🏗️ Architecture

### Feature-Based Folder Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Top navigation bar with search
│   ├── BottomNav.tsx   # Mobile bottom navigation
│   └── BackToTop.tsx   # Floating back-to-top button
├── pages/              # Route-based page components
│   ├── Dashboard.tsx   # Feed/Dashboard homepage
│   ├── IssueDetail.tsx # Issue detail with priority system
│   ├── SearchPage.tsx  # Search and filter interface
│   └── MemberProfile.tsx # Team member profile
├── store/              # State management (Zustand)
│   └── issueStore.ts   # Issue state with optimistic updates
├── data/               # Mock data
│   └── mockData.ts     # Issues, users, sprints, activities
├── types/              # TypeScript definitions
│   └── index.ts        # Strict type definitions
├── lib/                # Utility functions
│   └── utils.ts        # Helpers for formatting and styling
├── App.tsx             # Main app component with routing
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Version 18 or higher
- **pnpm**: Package manager (faster than npm/yarn)

To install pnpm globally:
```bash
npm install -g pnpm
```

### Installation and Startup

#### Option 1: Using start.bat (Windows - Recommended)

Simply double-click the `start.bat` file in the project root. This will:
1. Install all dependencies via pnpm
2. Start the development server
3. Automatically open your browser at `http://localhost:5173`

#### Option 2: Manual Setup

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

The application will be available at `http://localhost:5173`

## 🛠️ Technical Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI framework with hooks and concurrent features |
| **TypeScript** | Type safety with strict mode enabled |
| **Vite** | Lightning-fast build tool and dev server |
| **Tailwind CSS** | Utility-first CSS framework |
| **Lucide React** | Beautiful, consistent icon set |
| **Zustand** | Lightweight state management |
| **React Router** | Client-side routing |
| **React Markdown** | Markdown rendering with GitHub Flavored Markdown |
| **pnpm** | Fast, disk-efficient package manager |

## 🎨 Design Philosophy

AgileNexus follows an **Enterprise-Clean** aesthetic:

- **High Information Density**: Maximum productivity with minimal clutter
- **Clear Visual Hierarchy**: Important information stands out
- **Consistent Spacing**: 4px/8px/16px/24px grid system
- **Professional Color Palette**: Blue primary, semantic status colors
- **Responsive First**: Mobile-optimized with desktop enhancements
- **Smooth Interactions**: CSS transitions and optimistic UI updates

## 🔑 Key Implementation Details

### Optimistic UI Updates (Priority System)

The priority ranking system demonstrates advanced UX patterns:

```typescript
// Mutually exclusive priority selection with optimistic update
const handlePriorityChange = (priority: Priority): void => {
  updateIssuePriority(issue.id, priority);
  // UI updates immediately, server call happens in background
};
```

When a user clicks a priority button:
1. The UI updates instantly (optimistic update)
2. The new priority is visually highlighted
3. Other priority buttons are automatically deselected
4. A simulated API call happens in the background
5. No loading spinners or blocking - seamless experience

### Infinite Scroll Implementation

The dashboard feed uses Intersection Observer for efficient infinite scrolling:

```typescript
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && hasMore && !isLoading) {
        loadMoreActivities();
      }
    },
    { threshold: 0.1 }
  );
  // Observer automatically loads more when scroll nears bottom
}, [isLoading, hasMore]);
```

### Keyword Highlighting

Search results highlight matched keywords using regex replacement:

```typescript
export function highlightKeyword(text: string, keyword: string): string {
  const regex = new RegExp(`(${keyword})`, 'gi');
  return text.replace(regex, '<mark class="bg-yellow-200 px-1 rounded">$1</mark>');
}
```

## 📱 Responsive Breakpoints

| Device | Breakpoint | Layout Changes |
|--------|-----------|----------------|
| Mobile | < 768px | Bottom nav, single column, hamburger menu |
| Tablet | 768px - 1024px | Collapsible sidebar, two-column where appropriate |
| Desktop | > 1024px | Fixed 1200px container, 70/30 split layouts, floating back-to-top |

## 🧪 Mock Data

The application includes comprehensive mock data:

- **10 Issues**: Covering Frontend, Backend, DevOps, and QA categories
- **5 Users**: With different roles (Lead Developer, Product Manager, QA Engineer, etc.)
- **1 Active Sprint**: With velocity tracking and completion metrics
- **8 Activities**: Demonstrating various action types (created, updated, commented, etc.)
- **Nested Comments**: Two-level comment threads with 3-5 comments per issue
- **Documentation Articles**: Sample technical documentation

All data is strictly typed with TypeScript interfaces.

## 🎯 Success Criteria

✅ **Tab Switching**: Active Sprint/Feed tab updates UI without full page reload  
✅ **Read More Expansion**: Long descriptions expand with smooth CSS transitions  
✅ **Optimistic Priority Updates**: Priority state updates instantly before server acknowledgment  
✅ **Responsive Layout**: Desktop centered at 1200px, mobile shows bottom navigation  
✅ **Global Search**: Search bar provides instant results with keyword highlighting  
✅ **Infinite Scroll**: Activity feed loads more items automatically  
✅ **Markdown Support**: Issue descriptions render GitHub Flavored Markdown  
✅ **Mutually Exclusive Priority**: Only one priority can be selected at a time  

## 📝 Code Quality

- **No Implicit Any**: TypeScript strict mode with explicit typing
- **Clean Component Structure**: Functional components with clear separation of concerns
- **Intuitive Naming**: Components and functions use descriptive, self-documenting names
- **Commented Logic**: Complex implementations (optimistic updates, infinite scroll) include explanatory comments
- **Consistent Formatting**: Prettier-compatible code style

## 🔮 Future Enhancements

Potential features for future sprints:

- Real backend API integration with REST/GraphQL
- WebSocket support for real-time updates
- Drag-and-drop Kanban board
- Advanced analytics dashboards with Chart.js
- Dark mode theme switcher
- Email notifications
- File upload for attachments
- Sprint planning poker
- Burndown charts

## 📄 License

This is a sample project for demonstration purposes.

## 👥 Credits

Built with ❤️ as an Enterprise Scrum Management System demo.

---

**Ready to transform your Agile workflow?** Run `start.bat` and experience AgileNexus today!
