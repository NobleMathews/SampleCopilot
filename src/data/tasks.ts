import type { Task } from '../types/task';

export const sampleTasks: Task[] = [
  {
    id: 'TASK-001',
    title: 'Design login screen',
    description: 'Create wireframes and implement the login page',
    status: 'resolved',
    priority: 'high',
    assignee: 'Alice',
    createdAt: '2026-03-01',
  },
  {
    id: 'TASK-002',
    title: 'Implement user authentication',
    description: 'JWT-based auth with refresh tokens',
    status: 'in-progress',
    priority: 'critical',
    assignee: 'Bob',
    createdAt: '2026-03-03',
  },
  {
    id: 'TASK-003',
    title: 'Build dashboard widgets',
    description: 'KPI cards, charts, and activity feed',
    status: 'open',
    priority: 'medium',
    assignee: 'Charlie',
    createdAt: '2026-03-05',
  },
  {
    id: 'TASK-004',
    title: 'Add notification system',
    description: 'Real-time notifications via WebSocket',
    status: 'review',
    priority: 'medium',
    assignee: 'Alice',
    createdAt: '2026-03-07',
  },
  {
    id: 'TASK-005',
    title: 'Set up CI/CD pipeline',
    description: 'GitHub Actions for build, test, and deploy',
    status: 'open',
    priority: 'low',
    assignee: 'Bob',
    createdAt: '2026-03-10',
  },
];
