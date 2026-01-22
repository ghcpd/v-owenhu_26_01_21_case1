// Core type definitions for AgileNexus

export type Priority = 'high' | 'medium' | 'low';

export type IssueStatus = 'todo' | 'in-progress' | 'done';

export type IssueCategory = 'Frontend' | 'Backend' | 'DevOps' | 'QA' | 'Design' | 'Documentation';

export type UserRole = 'Lead Developer' | 'Senior Developer' | 'Product Manager' | 'QA Engineer' | 'DevOps Engineer' | 'Scrum Master';

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  bio: string;
  coverImage: string;
  stats: {
    storyPointsCompleted: number;
    velocity: number;
    currentWorkload: number;
  };
  following: string[];
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  createdAt: Date;
  replies: Comment[];
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'document' | 'video';
  thumbnail?: string;
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  status: IssueStatus;
  priority: Priority;
  category: IssueCategory;
  assignee: User | null;
  reporter: User;
  storyPoints: number;
  sprintId: string | null;
  projectId: string;
  createdAt: Date;
  updatedAt: Date;
  comments: Comment[];
  attachments: Attachment[];
  watchers: string[];
  tags: string[];
}

export interface Sprint {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  goal: string;
  status: 'planning' | 'active' | 'completed';
  teamVelocity: number;
  completedPoints: number;
  totalPoints: number;
}

export interface Project {
  id: string;
  name: string;
  key: string;
  description: string;
  team: string[];
}

export interface Activity {
  id: string;
  type: 'created' | 'updated' | 'commented' | 'status_changed' | 'assigned' | 'mentioned';
  issueId: string;
  issue: Issue;
  actor: User;
  timestamp: Date;
  description: string;
}

export interface BookmarkedTicket {
  issueId: string;
  bookmarkedAt: Date;
}

export interface DocumentationArticle {
  id: string;
  title: string;
  content: string;
  author: User;
  createdAt: Date;
  tags: string[];
}
