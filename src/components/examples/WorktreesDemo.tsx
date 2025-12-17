"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type Command = {
  id: string;
  title: string;
  description: string;
  command: string;
  explanation: string[];
};

type WorktreeTask = {
  id: string;
  title: string;
  description: string;
  branch: string;
  commands: Command[];
};

const WORKTREE_TASKS: WorktreeTask[] = [
  {
    id: "setup",
    title: "Setup Parallel Worktrees",
    description: "Create isolated working directories for parallel development",
    branch: "main",
    commands: [
      {
        id: "list",
        title: "List existing worktrees",
        description: "See what worktrees already exist",
        command: "git worktree list",
        explanation: [
          "Shows all worktrees linked to this repository",
          "Main worktree is always listed first",
          "Each entry shows path, HEAD commit, and branch",
        ],
      },
      {
        id: "add-feature",
        title: "Create feature worktree",
        description: "Add a new worktree for feature development",
        command: "git worktree add ../my-app-feature feature/auth",
        explanation: [
          "../my-app-feature - Directory where worktree will be created",
          "feature/auth - Branch to checkout (created if doesn't exist)",
          "Each worktree has its own working directory and index",
        ],
      },
      {
        id: "add-bugfix",
        title: "Create bugfix worktree",
        description: "Add a worktree for urgent bugfix",
        command: "git worktree add ../my-app-bugfix -b hotfix/urgent-fix main",
        explanation: [
          "-b hotfix/urgent-fix - Create new branch from main",
          "Useful for hotfixes while keeping feature work intact",
          "Both worktrees share the same .git directory",
        ],
      },
    ],
  },
  {
    id: "parallel",
    title: "Run Parallel Cursor Agents",
    description: "Open each worktree in Cursor and run agents simultaneously",
    branch: "feature/*",
    commands: [
      {
        id: "open-worktrees",
        title: "Open worktrees in Cursor",
        description: "Launch Cursor in each worktree directory",
        command: `# Terminal 1: Feature work
cd ../my-app-feature && cursor .

# Terminal 2: Bugfix work
cd ../my-app-bugfix && cursor .

# Terminal 3: Main branch tests
cd ../my-app && cursor .`,
        explanation: [
          "Each Cursor instance has isolated file state",
          "AI agents can work in parallel without conflicts",
          "Changes in one worktree don't affect others",
        ],
      },
      {
        id: "run-agents",
        title: "Start agents in each instance",
        description: "Run Cursor Composer in each window",
        command: `# In each Cursor window:
# 1. Open Composer (Cmd+I / Ctrl+I)
# 2. Describe the task:

"Implement user authentication with JWT tokens"
"Fix the critical bug in checkout flow"
"Add unit tests for the payment module"`,
        explanation: [
          "Each agent works independently",
          "No merge conflicts during development",
          "Faster iteration on multiple features",
        ],
      },
    ],
  },
  {
    id: "merge",
    title: "Merge and Cleanup",
    description: "Merge completed work and remove worktrees",
    branch: "main",
    commands: [
      {
        id: "merge-feature",
        title: "Merge completed feature",
        description: "Merge feature branch back to main",
        command: `# From main worktree
git checkout main
git merge feature/auth --no-ff -m "feat: add user authentication"`,
        explanation: [
          "--no-ff creates a merge commit for history clarity",
          "Merge from main worktree to avoid conflicts",
          "Review changes before merging",
        ],
      },
      {
        id: "remove-worktree",
        title: "Remove worktree",
        description: "Clean up after merging",
        command: `git worktree remove ../my-app-feature
git branch -d feature/auth`,
        explanation: [
          "Removes the worktree directory",
          "Branch can be deleted after merge",
          "Use -D instead of -d to force delete unmerged branch",
        ],
      },
      {
        id: "prune",
        title: "Prune stale worktrees",
        description: "Clean up orphaned worktree references",
        command: "git worktree prune",
        explanation: [
          "Removes references to deleted worktree directories",
          "Safe to run periodically",
          "No data loss - only cleans up metadata",
        ],
      },
    ],
  },
];

const CURSOR_RULES_EXAMPLE = `# .cursor/rules/worktree.mdc
---
description: Rules for parallel worktree development
globs: ["**/*"]
---

## Worktree Context

This worktree is for: {{FEATURE_NAME}}
Branch: {{BRANCH_NAME}}
Parent: main

## Guidelines

- Focus only on files related to this feature
- Don't modify shared configuration without coordination
- Run tests before committing: \`npm test\`
- Commit frequently with descriptive messages`;

function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copy}
      className="flex items-center gap-1 rounded-lg bg-violet-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-violet-600"
    >
      {copied ? (
        <>
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
          Copied!
        </>
      ) : (
        <>
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
          </svg>
          {label}
        </>
      )}
    </button>
  );
}

