"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type TaskStatus = "pending" | "running" | "completed" | "merging" | "merged";

type Task = {
  id: string;
  title: string;
  description: string;
  branch: string;
  status: TaskStatus;
  progress: number;
  files: string[];
  logs: string[];
};

const INITIAL_TASKS: Task[] = [
  {
    id: "1",
    title: "Add User Authentication",
    description: "Implement login and signup flows with JWT tokens",
    branch: "feature/auth",
    status: "pending",
    progress: 0,
    files: ["src/auth/login.tsx", "src/auth/signup.tsx", "src/lib/jwt.ts"],
    logs: [],
  },
  {
    id: "2",
    title: "Create Dashboard UI",
    description: "Build the main dashboard with charts and stats",
    branch: "feature/dashboard",
    status: "pending",
    progress: 0,
    files: ["src/pages/dashboard.tsx", "src/components/Chart.tsx", "src/components/StatCard.tsx"],
    logs: [],
  },
  {
    id: "3",
    title: "API Integration",
    description: "Connect frontend to backend REST API",
    branch: "feature/api",
    status: "pending",
    progress: 0,
    files: ["src/lib/api.ts", "src/hooks/useApi.ts", "src/types/api.d.ts"],
    logs: [],
  },
  {
    id: "4",
    title: "Add Unit Tests",
    description: "Write comprehensive tests for core functionality",
    branch: "feature/tests",
    status: "pending",
    progress: 0,
    files: ["tests/auth.test.ts", "tests/api.test.ts", "tests/dashboard.test.ts"],
    logs: [],
  },
];

const LOG_MESSAGES = [
  "Analyzing codebase structure...",
  "Reading existing files...",
  "Planning implementation approach...",
  "Creating new file...",
  "Writing component code...",
  "Adding type definitions...",
  "Implementing business logic...",
  "Adding error handling...",
  "Running linter...",
  "Fixing lint errors...",
  "Running tests...",
  "All tests passing!",
  "Creating commit...",
  "Ready for review!",
];

const STATUS_COLORS: Record<TaskStatus, string> = {
  pending: "bg-zinc-500",
  running: "bg-blue-500",
  completed: "bg-green-500",
  merging: "bg-amber-500",
  merged: "bg-violet-500",
};

const STATUS_LABELS: Record<TaskStatus, string> = {
  pending: "Pending",
  running: "Working",
  completed: "Ready",
  merging: "Merging",
  merged: "Merged",
};

