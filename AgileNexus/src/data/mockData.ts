import { FeedItem, Issue, SprintStat, UserProfile } from "@/types";

const users: UserProfile[] = [
  {
    id: "u1",
    username: "aline.pm",
    name: "Aline Parker",
    role: "Product Manager",
    avatar: "https://i.pravatar.cc/120?img=10",
    bio: "Drives roadmap alignment and outcome-focused delivery across squads.",
    velocity: 34,
    storyPointsCompleted: 210,
    workload: 0.68,
    teamFollowing: ["u2", "u3"]
  },
  {
    id: "u2",
    username: "bram.dev",
    name: "Bram Dalton",
    role: "Lead Developer",
    avatar: "https://i.pravatar.cc/120?img=20",
    bio: "Owns frontend architecture and design systems for AgileNexus UI.",
    velocity: 42,
    storyPointsCompleted: 350,
    workload: 0.72,
    teamFollowing: ["u1", "u5"]
  },
  {
    id: "u3",
    username: "claire.qa",
    name: "Claire Mo",
    role: "QA Engineer",
    avatar: "https://i.pravatar.cc/120?img=30",
    bio: "Prevents regressions with exploratory testing and CI signal tuning.",
    velocity: 28,
    storyPointsCompleted: 180,
    workload: 0.55,
    teamFollowing: ["u2"]
  },
  {
    id: "u4",
    username: "diego.ops",
    name: "Diego Ruiz",
    role: "DevOps Engineer",
    avatar: "https://i.pravatar.cc/120?img=40",
    bio: "Automates delivery pipelines and observability for cloud infra.",
    velocity: 38,
    storyPointsCompleted: 260,
    workload: 0.63,
    teamFollowing: ["u2", "u3"]
  },
  {
    id: "u5",
    username: "elena.dev",
    name: "Elena Shore",
    role: "Senior Frontend Engineer",
    avatar: "https://i.pravatar.cc/120?img=50",
    bio: "Patterns UI performance work and accessibility across feature pods.",
    velocity: 36,
    storyPointsCompleted: 290,
    workload: 0.61,
    teamFollowing: ["u1", "u3", "u4"]
  }
];

