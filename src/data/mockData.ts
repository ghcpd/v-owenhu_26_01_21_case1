// ============================================================
// AgileNexus Mock Data
// Comprehensive mock data for all features
// ============================================================

import type {
  User,
  Issue,
  Comment,
  Sprint,
  Project,
  Workspace,
  FeedItem,
  IssueActivity,
  Attachment,
} from '@/types'

// ============================================================
// USERS - 5 team members with different roles
// ============================================================

export const mockUsers: User[] = [
  {
    id: 'user-1',
    username: 'sarah.chen',
    displayName: 'Sarah Chen',
    email: 'sarah.chen@agilenexus.io',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    coverUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&h=300&fit=crop',
    role: 'lead-developer',
    bio: 'Senior Full-Stack Engineer with 10+ years of experience. Passionate about clean architecture and mentoring junior developers. Currently leading the platform modernization initiative.',
    stats: {
      storyPointsCompleted: 234,
      velocity: 18,
      currentWorkload: 21,
      issuesResolved: 156,
      documentsWritten: 23,
    },
    createdAt: new Date('2023-01-15'),
  },
  {
    id: 'user-2',
    username: 'michael.rodriguez',
    displayName: 'Michael Rodriguez',
    email: 'michael.rodriguez@agilenexus.io',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    coverUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200&h=300&fit=crop',
    role: 'product-manager',
    bio: 'Product Manager driving customer-centric innovation. Former developer turned PM with deep technical background. Focused on data-driven decision making.',
    stats: {
      storyPointsCompleted: 0,
      velocity: 0,
      currentWorkload: 15,
      issuesResolved: 45,
      documentsWritten: 67,
    },
    createdAt: new Date('2022-08-20'),
  },
  {
    id: 'user-3',
    username: 'emily.watson',
    displayName: 'Emily Watson',
    email: 'emily.watson@agilenexus.io',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    coverUrl: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=1200&h=300&fit=crop',
    role: 'qa-engineer',
    bio: 'Quality Assurance Engineer specializing in automated testing and CI/CD pipelines. Advocate for shift-left testing practices.',
    stats: {
      storyPointsCompleted: 145,
      velocity: 12,
      currentWorkload: 18,
      issuesResolved: 289,
      documentsWritten: 34,
    },
    createdAt: new Date('2023-03-10'),
  },
  {
    id: 'user-4',
    username: 'david.kim',
    displayName: 'David Kim',
    email: 'david.kim@agilenexus.io',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    coverUrl: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1200&h=300&fit=crop',
    role: 'scrum-master',
    bio: 'Certified Scrum Master facilitating agile excellence. Passionate about removing impediments and fostering team collaboration.',
    stats: {
      storyPointsCompleted: 89,
      velocity: 8,
      currentWorkload: 12,
      issuesResolved: 67,
      documentsWritten: 45,
    },
    createdAt: new Date('2022-11-05'),
  },
  {
    id: 'user-5',
    username: 'alex.turner',
    displayName: 'Alex Turner',
    email: 'alex.turner@agilenexus.io',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    coverUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=300&fit=crop',
    role: 'developer',
    bio: 'Backend Developer focused on microservices and cloud-native architectures. Kubernetes enthusiast and DevOps practitioner.',
    stats: {
      storyPointsCompleted: 178,
      velocity: 15,
      currentWorkload: 24,
      issuesResolved: 134,
      documentsWritten: 12,
    },
    createdAt: new Date('2023-05-22'),
  },
]

// ============================================================
// WORKSPACES
// ============================================================

export const mockWorkspaces: Workspace[] = [
  {
    id: 'ws-1',
    name: 'AgileNexus Platform',
    slug: 'agilenexus',
    logoUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=AN',
  },
  {
    id: 'ws-2',
    name: 'Mobile Apps',
    slug: 'mobile',
    logoUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=MA',
  },
  {
    id: 'ws-3',
    name: 'Infrastructure',
    slug: 'infra',
    logoUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=IF',
  },
]

// ============================================================
// PROJECTS
// ============================================================

