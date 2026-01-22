import type { User, Issue, Sprint, Project, Activity, Comment, DocumentationArticle } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'user-1',
    username: 'sarah.chen',
    name: 'Sarah Chen',
    email: 'sarah.chen@agilenexus.com',
    role: 'Lead Developer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    bio: 'Full-stack architect with 10+ years experience in enterprise systems. Passionate about clean code and scalable architectures.',
    coverImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=300&fit=crop',
    stats: {
      storyPointsCompleted: 156,
      velocity: 32,
      currentWorkload: 21,
    },
    following: ['user-2', 'user-3'],
  },
  {
    id: 'user-2',
    username: 'james.wilson',
    name: 'James Wilson',
    email: 'james.wilson@agilenexus.com',
    role: 'Product Manager',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    bio: 'Product strategist focused on delivering value. I bridge the gap between business needs and technical solutions.',
    coverImage: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&h=300&fit=crop',
    stats: {
      storyPointsCompleted: 0,
      velocity: 0,
      currentWorkload: 15,
    },
    following: ['user-1', 'user-4'],
  },
  {
    id: 'user-3',
    username: 'maria.garcia',
    name: 'Maria Garcia',
    email: 'maria.garcia@agilenexus.com',
    role: 'QA Engineer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
    bio: 'Quality advocate with expertise in test automation and performance testing. Breaking things so users don\'t have to.',
    coverImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&h=300&fit=crop',
    stats: {
      storyPointsCompleted: 98,
      velocity: 28,
      currentWorkload: 18,
    },
    following: ['user-1', 'user-5'],
  },
  {
    id: 'user-4',
    username: 'david.kim',
    name: 'David Kim',
    email: 'david.kim@agilenexus.com',
    role: 'DevOps Engineer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    bio: 'Infrastructure automation specialist. Making deployments boring since 2015. Kubernetes, Docker, and CI/CD are my tools.',
    coverImage: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=300&fit=crop',
    stats: {
      storyPointsCompleted: 112,
      velocity: 25,
      currentWorkload: 12,
    },
    following: ['user-1', 'user-2'],
  },
  {
    id: 'user-5',
    username: 'emily.johnson',
    name: 'Emily Johnson',
    email: 'emily.johnson@agilenexus.com',
    role: 'Senior Developer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    bio: 'Frontend specialist with a keen eye for UX. React, TypeScript, and modern web technologies are my playground.',
    coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=300&fit=crop',
    stats: {
      storyPointsCompleted: 134,
      velocity: 30,
      currentWorkload: 19,
    },
    following: ['user-1', 'user-3'],
  },
];

// Mock Projects
export const mockProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'AgileNexus Platform',
    key: 'ANP',
    description: 'Core platform development for the AgileNexus enterprise solution',
    team: ['user-1', 'user-2', 'user-3', 'user-4', 'user-5'],
  },
];

// Mock Sprints
export const mockSprints: Sprint[] = [
  {
    id: 'sprint-1',
    name: 'Sprint 24 - Q1 Platform Enhancement',
    startDate: new Date('2026-01-06'),
    endDate: new Date('2026-01-20'),
    goal: 'Enhance user authentication and implement real-time collaboration features',
    status: 'active',
    teamVelocity: 115,
    completedPoints: 67,
    totalPoints: 115,
  },
];

// Helper function to create nested comments
const createComment = (
  id: string,
  authorId: string,
  content: string,
  createdAt: Date,
  replies: Comment[] = []
): Comment => ({
  id,
  author: mockUsers.find((u) => u.id === authorId)!,
  content,
  createdAt,
  replies,
});