const issues: Issue[] = [
  {
    id: "ISS-101",
    title: "Implement global search with keyword highlighting",
    description:
      "Add typeahead global search that highlights matches in titles and descriptions. Integrate debounce and render inline pills for project/sprint context.",
    status: "In Progress",
    priority: "High",
    category: "Frontend",
    project: "Web",
    sprint: "Sprint 12",
    assigneeId: "u5",
    reporterId: "u1",
    attachments: [{ id: "a1", type: "image", url: "https://placehold.co/400x220", title: "Search layout" }],
    comments: [
      {
        id: "c1",
        authorId: "u2",
        message: "Please ensure keyboard navigation cycles results.",
        createdAt: "2024-12-11T10:00:00Z",
        children: [
          {
            id: "c1-1",
            authorId: "u5",
            message: "Added roving tabindex and aria-activedescendant.",
            createdAt: "2024-12-11T11:00:00Z"
          }
        ]
      },
      {
        id: "c2",
        authorId: "u3",
        message: "QA will add keyboard scenarios to regression suite.",
        createdAt: "2024-12-12T09:00:00Z"
      }
    ],
    history: [
      { id: "h1", type: "status", summary: "Status changed to In Progress", createdAt: "2024-12-10T08:00:00Z" },
      { id: "h2", type: "update", summary: "Added debounce and fuzzy matching", createdAt: "2024-12-12T15:00:00Z" }
    ],
    updatedAt: "2024-12-12T15:00:00Z",
    createdAt: "2024-12-08T08:00:00Z"
  },
  {
    id: "ISS-102",
    title: "Optimize Kanban lane virtualization",
    description:
      "Virtualize board columns to keep DOM under 200 nodes. Measure FPS on backlog drag interactions and throttle pointer events.",
    status: "To Do",
    priority: "Medium",
    category: "Frontend",
    project: "Web",
    sprint: "Sprint 12",
    assigneeId: "u2",
    reporterId: "u1",
    comments: [
      {
        id: "c3",
        authorId: "u1",
        message: "Goal: maintain > 55fps on lower-end laptops.",
        createdAt: "2024-12-10T09:00:00Z"
      }
    ],
    history: [
      { id: "h3", type: "comment", summary: "Scope clarified by PM", createdAt: "2024-12-10T09:00:00Z" }
    ],
    updatedAt: "2024-12-10T09:00:00Z",
    createdAt: "2024-12-09T08:00:00Z"
  },
  {
    id: "ISS-103",
    title: "Create CI observability dashboards",
    description: "Ship Grafana dashboards for pipeline latency, flake rate, and retry frequency with weekly trendlines.",
    status: "In Progress",
    priority: "High",
    category: "DevOps",
    project: "Platform",
    sprint: "Sprint 11",
    assigneeId: "u4",
    reporterId: "u2",
    comments: [
      { id: "c4", authorId: "u4", message: "Need access to buildkite metrics exporter.", createdAt: "2024-12-08T12:00:00Z" },
      { id: "c5", authorId: "u3", message: "QA can provide flaky test tags.", createdAt: "2024-12-09T08:00:00Z" }
    ],
    history: [
      { id: "h4", type: "status", summary: "Status changed to In Progress", createdAt: "2024-12-08T12:00:00Z" },
      { id: "h5", type: "update", summary: "Provisioned Grafana folder", createdAt: "2024-12-10T08:30:00Z" }
    ],
    updatedAt: "2024-12-10T08:30:00Z",
    createdAt: "2024-12-07T07:00:00Z"
  },
  {
    id: "ISS-104",
    title: "Harden auth session renewal",
    description: "Add silent renewal with rotating refresh tokens, and instrument auth errors in Sentry with user impact tags.",
    status: "Done",
    priority: "High",
    category: "Backend",
    project: "Identity",
    sprint: "Sprint 10",
    assigneeId: "u2",
    reporterId: "u1",
    comments: [
      { id: "c6", authorId: "u1", message: "Please include device metadata.", createdAt: "2024-12-01T10:00:00Z" },
      { id: "c7", authorId: "u2", message: "Added device fingerprint with hashing.", createdAt: "2024-12-02T15:00:00Z" }
    ],
    history: [
      { id: "h6", type: "status", summary: "Status changed to Done", createdAt: "2024-12-03T08:00:00Z" }
    ],
    updatedAt: "2024-12-03T08:00:00Z",
    createdAt: "2024-11-28T08:00:00Z"
  },
  {
    id: "ISS-105",
    title: "QA automation for accessibility gates",
    description: "Run axe-core on PRs and fail builds on WCAG AA regressions. Report violations grouped by component.",
    status: "In Progress",
    priority: "Medium",
    category: "QA",
    project: "Quality",
    sprint: "Sprint 12",
    assigneeId: "u3",
    reporterId: "u5",
    comments: [
      { id: "c8", authorId: "u3", message: "Need baseline snapshot thresholds.", createdAt: "2024-12-11T09:00:00Z" },
      { id: "c9", authorId: "u5", message: "Use 0.02 threshold to reduce noise.", createdAt: "2024-12-11T10:00:00Z" }
    ],
    history: [
      { id: "h7", type: "update", summary: "Added axe-core runner to CI", createdAt: "2024-12-12T08:15:00Z" }
    ],
    updatedAt: "2024-12-12T08:15:00Z",
    createdAt: "2024-12-10T08:00:00Z"
  },
  {
    id: "ISS-106",
    title: "Edge cache rules for knowledge base",
    description: "Configure CDN caching with stale-while-revalidate and signed URLs for private docs.",
    status: "To Do",
    priority: "Low",
    category: "Backend",
    project: "Platform",
    sprint: "Sprint 13",
    assigneeId: "u4",
    reporterId: "u1",
    comments: [
      { id: "c10", authorId: "u4", message: "Will reuse edge config from marketing.", createdAt: "2024-12-14T08:00:00Z" }
    ],
    history: [
      { id: "h8", type: "comment", summary: "Scope documented", createdAt: "2024-12-14T08:00:00Z" }
    ],
    updatedAt: "2024-12-14T08:00:00Z",
    createdAt: "2024-12-13T08:00:00Z"
  },
  {
    id: "ISS-107",
    title: "Developer portal SSO integration",
    description: "Implement SAML + SCIM for partner tenants with audit trails per operation.",
    status: "In Progress",
    priority: "High",
    category: "Backend",
    project: "Identity",
    sprint: "Sprint 12",
    assigneeId: "u2",
    reporterId: "u1",
    comments: [
      { id: "c11", authorId: "u2", message: "SCIM schema defined for groups.", createdAt: "2024-12-10T12:00:00Z" },
      { id: "c12", authorId: "u1", message: "Need SLA metrics for provisioning.", createdAt: "2024-12-11T08:00:00Z" }
    ],
    history: [
      { id: "h9", type: "status", summary: "Status changed to In Progress", createdAt: "2024-12-10T12:00:00Z" }
    ],
    updatedAt: "2024-12-11T08:00:00Z",
    createdAt: "2024-12-09T07:30:00Z"
  },
  {
    id: "ISS-108",
    title: "Frontend error boundary polish",
    description: "Provide retry + contact support actions in error boundaries and log breadcrumbs.",
    status: "To Do",
    priority: "Medium",
    category: "Frontend",
    project: "Web",
    sprint: "Sprint 13",
    assigneeId: "u5",
    reporterId: "u2",
    comments: [
      { id: "c13", authorId: "u5", message: "Plan to add error IDs.", createdAt: "2024-12-15T08:00:00Z" },
      { id: "c14", authorId: "u3", message: "QA will craft error resilience cases.", createdAt: "2024-12-15T11:00:00Z" }
    ],
    history: [
      { id: "h10", type: "comment", summary: "Design shared", createdAt: "2024-12-15T08:00:00Z" }
    ],
    updatedAt: "2024-12-15T11:00:00Z",
    createdAt: "2024-12-15T07:00:00Z"
  },
  {
    id: "ISS-109",
    title: "Test data seeding for preview environments",
    description: "Create seeded tenants with realistic backlog, users, and sprints for demos.",
    status: "Done",
    priority: "Low",
    category: "DevOps",
    project: "Platform",
    sprint: "Sprint 11",
    assigneeId: "u4",
    reporterId: "u2",
    comments: [
      { id: "c15", authorId: "u4", message: "Seed scripts in infra repo.", createdAt: "2024-12-02T10:00:00Z" },
      { id: "c16", authorId: "u1", message: "Include demo dashboards.", createdAt: "2024-12-02T12:00:00Z" }
    ],
    history: [
      { id: "h11", type: "status", summary: "Status changed to Done", createdAt: "2024-12-03T08:00:00Z" }
    ],
    updatedAt: "2024-12-03T08:00:00Z",
    createdAt: "2024-12-01T08:00:00Z"
  },
  {
    id: "ISS-110",
    title: "Mobile bottom navigation for boards",
    description: "Implement mobile nav with Home, Board, Notifications, Profile and gestures.",
    status: "In Progress",
    priority: "Medium",
    category: "Frontend",
    project: "Mobile",
    sprint: "Sprint 13",
    assigneeId: "u5",
    reporterId: "u1",
    comments: [
      { id: "c17", authorId: "u5", message: "Icon set confirmed with design.", createdAt: "2024-12-16T08:00:00Z" },
      { id: "c18", authorId: "u3", message: "QA to test swipe gestures.", createdAt: "2024-12-16T10:00:00Z" }
    ],
    history: [
      { id: "h12", type: "update", summary: "Added motion easing", createdAt: "2024-12-17T07:45:00Z" }
    ],
    updatedAt: "2024-12-17T07:45:00Z",
    createdAt: "2024-12-16T07:00:00Z"
  }
];