export const mockProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'Platform Core',
    key: 'CORE',
    description: 'Core platform services and APIs',
    leadId: 'user-1',
  },
  {
    id: 'proj-2',
    name: 'User Dashboard',
    key: 'DASH',
    description: 'User-facing dashboard and analytics',
    leadId: 'user-2',
  },
  {
    id: 'proj-3',
    name: 'DevOps Pipeline',
    key: 'DEVOPS',
    description: 'CI/CD and infrastructure automation',
    leadId: 'user-5',
  },
]

// ============================================================
// SPRINTS
// ============================================================

export const mockSprints: Sprint[] = [
  {
    id: 'sprint-1',
    name: 'Sprint 24',
    projectId: 'proj-1',
    startDate: new Date('2026-01-13'),
    endDate: new Date('2026-01-27'),
    goal: 'Complete authentication overhaul and API rate limiting',
    status: 'active',
    totalPoints: 45,
    completedPoints: 21,
  },
  {
    id: 'sprint-2',
    name: 'Sprint 23',
    projectId: 'proj-1',
    startDate: new Date('2025-12-30'),
    endDate: new Date('2026-01-13'),
    goal: 'Performance optimization and caching layer',
    status: 'completed',
    totalPoints: 42,
    completedPoints: 42,
  },
  {
    id: 'sprint-3',
    name: 'Sprint 12',
    projectId: 'proj-2',
    startDate: new Date('2026-01-13'),
    endDate: new Date('2026-01-27'),
    goal: 'Dashboard redesign and real-time updates',
    status: 'active',
    totalPoints: 38,
    completedPoints: 15,
  },
]

// Helper function to get user by ID
function getUser(userId: string): User {
  return mockUsers.find(u => u.id === userId) ?? mockUsers[0]
}

// ============================================================
// COMMENTS - Nested two-level structure
// ============================================================

function createComments(issueId: string, configs: Array<{authorId: string, content: string, replies: Array<{authorId: string, content: string}>}>): Comment[] {
  return configs.map((config, index) => ({
    id: `comment-${issueId}-${index}`,
    issueId,
    authorId: config.authorId,
    author: getUser(config.authorId),
    content: config.content,
    createdAt: new Date(Date.now() - Math.random() * 86400000 * 3),
    updatedAt: new Date(Date.now() - Math.random() * 86400000),
    replies: config.replies.map((reply, replyIndex) => ({
      id: `comment-${issueId}-${index}-reply-${replyIndex}`,
      issueId,
      authorId: reply.authorId,
      author: getUser(reply.authorId),
      content: reply.content,
      createdAt: new Date(Date.now() - Math.random() * 86400000 * 2),
      updatedAt: new Date(Date.now() - Math.random() * 86400000),
      replies: [],
    })),
  }))
}

// ============================================================
// ISSUES - 10+ issues across all categories
// ============================================================

const attachmentSamples: Attachment[] = [
  {
    id: 'attach-1',
    name: 'architecture-diagram.png',
    url: '/attachments/arch.png',
    thumbnailUrl: 'https://via.placeholder.com/100x100?text=Arch',
    type: 'image',
    size: 245000,
  },
  {
    id: 'attach-2',
    name: 'api-spec.pdf',
    url: '/attachments/api-spec.pdf',
    thumbnailUrl: null,
    type: 'document',
    size: 1200000,
  },
]

function createActivity(issueId: string, userId: string, type: IssueActivity['type'], description: string, oldValue: string | null = null, newValue: string | null = null): IssueActivity {
  return {
    id: `activity-${issueId}-${Math.random().toString(36).slice(2)}`,
    issueId,
    userId,
    user: getUser(userId),
    type,
    description,
    oldValue,
    newValue,
    createdAt: new Date(Date.now() - Math.random() * 86400000 * 5),
  }
}