// Mock Issues with detailed comments
export const mockIssues: Issue[] = [
  {
    id: 'ANP-101',
    title: 'Implement OAuth 2.0 Authentication Flow',
    description: `## Overview
Implement a secure OAuth 2.0 authentication flow to support third-party integrations with Google, GitHub, and Microsoft accounts.

## Acceptance Criteria
- [ ] Support Google OAuth integration
- [ ] Support GitHub OAuth integration
- [ ] Support Microsoft OAuth integration
- [ ] Implement token refresh mechanism
- [ ] Add logout functionality
- [ ] Store tokens securely in HTTP-only cookies

## Technical Notes
Use the \`passport\` library with appropriate strategies. Ensure PKCE flow for enhanced security.`,
    status: 'in-progress',
    priority: 'high',
    category: 'Backend',
    assignee: mockUsers[0],
    reporter: mockUsers[1],
    storyPoints: 13,
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    createdAt: new Date('2026-01-08'),
    updatedAt: new Date('2026-01-20'),
    attachments: [
      {
        id: 'att-1',
        name: 'oauth-flow-diagram.png',
        url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
        type: 'image',
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=200',
      },
    ],
    watchers: ['user-1', 'user-2', 'user-4'],
    tags: ['authentication', 'security', 'oauth'],
    comments: [
      createComment(
        'c-1',
        'user-2',
        'Let\'s prioritize Google and GitHub first, we can add Microsoft in the next sprint.',
        new Date('2026-01-09T10:30:00'),
        [
          createComment(
            'c-1-1',
            'user-1',
            'Agreed. I\'ll start with Google OAuth today.',
            new Date('2026-01-09T11:00:00')
          ),
        ]
      ),
      createComment(
        'c-2',
        'user-4',
        'Make sure to implement rate limiting on the OAuth endpoints to prevent abuse.',
        new Date('2026-01-10T14:20:00')
      ),
      createComment(
        'c-3',
        'user-1',
        'Google OAuth integration is complete and tested. Moving to GitHub next.',
        new Date('2026-01-15T16:45:00'),
        [
          createComment(
            'c-3-1',
            'user-2',
            'Excellent progress! Can you document the setup steps in the wiki?',
            new Date('2026-01-15T17:00:00')
          ),
        ]
      ),
    ],
  },
  {
    id: 'ANP-102',
    title: 'Design and Implement Kanban Board Component',
    description: `## Overview
Create a drag-and-drop Kanban board component for sprint planning and task management.

## Requirements
- Support for To Do, In Progress, and Done columns
- Drag and drop between columns
- Real-time updates when team members move cards
- Filtering by assignee and priority
- Card quick actions (assign, change priority, add comment)

## Design Reference
Follow the Material Design guidelines for card components with our enterprise theme.`,
    status: 'in-progress',
    priority: 'high',
    category: 'Frontend',
    assignee: mockUsers[4],
    reporter: mockUsers[1],
    storyPoints: 8,
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    createdAt: new Date('2026-01-07'),
    updatedAt: new Date('2026-01-19'),
    attachments: [
      {
        id: 'att-2',
        name: 'kanban-mockup.fig',
        url: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800',
        type: 'image',
        thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=200',
      },
    ],
    watchers: ['user-1', 'user-5'],
    tags: ['ui', 'kanban', 'react'],
    comments: [
      createComment(
        'c-4',
        'user-5',
        'I\'m using @dnd-kit/core for the drag and drop functionality. Much lighter than react-beautiful-dnd.',
        new Date('2026-01-12T09:15:00')
      ),
      createComment(
        'c-5',
        'user-1',
        'Good choice. Make sure to add keyboard navigation for accessibility.',
        new Date('2026-01-12T10:00:00'),
        [
          createComment(
            'c-5-1',
            'user-5',
            'Will do! Adding ARIA labels and keyboard shortcuts.',
            new Date('2026-01-12T10:30:00')
          ),
        ]
      ),
      createComment(
        'c-6',
        'user-3',
        'I\'ll need to test this thoroughly on mobile devices. Can you deploy to staging by Friday?',
        new Date('2026-01-17T13:45:00')
      ),
    ],
  },
  {
    id: 'ANP-103',
    title: 'Set Up CI/CD Pipeline with GitHub Actions',
    description: `## Overview
Configure automated CI/CD pipeline for the AgileNexus platform using GitHub Actions.

## Pipeline Stages
1. **Build**: Compile TypeScript, run linters
2. **Test**: Run unit and integration tests
3. **Security Scan**: Run dependency vulnerability checks
4. **Deploy to Staging**: Auto-deploy on merge to develop
5. **Deploy to Production**: Manual approval required

## Requirements
- Pipeline should complete in under 10 minutes
- Slack notifications on failure
- Artifact storage for build outputs`,
    status: 'done',
    priority: 'high',
    category: 'DevOps',
    assignee: mockUsers[3],
    reporter: mockUsers[1],
    storyPoints: 5,
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    createdAt: new Date('2026-01-06'),
    updatedAt: new Date('2026-01-14'),
    attachments: [],
    watchers: ['user-1', 'user-4'],
    tags: ['cicd', 'automation', 'github-actions'],
    comments: [
      createComment(
        'c-7',
        'user-4',
        'Pipeline is configured and running successfully. Average execution time is 7 minutes.',
        new Date('2026-01-13T11:00:00')
      ),
      createComment(
        'c-8',
        'user-1',
        'Awesome work! This will save us so much time.',
        new Date('2026-01-13T11:30:00')
      ),
      createComment(
        'c-9',
        'user-2',
        'Can we add a step to automatically update the changelog?',
        new Date('2026-01-14T09:00:00'),
        [
          createComment(
            'c-9-1',
            'user-4',
            'Good idea. I\'ll create a follow-up ticket for that.',
            new Date('2026-01-14T09:15:00')
          ),
        ]
      ),
    ],
  },
  {
    id: 'ANP-104',
    title: 'Implement Real-Time WebSocket Notifications',
    description: `## Overview
Add real-time notification system using WebSockets to notify users of task updates, mentions, and comments.

## Technical Approach
- Use Socket.IO for WebSocket connections
- Implement connection pooling and auto-reconnect
- Add notification badge in navbar
- Support notification preferences per user

## Notification Types
1. Task assigned
2. Mentioned in comment
3. Task status changed
4. Comment on watched issue`,
    status: 'in-progress',
    priority: 'medium',
    category: 'Backend',
    assignee: mockUsers[0],
    reporter: mockUsers[1],
    storyPoints: 8,
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    createdAt: new Date('2026-01-10'),
    updatedAt: new Date('2026-01-20'),
    attachments: [],
    watchers: ['user-1', 'user-5'],
    tags: ['websockets', 'real-time', 'notifications'],
    comments: [
      createComment(
        'c-10',
        'user-1',
        'Socket.IO server is set up. Working on the client-side integration now.',
        new Date('2026-01-18T14:00:00')
      ),
      createComment(
        'c-11',
        'user-5',
        'I can help with the frontend notification component if needed.',
        new Date('2026-01-18T15:30:00')
      ),
    ],
  },
  {
    id: 'ANP-105',
    title: 'Add E2E Testing with Playwright',
    description: `## Overview
Set up end-to-end testing framework using Playwright to ensure critical user flows work correctly.

## Test Scenarios
- User login and authentication
- Create and update issues
- Drag and drop on Kanban board
- Search and filter functionality
- Sprint planning workflow

## Requirements
- Tests should run in CI pipeline
- Generate HTML test reports
- Capture screenshots on failure`,
    status: 'todo',
    priority: 'medium',
    category: 'QA',
    assignee: mockUsers[2],
    reporter: mockUsers[2],
    storyPoints: 5,
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    createdAt: new Date('2026-01-11'),
    updatedAt: new Date('2026-01-18'),
    attachments: [],
    watchers: ['user-1', 'user-3'],
    tags: ['testing', 'e2e', 'playwright'],
    comments: [
      createComment(
        'c-12',
        'user-3',
        'I\'ve created a basic test structure. Will start implementing the test scenarios tomorrow.',
        new Date('2026-01-18T16:00:00')
      ),
    ],
  },
  {
    id: 'ANP-106',
    title: 'Optimize Database Queries for Dashboard',
    description: `## Overview
Dashboard is loading slowly due to inefficient database queries. Need to optimize N+1 queries and add proper indexing.

## Issues Identified
- Activity feed loads all related issues without pagination
- No database indexes on frequently queried columns
- Multiple round trips to fetch user data

## Proposed Solutions
- Implement pagination for activity feed (20 items per page)
- Add composite indexes on (status, priority, assignee)
- Use database joins to fetch related data in single query`,
    status: 'todo',
    priority: 'high',
    category: 'Backend',
    assignee: null,
    reporter: mockUsers[0],
    storyPoints: 3,
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    createdAt: new Date('2026-01-15'),
    updatedAt: new Date('2026-01-15'),
    attachments: [],
    watchers: ['user-1'],
    tags: ['performance', 'database', 'optimization'],
    comments: [],
  },
  {
    id: 'ANP-107',
    title: 'Implement Advanced Search with Elasticsearch',
    description: `## Overview
Current search is basic SQL LIKE queries. Implement Elasticsearch for fast, full-text search with advanced filtering.

## Features
- Full-text search across issues, comments, and documentation
- Fuzzy matching for typos
- Search suggestions (autocomplete)
- Faceted filtering (by project, sprint, assignee, priority)
- Keyword highlighting in results

## Tech Stack
- Elasticsearch 8.x
- Index issues, comments, and docs in real-time
- Implement search analytics`,
    status: 'todo',
    priority: 'medium',
    category: 'Backend',
    assignee: null,
    reporter: mockUsers[1],
    storyPoints: 13,
    sprintId: null,
    projectId: 'proj-1',
    createdAt: new Date('2026-01-16'),
    updatedAt: new Date('2026-01-16'),
    attachments: [],
    watchers: ['user-1', 'user-2'],
    tags: ['search', 'elasticsearch', 'infrastructure'],
    comments: [
      createComment(
        'c-13',
        'user-2',
        'This is a bigger feature, let\'s plan it for Sprint 25.',
        new Date('2026-01-17T10:00:00')
      ),
    ],
  },
  {
    id: 'ANP-108',
    title: 'Mobile Responsive Design for Issue Board',
    description: `## Overview
Make the Kanban board fully responsive for mobile devices (tablets and phones).

## Requirements
- Touch-friendly drag and drop
- Horizontal scrolling for columns on mobile
- Collapsible card details
- Bottom navigation for quick access
- Optimized layout for screen sizes < 768px`,
    status: 'todo',
    priority: 'medium',
    category: 'Frontend',
    assignee: mockUsers[4],
    reporter: mockUsers[1],
    storyPoints: 5,
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    createdAt: new Date('2026-01-17'),
    updatedAt: new Date('2026-01-17'),
    attachments: [],
    watchers: ['user-5'],
    tags: ['mobile', 'responsive', 'ui'],
    comments: [],
  },
  {
    id: 'ANP-109',
    title: 'Add Sprint Velocity Chart with Chart.js',
    description: `## Overview
Create visual analytics for sprint performance using Chart.js.

## Charts to Implement
1. Burndown chart - story points over time
2. Velocity chart - completed points per sprint
3. Team capacity chart - available vs allocated hours

## Requirements
- Interactive tooltips showing detailed metrics
- Export charts as PNG
- Responsive design for mobile
- Color-coded by sprint status`,
    status: 'todo',
    priority: 'low',
    category: 'Frontend',
    assignee: null,
    reporter: mockUsers[1],
    storyPoints: 5,
    sprintId: null,
    projectId: 'proj-1',
    createdAt: new Date('2026-01-18'),
    updatedAt: new Date('2026-01-18'),
    attachments: [],
    watchers: ['user-2'],
    tags: ['analytics', 'charts', 'visualization'],
    comments: [],
  },
  {
    id: 'ANP-110',
    title: 'Fix: Comments Not Displaying After Page Refresh',
    description: `## Bug Description
After posting a comment and refreshing the page, the comment disappears. Comments are not being persisted correctly.

## Steps to Reproduce
1. Navigate to any issue detail page
2. Add a comment
3. Refresh the page
4. Comment is gone

## Expected Behavior
Comments should persist after page refresh

## Actual Behavior
Comments disappear

## Root Cause
Comments are only stored in local state, not sent to backend API.`,
    status: 'in-progress',
    priority: 'high',
    category: 'Backend',
    assignee: mockUsers[0],
    reporter: mockUsers[2],
    storyPoints: 2,
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    createdAt: new Date('2026-01-19'),
    updatedAt: new Date('2026-01-20'),
    attachments: [],
    watchers: ['user-1', 'user-3'],
    tags: ['bug', 'comments', 'persistence'],
    comments: [
      createComment(
        'c-14',
        'user-1',
        'I found the issue - the POST request was missing the authorization header. Fix is ready.',
        new Date('2026-01-20T09:00:00')
      ),
    ],
  },
];