export function WorktreesDemo() {
  const [selectedTask, setSelectedTask] = useState<WorktreeTask>(WORKTREE_TASKS[0]);
  const [showRules, setShowRules] = useState(false);

  return (
    <div className="space-y-6">
      {/* Info Banner */}
      <div className="rounded-xl border border-violet-500/30 bg-violet-500/5 p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/20">
            <svg className="h-4 w-4 text-violet-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-violet-600 dark:text-violet-400">Git Worktrees + Parallel Agents</h3>
            <p className="mt-1 text-sm text-violet-600/80 dark:text-violet-400/80">
              Copy these commands to run in your terminal. Each command is designed to work with Cursor&apos;s AI agents for parallel development.
            </p>
          </div>
        </div>
      </div>

      {/* Task Selector */}
      <div className="flex flex-wrap gap-2">
        {WORKTREE_TASKS.map((task) => (
          <button
            key={task.id}
            onClick={() => setSelectedTask(task)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              selectedTask.id === task.id
                ? "bg-violet-500 text-white"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            }`}
          >
            {task.title}
          </button>
        ))}
      </div>

      {/* Task Header */}
      <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{selectedTask.title}</h3>
            <p className="mt-1 text-sm text-zinc-500">{selectedTask.description}</p>
          </div>
          <code className="rounded-lg bg-zinc-100 px-3 py-1 text-sm text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
            {selectedTask.branch}
          </code>
        </div>
      </div>

      {/* Commands */}
      <div className="space-y-4">
        {selectedTask.commands.map((cmd, index) => (
          <motion.div
            key={cmd.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
          >
            {/* Command Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-500 text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <h4 className="font-semibold text-zinc-900 dark:text-white">{cmd.title}</h4>
                </div>
                <p className="mt-1 pl-8 text-sm text-zinc-500">{cmd.description}</p>
              </div>
              <CopyButton text={cmd.command} />
            </div>

            {/* Command Code */}
            <div className="bg-zinc-900 p-4">
              <pre className="overflow-x-auto text-sm text-green-400">
                <code>{cmd.command}</code>
              </pre>
            </div>

            {/* Explanation */}
            <div className="border-t border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-800/50">
              <ul className="space-y-1">
                {cmd.explanation.map((line, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="mt-1 text-violet-500">•</span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Cursor Rules Section */}
      <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
        <div className="flex items-center justify-between">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
            </svg>
            Pro Tip: Cursor Rules for Worktrees
          </h4>
          <button
            onClick={() => setShowRules(!showRules)}
            className="text-xs font-medium text-amber-600 hover:underline dark:text-amber-400"
          >
            {showRules ? "Hide" : "Show"} Example
          </button>
        </div>
        <p className="mt-2 text-sm text-amber-700 dark:text-amber-300">
          Create a .cursor/rules/worktree.mdc file in each worktree to give the AI context about what it should focus on.
        </p>

        {showRules && (
          <div className="mt-4 rounded-lg border border-amber-500/30 bg-zinc-900">
            <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-2">
              <span className="text-xs text-zinc-400">.cursor/rules/worktree.mdc</span>
              <CopyButton text={CURSOR_RULES_EXAMPLE} label="Copy" />
            </div>
            <pre className="overflow-x-auto p-3 text-xs text-amber-300">
              <code>{CURSOR_RULES_EXAMPLE}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Visual Diagram */}
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h4 className="mb-4 text-sm font-semibold text-zinc-900 dark:text-white">Worktree Architecture</h4>
        <div className="flex items-center justify-center">
          <div className="space-y-4">
            {/* Main repo */}
            <div className="flex items-center gap-4">
              <div className="w-32 rounded-lg border-2 border-violet-500 bg-violet-500/10 p-3 text-center">
                <div className="text-xs font-medium text-violet-600 dark:text-violet-400">my-app/</div>
                <div className="mt-1 text-[10px] text-zinc-500">main branch</div>
                <div className="mt-1 text-[10px] text-zinc-500">.git/ (shared)</div>
              </div>
              <div className="text-zinc-400">←</div>
              <div className="rounded bg-zinc-100 px-2 py-1 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                Primary worktree
              </div>
            </div>

            {/* Branching lines */}
            <div className="flex gap-8 pl-8">
              <div className="border-l-2 border-dashed border-zinc-300 pl-4 dark:border-zinc-700">
                <div className="w-32 rounded-lg border border-blue-500/50 bg-blue-500/5 p-3 text-center">
                  <div className="text-xs font-medium text-blue-600 dark:text-blue-400">my-app-feature/</div>
                  <div className="mt-1 text-[10px] text-zinc-500">feature/auth</div>
                </div>
              </div>
              <div className="border-l-2 border-dashed border-zinc-300 pl-4 dark:border-zinc-700">
                <div className="w-32 rounded-lg border border-green-500/50 bg-green-500/5 p-3 text-center">
                  <div className="text-xs font-medium text-green-600 dark:text-green-400">my-app-bugfix/</div>
                  <div className="mt-1 text-[10px] text-zinc-500">hotfix/urgent</div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-4 flex items-center justify-center gap-6 text-xs text-zinc-500">
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-violet-500" />
                <span>Cursor Instance 1</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <span>Cursor Instance 2</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span>Cursor Instance 3</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Reference */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-sm font-semibold text-zinc-900 dark:text-white">Create</div>
          <code className="mt-2 block text-xs text-zinc-600 dark:text-zinc-400">
            git worktree add &lt;path&gt; &lt;branch&gt;
          </code>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-sm font-semibold text-zinc-900 dark:text-white">List</div>
          <code className="mt-2 block text-xs text-zinc-600 dark:text-zinc-400">
            git worktree list
          </code>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-sm font-semibold text-zinc-900 dark:text-white">Remove</div>
          <code className="mt-2 block text-xs text-zinc-600 dark:text-zinc-400">
            git worktree remove &lt;path&gt;
          </code>
        </div>
      </div>
    </div>
  );
}
