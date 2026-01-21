export type Priority = "High" | "Medium" | "Low";
export type Status = "To Do" | "In Progress" | "Done";

export interface UserProfile {
  id: string;
  username: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  velocity: number;
  storyPointsCompleted: number;
  workload: number;
  teamFollowing: string[];
}

export interface Attachment {
  id: string;
  type: "image" | "doc" | "link";
  url: string;
  title: string;
}

export interface IssueComment {
  id: string;
  authorId: string;
  message: string;
  createdAt: string;
  children?: IssueComment[];
}

export interface IssueHistoryItem {
  id: string;
  type: "status" | "comment" | "update";
  summary: string;
  createdAt: string;
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  category: "Frontend" | "Backend" | "DevOps" | "QA";
  project: string;
  sprint: string;
  assigneeId: string;
  reporterId: string;
  attachments?: Attachment[];
  comments: IssueComment[];
  history: IssueHistoryItem[];
  updatedAt: string;
  createdAt: string;
}

export interface FeedItem {
  id: string;
  type: "comment" | "issue" | "status";
  issueId: string;
  title: string;
  summary: string;
  priority: Priority;
  status: Status;
  authorId: string;
  createdAt: string;
  mentions?: string[];
  attachments?: Attachment[];
  commentCount: number;
}

export interface SprintStat {
  id: string;
  name: string;
  goal: string;
  velocity: number;
  capacity: number;
  activeIssues: number;
}