const feedItems: FeedItem[] = issues.slice(0, 8).flatMap((issue, index) => {
  const baseTime = new Date(issue.updatedAt).getTime();
  return [
    {
      id: `${issue.id}-f1`,
      type: "issue",
      issueId: issue.id,
      title: issue.title,
      summary: issue.description.slice(0, 140),
      priority: issue.priority,
      status: issue.status,
      authorId: issue.reporterId,
      createdAt: new Date(baseTime + index * 1000 * 60 * 2).toISOString(),
      commentCount: issue.comments.length,
      attachments: issue.attachments,
      mentions: index % 2 === 0 ? ["u2"] : ["u3"]
    },
    {
      id: `${issue.id}-f2`,
      type: "comment",
      issueId: issue.id,
      title: `${issue.title} — comment thread`,
      summary: issue.comments[0]?.message ?? "New discussion added",
      priority: issue.priority,
      status: issue.status,
      authorId: issue.assigneeId,
      createdAt: new Date(baseTime + index * 1000 * 60 * 3).toISOString(),
      commentCount: issue.comments.length + 1
    }
  ];
});

const sprintStats: SprintStat[] = [
  { id: "s1", name: "Sprint 12", goal: "Ship global search", velocity: 38, capacity: 44, activeIssues: 18 },
  { id: "s2", name: "Sprint 13", goal: "Mobile polish", velocity: 32, capacity: 42, activeIssues: 22 }
];

export const mockData = {
  users,
  issues,
  feedItems,
  sprintStats
};