export const mockIssues: Issue[] = [
  // FRONTEND ISSUES
  {
    id: 'issue-1',
    key: 'CORE-101',
    title: 'Implement responsive navigation with workspace switcher',
    description: `## Overview
Implement a fully responsive navigation component that includes a workspace switcher dropdown, global search bar, and user profile menu.

## Acceptance Criteria
- [ ] Desktop: Fixed top navigation with all elements visible
- [ ] Mobile: Bottom navigation bar with hamburger menu for additional options
- [ ] Workspace switcher shows current workspace with logo
- [ ] Global search bar expands on focus with instant results
- [ ] Profile menu includes settings, notifications, and logout

## Technical Notes
Use \`@radix-ui/react-dropdown-menu\` for the workspace switcher. Ensure proper keyboard navigation and ARIA labels for accessibility.

\`\`\`typescript
interface WorkspaceSwitcherProps {
  currentWorkspace: Workspace;
  workspaces: Workspace[];
  onSwitch: (workspace: Workspace) => void;
}
\`\`\``,
    status: 'in-progress',
    priority: 'high',
    category: 'frontend',
    storyPoints: 8,
    assigneeId: 'user-1',
    assignee: getUser('user-1'),
    reporterId: 'user-2',
    reporter: getUser('user-2'),
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    attachments: [attachmentSamples[0]],
    comments: createComments('issue-1', [
      {
        authorId: 'user-2',
        content: 'Should we include notification badges in the navigation? This could improve visibility for urgent items.',
        replies: [
          { authorId: 'user-1', content: 'Good idea! I\'ll add a notification indicator next to the profile menu.' },
          { authorId: 'user-4', content: 'Make sure we have a way to mark all as read too.' },
        ],
      },
      {
        authorId: 'user-3',
        content: 'Don\'t forget to add e2e tests for the mobile navigation. We had issues with that before.',
        replies: [
          { authorId: 'user-1', content: 'Already on my radar. Will use Playwright for the mobile viewport tests.' },
        ],
      },
      {
        authorId: 'user-5',
        content: 'The workspace API endpoint is ready. You can start integrating.',
        replies: [],
      },
    ]),
    history: [
      createActivity('issue-1', 'user-2', 'issue-created', 'Created issue'),
      createActivity('issue-1', 'user-4', 'assigned', 'Assigned to Sarah Chen', null, 'Sarah Chen'),
      createActivity('issue-1', 'user-1', 'status-changed', 'Changed status', 'To Do', 'In Progress'),
    ],
    createdAt: new Date('2026-01-15'),
    updatedAt: new Date('2026-01-20'),
  },
  {
    id: 'issue-2',
    key: 'DASH-205',
    title: 'Build infinite scroll activity feed with virtualization',
    description: `## Overview
Create an infinite scroll activity feed component for the dashboard that efficiently renders large lists using virtualization.

## Requirements
- Support for 3 tabs: Team Updates, My Tasks, Mentions
- Lazy loading with skeleton placeholders
- Virtual scrolling for 1000+ items
- Pull-to-refresh on mobile

## Performance Target
- Initial render < 100ms
- Scroll FPS > 55`,
    status: 'todo',
    priority: 'high',
    category: 'frontend',
    storyPoints: 13,
    assigneeId: null,
    assignee: null,
    reporterId: 'user-2',
    reporter: getUser('user-2'),
    sprintId: 'sprint-3',
    projectId: 'proj-2',
    attachments: [],
    comments: createComments('issue-2', [
      {
        authorId: 'user-1',
        content: 'Consider using @tanstack/react-virtual for the virtualization. It has better TypeScript support.',
        replies: [
          { authorId: 'user-2', content: 'Agreed. Let\'s also add that to our standard toolkit.' },
        ],
      },
      {
        authorId: 'user-4',
        content: 'We need to coordinate with the API team on pagination strategy. Cursor-based would be ideal.',
        replies: [
          { authorId: 'user-5', content: 'The API already supports cursor pagination. Documentation is in Confluence.' },
        ],
      },
    ]),
    history: [
      createActivity('issue-2', 'user-2', 'issue-created', 'Created issue'),
      createActivity('issue-2', 'user-2', 'priority-changed', 'Changed priority', 'Medium', 'High'),
    ],
    createdAt: new Date('2026-01-18'),
    updatedAt: new Date('2026-01-19'),
  },
  {
    id: 'issue-3',
    key: 'CORE-102',
    title: 'Create reusable priority selector with optimistic updates',
    description: `## Summary
Implement a mutually exclusive priority button group (High/Medium/Low) with optimistic UI updates.

## Behavior
1. Clicking a priority button immediately updates UI
2. API call happens in background
3. If API fails, revert to previous state with error toast

## Design
- High: Red accent
- Medium: Yellow/Orange accent  
- Low: Gray/Blue accent`,
    status: 'done',
    priority: 'medium',
    category: 'frontend',
    storyPoints: 5,
    assigneeId: 'user-1',
    assignee: getUser('user-1'),
    reporterId: 'user-4',
    reporter: getUser('user-4'),
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    attachments: [],
    comments: createComments('issue-3', [
      {
        authorId: 'user-3',
        content: 'Tested the optimistic update. Works great, but the revert animation could be smoother.',
        replies: [
          { authorId: 'user-1', content: 'Good catch! I\'ll add a transition for the revert case.' },
        ],
      },
    ]),
    history: [
      createActivity('issue-3', 'user-4', 'issue-created', 'Created issue'),
      createActivity('issue-3', 'user-1', 'status-changed', 'Changed status', 'To Do', 'In Progress'),
      createActivity('issue-3', 'user-1', 'status-changed', 'Changed status', 'In Progress', 'Done'),
    ],
    createdAt: new Date('2026-01-10'),
    updatedAt: new Date('2026-01-17'),
  },

  // BACKEND ISSUES
  {
    id: 'issue-4',
    key: 'CORE-103',
    title: 'Implement JWT refresh token rotation',
    description: `## Security Enhancement
Implement refresh token rotation to improve security posture. Each refresh token can only be used once, and a new refresh token is issued with each access token refresh.

## Technical Details
- Store refresh token family in Redis
- Detect token reuse attacks
- Implement automatic cleanup of expired token families
- Add audit logging for all token operations`,
    status: 'in-progress',
    priority: 'high',
    category: 'backend',
    storyPoints: 8,
    assigneeId: 'user-5',
    assignee: getUser('user-5'),
    reporterId: 'user-1',
    reporter: getUser('user-1'),
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    attachments: [attachmentSamples[1]],
    comments: createComments('issue-4', [
      {
        authorId: 'user-1',
        content: 'Make sure to handle the race condition when multiple requests try to refresh simultaneously.',
        replies: [
          { authorId: 'user-5', content: 'I\'m implementing a mutex lock in Redis for this. Will share the design doc.' },
        ],
      },
      {
        authorId: 'user-3',
        content: 'I\'ll need to update the E2E tests for the new token flow. Can you share the expected responses?',
        replies: [
          { authorId: 'user-5', content: 'Will add OpenAPI specs today. Check the PR.' },
        ],
      },
    ]),
    history: [
      createActivity('issue-4', 'user-1', 'issue-created', 'Created issue'),
      createActivity('issue-4', 'user-4', 'assigned', 'Assigned to Alex Turner', null, 'Alex Turner'),
      createActivity('issue-4', 'user-5', 'status-changed', 'Changed status', 'To Do', 'In Progress'),
    ],
    createdAt: new Date('2026-01-14'),
    updatedAt: new Date('2026-01-20'),
  },
  {
    id: 'issue-5',
    key: 'CORE-104',
    title: 'Add GraphQL subscriptions for real-time updates',
    description: `## Feature
Enable real-time updates across the platform using GraphQL subscriptions over WebSocket.

## Use Cases
- Live feed updates
- Real-time collaboration on issues
- Instant notifications

## Stack
- Apollo Server with subscriptions-transport-ws
- Redis Pub/Sub for scaling across instances`,
    status: 'todo',
    priority: 'medium',
    category: 'backend',
    storyPoints: 13,
    assigneeId: 'user-5',
    assignee: getUser('user-5'),
    reporterId: 'user-2',
    reporter: getUser('user-2'),
    sprintId: null,
    projectId: 'proj-1',
    attachments: [],
    comments: createComments('issue-5', [
      {
        authorId: 'user-1',
        content: 'Should we consider using Server-Sent Events as an alternative? Simpler for read-only updates.',
        replies: [
          { authorId: 'user-5', content: 'We need bidirectional for collaboration features, so WebSocket is required.' },
          { authorId: 'user-2', content: 'Let\'s go with GraphQL subscriptions for consistency with our API layer.' },
        ],
      },
    ]),
    history: [
      createActivity('issue-5', 'user-2', 'issue-created', 'Created issue'),
    ],
    createdAt: new Date('2026-01-12'),
    updatedAt: new Date('2026-01-12'),
  },
  {
    id: 'issue-6',
    key: 'CORE-105',
    title: 'Optimize database queries for issue list endpoint',
    description: `## Performance Issue
The /api/issues endpoint is showing P99 latency of 800ms with 10k+ issues. Need to optimize.

## Root Cause Analysis
- N+1 queries for assignee/reporter data
- Missing composite indexes
- Large payload due to included comments

## Solution
1. Add eager loading for relations
2. Create composite index on (project_id, status, updated_at)
3. Implement pagination with cursor`,
    status: 'done',
    priority: 'high',
    category: 'backend',
    storyPoints: 5,
    assigneeId: 'user-5',
    assignee: getUser('user-5'),
    reporterId: 'user-3',
    reporter: getUser('user-3'),
    sprintId: 'sprint-2',
    projectId: 'proj-1',
    attachments: [],
    comments: createComments('issue-6', [
      {
        authorId: 'user-3',
        content: 'P99 is now down to 120ms. Great improvement!',
        replies: [
          { authorId: 'user-5', content: 'The composite index made the biggest difference. Added it to the migration guide.' },
        ],
      },
    ]),
    history: [
      createActivity('issue-6', 'user-3', 'issue-created', 'Created issue'),
      createActivity('issue-6', 'user-5', 'status-changed', 'Changed status', 'To Do', 'Done'),
    ],
    createdAt: new Date('2026-01-05'),
    updatedAt: new Date('2026-01-16'),
  },

  // DEVOPS ISSUES
  {
    id: 'issue-7',
    key: 'DEVOPS-301',
    title: 'Set up GitHub Actions for automated testing',
    description: `## CI Pipeline Setup
Configure GitHub Actions workflow for:
- Running unit tests on every PR
- Integration tests on merge to main
- Build and push Docker images on release tags

## Requirements
- Test coverage reports to Codecov
- Slack notifications for failed builds
- Cache node_modules between runs`,
    status: 'in-progress',
    priority: 'high',
    category: 'devops',
    storyPoints: 8,
    assigneeId: 'user-5',
    assignee: getUser('user-5'),
    reporterId: 'user-4',
    reporter: getUser('user-4'),
    sprintId: 'sprint-1',
    projectId: 'proj-3',
    attachments: [],
    comments: createComments('issue-7', [
      {
        authorId: 'user-1',
        content: 'Can we add a step to run Playwright tests in the pipeline?',
        replies: [
          { authorId: 'user-5', content: 'Yes, I\'ll add it as a separate job that runs in parallel with unit tests.' },
        ],
      },
      {
        authorId: 'user-3',
        content: 'Please include the test matrix for different Node versions (18, 20).',
        replies: [],
      },
    ]),
    history: [
      createActivity('issue-7', 'user-4', 'issue-created', 'Created issue'),
      createActivity('issue-7', 'user-5', 'status-changed', 'Changed status', 'To Do', 'In Progress'),
    ],
    createdAt: new Date('2026-01-11'),
    updatedAt: new Date('2026-01-19'),
  },
  {
    id: 'issue-8',
    key: 'DEVOPS-302',
    title: 'Configure Kubernetes HPA for API pods',
    description: `## Auto-scaling Configuration
Set up Horizontal Pod Autoscaler for the API deployment.

## Metrics
- Scale on CPU > 70%
- Scale on memory > 80%
- Custom metric: request latency P95 > 500ms

## Limits
- Min replicas: 3
- Max replicas: 20`,
    status: 'todo',
    priority: 'medium',
    category: 'devops',
    storyPoints: 5,
    assigneeId: null,
    assignee: null,
    reporterId: 'user-5',
    reporter: getUser('user-5'),
    sprintId: null,
    projectId: 'proj-3',
    attachments: [],
    comments: createComments('issue-8', [
      {
        authorId: 'user-4',
        content: 'We should also set up PodDisruptionBudget to ensure availability during scaling.',
        replies: [
          { authorId: 'user-5', content: 'Good point. I\'ll include PDB with minAvailable: 2.' },
        ],
      },
    ]),
    history: [
      createActivity('issue-8', 'user-5', 'issue-created', 'Created issue'),
    ],
    createdAt: new Date('2026-01-16'),
    updatedAt: new Date('2026-01-16'),
  },

  // QA ISSUES
  {
    id: 'issue-9',
    key: 'DASH-206',
    title: 'Write E2E tests for user authentication flow',
    description: `## Test Coverage
Create comprehensive E2E tests for:
- User registration
- Login with email/password
- Password reset flow
- OAuth login (Google, GitHub)
- Session expiration handling

## Tools
- Playwright with TypeScript
- Page Object Model pattern`,
    status: 'in-progress',
    priority: 'medium',
    category: 'qa',
    storyPoints: 8,
    assigneeId: 'user-3',
    assignee: getUser('user-3'),
    reporterId: 'user-1',
    reporter: getUser('user-1'),
    sprintId: 'sprint-3',
    projectId: 'proj-2',
    attachments: [],
    comments: createComments('issue-9', [
      {
        authorId: 'user-1',
        content: 'Make sure to test the "Remember me" checkbox behavior.',
        replies: [
          { authorId: 'user-3', content: 'Added to the test plan. Also including cookie expiration tests.' },
        ],
      },
      {
        authorId: 'user-5',
        content: 'The OAuth mock server is ready in the test environment.',
        replies: [],
      },
    ]),
    history: [
      createActivity('issue-9', 'user-1', 'issue-created', 'Created issue'),
      createActivity('issue-9', 'user-3', 'status-changed', 'Changed status', 'To Do', 'In Progress'),
    ],
    createdAt: new Date('2026-01-13'),
    updatedAt: new Date('2026-01-18'),
  },
  {
    id: 'issue-10',
    key: 'CORE-106',
    title: 'Performance testing for search endpoint',
    description: `## Load Testing
Conduct performance tests for the new search functionality.

## Test Scenarios
1. Concurrent users: 100, 500, 1000
2. Complex queries with multiple filters
3. Full-text search with large result sets

## Success Criteria
- P95 < 200ms for simple queries
- P95 < 500ms for complex queries
- No errors under 500 concurrent users`,
    status: 'todo',
    priority: 'low',
    category: 'qa',
    storyPoints: 5,
    assigneeId: 'user-3',
    assignee: getUser('user-3'),
    reporterId: 'user-5',
    reporter: getUser('user-5'),
    sprintId: null,
    projectId: 'proj-1',
    attachments: [],
    comments: createComments('issue-10', [
      {
        authorId: 'user-4',
        content: 'Let\'s use k6 for the load tests. It integrates well with our CI.',
        replies: [
          { authorId: 'user-3', content: 'Agreed. I\'ll set up the k6 scripts with InfluxDB for metrics.' },
        ],
      },
    ]),
    history: [
      createActivity('issue-10', 'user-5', 'issue-created', 'Created issue'),
    ],
    createdAt: new Date('2026-01-17'),
    updatedAt: new Date('2026-01-17'),
  },
  {
    id: 'issue-11',
    key: 'DASH-207',
    title: 'Fix mobile layout issues in sprint board',
    description: `## Bug Report
The sprint board has layout issues on mobile devices:
- Columns overflow horizontally
- Cards are too small to read
- Drag and drop doesn't work on touch

## Expected
- Single column view on mobile
- Swipe to change columns
- Touch-friendly card interactions`,
    status: 'todo',
    priority: 'medium',
    category: 'frontend',
    storyPoints: 5,
    assigneeId: 'user-1',
    assignee: getUser('user-1'),
    reporterId: 'user-3',
    reporter: getUser('user-3'),
    sprintId: 'sprint-3',
    projectId: 'proj-2',
    attachments: [],
    comments: createComments('issue-11', [
      {
        authorId: 'user-2',
        content: 'This is high priority for our mobile users. Let\'s prioritize for next sprint.',
        replies: [
          { authorId: 'user-4', content: 'Moving to Sprint 12 backlog.' },
        ],
      },
    ]),
    history: [
      createActivity('issue-11', 'user-3', 'issue-created', 'Created issue'),
    ],
    createdAt: new Date('2026-01-19'),
    updatedAt: new Date('2026-01-20'),
  },
  {
    id: 'issue-12',
    key: 'CORE-107',
    title: 'Add rate limiting to public API endpoints',
    description: `## Security
Implement rate limiting for public API endpoints to prevent abuse.

## Configuration
- Anonymous: 60 requests/minute
- Authenticated: 1000 requests/minute
- Burst allowance: 20 requests

## Headers
- X-RateLimit-Limit
- X-RateLimit-Remaining
- X-RateLimit-Reset`,
    status: 'done',
    priority: 'high',
    category: 'backend',
    storyPoints: 5,
    assigneeId: 'user-5',
    assignee: getUser('user-5'),
    reporterId: 'user-1',
    reporter: getUser('user-1'),
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    attachments: [],
    comments: createComments('issue-12', [
      {
        authorId: 'user-3',
        content: 'Verified the rate limit headers are correctly returned. All tests passing.',
        replies: [],
      },
    ]),
    history: [
      createActivity('issue-12', 'user-1', 'issue-created', 'Created issue'),
      createActivity('issue-12', 'user-5', 'status-changed', 'Changed status', 'In Progress', 'Done'),
    ],
    createdAt: new Date('2026-01-08'),
    updatedAt: new Date('2026-01-15'),
  },
]