export function WorktreesDemo() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const intervalRefs = useRef<Record<string, NodeJS.Timeout>>({});

  const startTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, status: "running" as TaskStatus, logs: ["Starting worktree agent..."] } : t
      )
    );

    let logIndex = 0;
    intervalRefs.current[taskId] = setInterval(() => {
      setTasks((prev) =>
        prev.map((t) => {
          if (t.id !== taskId) return t;

          const newProgress = Math.min(t.progress + Math.random() * 15, 100);
          const newLogs = [...t.logs];

          if (logIndex < LOG_MESSAGES.length && Math.random() > 0.5) {
            newLogs.push(LOG_MESSAGES[logIndex]);
            logIndex++;
          }

          if (newProgress >= 100) {
            clearInterval(intervalRefs.current[taskId]);
            return { ...t, progress: 100, status: "completed" as TaskStatus, logs: [...newLogs, "Task completed!"] };
          }

          return { ...t, progress: newProgress, logs: newLogs };
        })
      );
    }, 500);
  };

  const startAllTasks = () => {
    setIsRunning(true);
    tasks.forEach((task) => {
      if (task.status === "pending") {
        setTimeout(() => startTask(task.id), Math.random() * 1000);
      }
    });
  };

  const mergeTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, status: "merging" as TaskStatus } : t
      )
    );

    setTimeout(() => {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId ? { ...t, status: "merged" as TaskStatus, logs: [...t.logs, "Merged to main branch!"] } : t
        )
      );
    }, 1500);
  };

  const resetDemo = () => {
    Object.values(intervalRefs.current).forEach(clearInterval);
    intervalRefs.current = {};
    setTasks(INITIAL_TASKS);
    setIsRunning(false);
    setSelectedTask(null);
  };

  const completedCount = tasks.filter((t) => t.status === "completed" || t.status === "merged" || t.status === "merging").length;
  const mergedCount = tasks.filter((t) => t.status === "merged").length;

  useEffect(() => {
    return () => {
      Object.values(intervalRefs.current).forEach(clearInterval);
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-2xl font-bold text-zinc-900 dark:text-white">{tasks.length}</div>
          <div className="text-sm text-zinc-500">Total Tasks</div>
        </div>
        <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
          <div className="text-2xl font-bold text-blue-600">{tasks.filter((t) => t.status === "running").length}</div>
          <div className="text-sm text-blue-600/70">Running</div>
        </div>
        <div className="rounded-lg border border-green-500/30 bg-green-500/5 p-4">
          <div className="text-2xl font-bold text-green-600">{completedCount}</div>
          <div className="text-sm text-green-600/70">Completed</div>
        </div>
        <div className="rounded-lg border border-violet-500/30 bg-violet-500/5 p-4">
          <div className="text-2xl font-bold text-violet-600">{mergedCount}</div>
          <div className="text-sm text-violet-600/70">Merged</div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        <button
          onClick={startAllTasks}
          disabled={isRunning}
          className="flex items-center gap-2 rounded-lg bg-violet-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-600 disabled:opacity-50"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
          </svg>
          Start All Parallel Agents
        </button>
        <button
          onClick={resetDemo}
          className="flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
          </svg>
          Reset
        </button>
      </div>

      {/* Task Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {tasks.map((task) => (
          <motion.div
            key={task.id}
            layout
            className={`cursor-pointer rounded-xl border p-4 transition-all ${
              selectedTask?.id === task.id
                ? "border-violet-500 ring-2 ring-violet-500/20"
                : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700"
            } bg-white dark:bg-zinc-900`}
            onClick={() => setSelectedTask(task)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${STATUS_COLORS[task.status]}`} />
                  <span className="text-xs font-medium text-zinc-500">{STATUS_LABELS[task.status]}</span>
                </div>
                <h3 className="mt-1 font-semibold text-zinc-900 dark:text-white">{task.title}</h3>
                <p className="mt-1 text-sm text-zinc-500">{task.description}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <code className="rounded bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                  {task.branch}
                </code>
                {task.status === "completed" && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      mergeTask(task.id);
                    }}
                    className="rounded bg-green-500 px-2 py-1 text-xs font-medium text-white hover:bg-green-600"
                  >
                    Merge
                  </button>
                )}
              </div>
            </div>

            {/* Progress Bar */}
            {(task.status === "running" || task.status === "completed") && (
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span>Progress</span>
                  <span>{Math.round(task.progress)}%</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${task.progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            )}

            {/* Files */}
            <div className="mt-3 flex flex-wrap gap-1">
              {task.files.map((file) => (
                <span
                  key={file}
                  className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                >
                  {file.split("/").pop()}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Task Detail Panel */}
      <AnimatePresence>
        {selectedTask && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="rounded-xl border border-zinc-200 bg-zinc-900 p-4 dark:border-zinc-800"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-white">
                Agent Logs: {selectedTask.title}
              </h3>
              <button
                onClick={() => setSelectedTask(null)}
                className="text-zinc-400 hover:text-white"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="mt-4 h-48 overflow-auto rounded bg-black/50 p-3 font-mono text-sm">
              {selectedTask.logs.length > 0 ? (
                selectedTask.logs.map((log, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-green-400"
                  >
                    <span className="text-zinc-500">[{new Date().toLocaleTimeString()}]</span> {log}
                  </motion.div>
                ))
              ) : (
                <span className="text-zinc-500">Waiting to start...</span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Git Graph Visualization */}
      <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <h3 className="mb-4 text-sm font-semibold text-zinc-900 dark:text-white">Branch Visualization</h3>
        <div className="relative">
          {/* Main branch line */}
          <div className="absolute left-4 top-0 h-full w-0.5 bg-zinc-300 dark:bg-zinc-700" />

          {/* Main branch */}
          <div className="relative flex items-center gap-3 py-2 pl-8">
            <div className="absolute left-3 h-3 w-3 rounded-full border-2 border-zinc-400 bg-white dark:bg-zinc-900" />
            <span className="font-mono text-sm font-semibold text-zinc-900 dark:text-white">main</span>
          </div>

          {/* Feature branches */}
          {tasks.map((task, i) => (
            <div key={task.id} className="relative py-2 pl-8">
              {/* Branch line */}
              <svg className="absolute left-4 -top-2" width="24" height="32" viewBox="0 0 24 32">
                <path
                  d="M0 0 Q 0 16, 20 16"
                  fill="none"
                  stroke={task.status === "merged" ? "#8b5cf6" : task.status === "running" ? "#3b82f6" : "#71717a"}
                  strokeWidth="2"
                />
              </svg>
              <div className="flex items-center gap-3">
                <div
                  className={`h-3 w-3 rounded-full ${
                    task.status === "merged"
                      ? "bg-violet-500"
                      : task.status === "completed" || task.status === "merging"
                      ? "bg-green-500"
                      : task.status === "running"
                      ? "bg-blue-500"
                      : "bg-zinc-400"
                  }`}
                />
                <span className={`font-mono text-sm ${task.status === "merged" ? "text-violet-500 line-through" : "text-zinc-600 dark:text-zinc-400"}`}>
                  {task.branch}
                </span>
                {task.status === "running" && (
                  <motion.span
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="text-xs text-blue-500"
                  >
                    working...
                  </motion.span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