// Mock Activities for the feed
export const mockActivities: Activity[] = [
  {
    id: 'act-1',
    type: 'status_changed',
    issueId: 'ANP-103',
    issue: mockIssues[2],
    actor: mockUsers[3],
    timestamp: new Date('2026-01-14T11:00:00'),
    description: 'moved ANP-103 to Done',
  },
  {
    id: 'act-2',
    type: 'commented',
    issueId: 'ANP-110',
    issue: mockIssues[9],
    actor: mockUsers[0],
    timestamp: new Date('2026-01-20T09:00:00'),
    description: 'commented on ANP-110',
  },
  {
    id: 'act-3',
    type: 'assigned',
    issueId: 'ANP-102',
    issue: mockIssues[1],
    actor: mockUsers[1],
    timestamp: new Date('2026-01-19T15:30:00'),
    description: 'assigned ANP-102 to Emily Johnson',
  },
  {
    id: 'act-4',
    type: 'created',
    issueId: 'ANP-110',
    issue: mockIssues[9],
    actor: mockUsers[2],
    timestamp: new Date('2026-01-19T14:00:00'),
    description: 'created ANP-110',
  },
  {
    id: 'act-5',
    type: 'commented',
    issueId: 'ANP-104',
    issue: mockIssues[3],
    actor: mockUsers[4],
    timestamp: new Date('2026-01-18T15:30:00'),
    description: 'commented on ANP-104',
  },
  {
    id: 'act-6',
    type: 'updated',
    issueId: 'ANP-105',
    issue: mockIssues[4],
    actor: mockUsers[2],
    timestamp: new Date('2026-01-18T16:00:00'),
    description: 'updated ANP-105',
  },
  {
    id: 'act-7',
    type: 'status_changed',
    issueId: 'ANP-101',
    issue: mockIssues[0],
    actor: mockUsers[0],
    timestamp: new Date('2026-01-15T16:45:00'),
    description: 'moved ANP-101 to In Progress',
  },
  {
    id: 'act-8',
    type: 'mentioned',
    issueId: 'ANP-101',
    issue: mockIssues[0],
    actor: mockUsers[1],
    timestamp: new Date('2026-01-15T17:00:00'),
    description: 'mentioned you in ANP-101',
  },
];

// Mock Documentation Articles
export const mockDocumentationArticles: DocumentationArticle[] = [
  {
    id: 'doc-1',
    title: 'OAuth 2.0 Integration Guide',
    content: 'Comprehensive guide for implementing OAuth authentication...',
    author: mockUsers[0],
    createdAt: new Date('2026-01-16'),
    tags: ['authentication', 'oauth', 'security'],
  },
  {
    id: 'doc-2',
    title: 'Kanban Board Best Practices',
    content: 'Learn how to effectively use the Kanban board for sprint planning...',
    author: mockUsers[4],
    createdAt: new Date('2026-01-14'),
    tags: ['kanban', 'agile', 'best-practices'],
  },
];