// ============================================================
// FEED ITEMS
// ============================================================

export const mockFeedItems: FeedItem[] = [
  {
    id: 'feed-1',
    type: 'status-changed',
    issue: mockIssues[0],
    user: getUser('user-1'),
    content: 'moved **CORE-101** to In Progress',
    timestamp: new Date(Date.now() - 3600000),
    isRead: false,
  },
  {
    id: 'feed-2',
    type: 'comment-added',
    issue: mockIssues[3],
    user: getUser('user-5'),
    content: 'commented on **CORE-103**: "Implementation complete, ready for review"',
    timestamp: new Date(Date.now() - 7200000),
    isRead: false,
  },
  {
    id: 'feed-3',
    type: 'assigned',
    issue: mockIssues[1],
    user: getUser('user-4'),
    content: 'assigned **DASH-205** to you',
    timestamp: new Date(Date.now() - 10800000),
    isRead: true,
  },
  {
    id: 'feed-4',
    type: 'mentioned',
    issue: mockIssues[6],
    user: getUser('user-3'),
    content: 'mentioned you in **DEVOPS-301**: "@sarah.chen Can you review the workflow?"',
    timestamp: new Date(Date.now() - 14400000),
    isRead: false,
  },
  {
    id: 'feed-5',
    type: 'issue-created',
    issue: mockIssues[10],
    user: getUser('user-3'),
    content: 'created new issue **DASH-207**: Fix mobile layout issues in sprint board',
    timestamp: new Date(Date.now() - 18000000),
    isRead: true,
  },
  {
    id: 'feed-6',
    type: 'priority-changed',
    issue: mockIssues[1],
    user: getUser('user-2'),
    content: 'changed priority of **DASH-205** from Medium to High',
    timestamp: new Date(Date.now() - 21600000),
    isRead: true,
  },
  {
    id: 'feed-7',
    type: 'status-changed',
    issue: mockIssues[5],
    user: getUser('user-5'),
    content: 'completed **CORE-105**: Optimize database queries for issue list endpoint',
    timestamp: new Date(Date.now() - 25200000),
    isRead: true,
  },
  {
    id: 'feed-8',
    type: 'comment-added',
    issue: mockIssues[8],
    user: getUser('user-1'),
    content: 'commented on **DASH-206**: "Make sure to test the Remember me checkbox"',
    timestamp: new Date(Date.now() - 28800000),
    isRead: true,
  },
  {
    id: 'feed-9',
    type: 'issue-updated',
    issue: mockIssues[7],
    user: getUser('user-5'),
    content: 'updated description of **DEVOPS-302**',
    timestamp: new Date(Date.now() - 32400000),
    isRead: true,
  },
  {
    id: 'feed-10',
    type: 'assigned',
    issue: mockIssues[2],
    user: getUser('user-4'),
    content: 'assigned **CORE-102** to Sarah Chen',
    timestamp: new Date(Date.now() - 36000000),
    isRead: true,
  },
]

// Export helper function
export { getUser }
