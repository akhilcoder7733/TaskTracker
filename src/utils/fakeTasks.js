// src/utils/fakeTasks.js
const now = Date.now();

const fakeTasks = [
  {
    id: "t1",
    title: "Design landing page",
    description: "Create hero section and responsive layout",
    priority: "High",
    createdAt: now - 1000 * 60 * 60 * 2, // 2 hours ago
    dueAt: now + 1000 * 60 * 60 * 5, // 5 hours from now
    subtasks: 3,
    completedSubtasks: 1,
  },
  {
    id: "t2",
    title: "Write unit tests",
    description: "Cover reducers and utils, aim 80% coverage",
    priority: "Medium",
    createdAt: now - 1000 * 60 * 60 * 24, // 1 day ago
    dueAt: now + 1000 * 60 * 60 * 48, // 2 days
    subtasks: 5,
    completedSubtasks: 2,
  },
  {
    id: "t3",
    title: "Client meeting",
    description: "Weekly sync: demo new features",
    priority: "Low",
    createdAt: now - 1000 * 60 * 30, // 30 minutes ago
    dueAt: now + 1000 * 60 * 90, // 1.5 hours
    subtasks: 1,
    completedSubtasks: 0,
  },
  {
    id: "t4",
    title: "Refactor auth flow",
    description: "Simplify auth hooks and add tests",
    priority: "High",
    createdAt: now - 1000 * 60 * 60 * 3, // 3 hours ago
    dueAt: now + 1000 * 60 * 60 * 72, // 3 days
    subtasks: 4,
    completedSubtasks: 4,
  },
];

export default fakeTasks;
