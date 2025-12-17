"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type CLICommand = {
  id: string;
  title: string;
  description: string;
  command: string;
  flags?: { flag: string; description: string }[];
  example?: string;
  output?: string;
};

type UseCase = {
  id: string;
  title: string;
  description: string;
  icon: string;
  commands: CLICommand[];
};

const USE_CASES: UseCase[] = [
  {
    id: "code-review",
    title: "Automated Code Review",
    description: "Run AI-powered code reviews on your codebase",
    icon: "🔍",
    commands: [
      {
        id: "review-staged",
        title: "Review staged changes",
        description: "Get AI feedback on your staged git changes",
        command: "cursor -p 'Review the staged changes for bugs, security issues, and code quality' --print",
        flags: [
          { flag: "-p, --prompt", description: "The prompt to send to the AI" },
          { flag: "--print", description: "Print output to stdout instead of applying changes" },
        ],
        example: "git add . && cursor -p 'Review staged changes' --print",
      },
      {
        id: "review-file",
        title: "Review specific file",
        description: "Get detailed review of a specific file",
        command: "cursor src/auth/login.ts -p 'Review this file for security vulnerabilities'",
        flags: [
          { flag: "[file]", description: "Optional file path to focus the review on" },
        ],
      },
      {
        id: "review-pr",
        title: "Review PR changes",
        description: "Review all changes in a PR branch",
        command: "git diff main...HEAD | cursor -p 'Review these changes for a PR'",
        example: "git diff main...feature-branch | cursor -p 'Summarize changes and flag issues'",
      },
    ],
  },
  {
    id: "ci-automation",
    title: "CI/CD Automation",
    description: "Integrate Cursor into your CI pipelines",
    icon: "🔄",
    commands: [
      {
        id: "fix-tests",
        title: "Fix failing tests",
        description: "Automatically fix failing tests in CI",
        command: "cursor -p 'Fix the failing tests' --force",
        flags: [
          { flag: "--force", description: "Apply changes without confirmation (for CI)" },
        ],
        output: "✓ Fixed 3 failing tests in src/auth.test.ts",
      },
      {
        id: "lint-fix",
        title: "Fix lint errors",
        description: "Auto-fix lint issues flagged in CI",
        command: "npm run lint 2>&1 | cursor -p 'Fix these lint errors' --force",
        example: "eslint . --format json | cursor -p 'Fix the lint errors shown'",
      },
      {
        id: "type-errors",
        title: "Fix TypeScript errors",
        description: "Resolve TypeScript compilation errors",
        command: "tsc --noEmit 2>&1 | cursor -p 'Fix the TypeScript errors' --force",
      },
    ],
  },
  {
    id: "documentation",
    title: "Documentation Generation",
    description: "Generate and update documentation automatically",
    icon: "📝",
    commands: [
      {
        id: "readme-update",
        title: "Update README",
        description: "Sync README with code changes",
        command: "cursor -p 'Update README.md to reflect current codebase structure'",
      },
      {
        id: "api-docs",
        title: "Generate API docs",
        description: "Create API documentation from code",
        command: "cursor src/api/ -p 'Generate OpenAPI documentation for these endpoints' --print > docs/api.yaml",
        flags: [
          { flag: "> file", description: "Redirect output to a file" },
        ],
      },
      {
        id: "changelog",
        title: "Generate changelog",
        description: "Create changelog from commit history",
        command: "git log --oneline -20 | cursor -p 'Generate a changelog entry from these commits' --print",
      },
    ],
  },
  {
    id: "scripting",
    title: "Shell Scripting",
    description: "Use Cursor in bash scripts and automation",
    icon: "⚡",
    commands: [
      {
        id: "batch-process",
        title: "Batch process files",
        description: "Process multiple files with a loop",
        command: `for file in src/**/*.ts; do
  cursor "$file" -p 'Add JSDoc comments to exported functions' --force
done`,
      },
      {
        id: "git-hook",
        title: "Pre-commit hook",
        description: "Run Cursor as a git pre-commit hook",
        command: `# .git/hooks/pre-commit
#!/bin/bash
cursor -p 'Review staged changes for issues' --print
if [ $? -ne 0 ]; then
  echo "Code review found issues. Please fix before committing."
  exit 1
fi`,
      },
      {
        id: "watch-mode",
        title: "Watch and process",
        description: "Process files as they change",
        command: `# Using fswatch or similar
fswatch -o src/ | while read; do
  cursor src/ -p 'Check for any obvious bugs in recent changes' --print
done`,
      },
    ],
  },
];

const COMMON_FLAGS = [
  { flag: "-p, --prompt <text>", description: "Prompt to send to the AI" },
  { flag: "--print", description: "Print output instead of applying changes" },
  { flag: "--force", description: "Apply changes without confirmation" },
  { flag: "--json", description: "Output results as JSON" },
  { flag: "--model <name>", description: "Specify which AI model to use" },
  { flag: "-h, --help", description: "Show help information" },
];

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

export function CursorCLIDemo() {
  const [selectedUseCase, setSelectedUseCase] = useState<UseCase>(USE_CASES[0]);
  const [showFlags, setShowFlags] = useState(false);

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
            <h3 className="font-semibold text-violet-600 dark:text-violet-400">Cursor CLI Reference</h3>
            <p className="mt-1 text-sm text-violet-600/80 dark:text-violet-400/80">
              Copy these commands to run in your terminal. The Cursor CLI enables headless AI-powered code operations for automation and scripting.
            </p>
          </div>
        </div>
      </div>

      {/* Use Case Selector */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {USE_CASES.map((useCase) => (
          <button
            key={useCase.id}
            onClick={() => setSelectedUseCase(useCase)}
            className={`rounded-lg border p-4 text-left transition-all ${
              selectedUseCase.id === useCase.id
                ? "border-violet-500 bg-violet-500/10"
                : "border-zinc-200 hover:border-violet-500/50 dark:border-zinc-800"
            }`}
          >
            <div className="text-2xl">{useCase.icon}</div>
            <div className="mt-2 text-sm font-semibold text-zinc-900 dark:text-white">
              {useCase.title}
            </div>
            <div className="mt-1 text-xs text-zinc-500">{useCase.description}</div>
          </button>
        ))}
      </div>

      {/* Commands */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
            {selectedUseCase.title}
          </h3>
          <span className="text-sm text-zinc-500">{selectedUseCase.commands.length} commands</span>
        </div>

        {selectedUseCase.commands.map((cmd, index) => (
          <motion.div
            key={cmd.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
          >
            {/* Command Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <div>
                <h4 className="font-semibold text-zinc-900 dark:text-white">{cmd.title}</h4>
                <p className="mt-0.5 text-sm text-zinc-500">{cmd.description}</p>
              </div>
              <CopyButton text={cmd.command} />
            </div>

            {/* Command Code */}
            <div className="bg-zinc-900 p-4">
              <pre className="overflow-x-auto text-sm text-green-400">
                <code>{cmd.command}</code>
              </pre>
            </div>

            {/* Flags & Example */}
            {(cmd.flags || cmd.example || cmd.output) && (
              <div className="border-t border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-800/50">
                {cmd.flags && (
                  <div className="mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Flags used:</span>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {cmd.flags.map((flag) => (
                        <span
                          key={flag.flag}
                          className="rounded bg-violet-500/10 px-2 py-0.5 text-xs text-violet-600 dark:text-violet-400"
                          title={flag.description}
                        >
                          {flag.flag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {cmd.example && (
                  <div className="mt-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Example:</span>
                    <code className="mt-1 block text-xs text-zinc-600 dark:text-zinc-400">{cmd.example}</code>
                  </div>
                )}
                {cmd.output && (
                  <div className="mt-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Output:</span>
                    <code className="mt-1 block text-xs text-green-600 dark:text-green-400">{cmd.output}</code>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Common Flags Reference */}
      <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <button
          onClick={() => setShowFlags(!showFlags)}
          className="flex w-full items-center justify-between px-4 py-3"
        >
          <h4 className="font-semibold text-zinc-900 dark:text-white">Common Flags Reference</h4>
          <svg
            className={`h-5 w-5 text-zinc-500 transition-transform ${showFlags ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </button>

        {showFlags && (
          <div className="border-t border-zinc-200 p-4 dark:border-zinc-800">
            <div className="grid gap-3 md:grid-cols-2">
              {COMMON_FLAGS.map((flag) => (
                <div key={flag.flag} className="flex items-start gap-2">
                  <code className="shrink-0 rounded bg-zinc-100 px-2 py-0.5 text-xs text-violet-600 dark:bg-zinc-800 dark:text-violet-400">
                    {flag.flag}
                  </code>
                  <span className="text-sm text-zinc-600 dark:text-zinc-400">{flag.description}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Quick Start */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-sm font-semibold text-zinc-900 dark:text-white">Interactive Mode</div>
          <code className="mt-2 block text-xs text-zinc-600 dark:text-zinc-400">
            cursor
          </code>
          <p className="mt-2 text-xs text-zinc-500">Opens Cursor with full UI</p>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-sm font-semibold text-zinc-900 dark:text-white">Headless Mode</div>
          <code className="mt-2 block text-xs text-zinc-600 dark:text-zinc-400">
            cursor -p &quot;prompt&quot;
          </code>
          <p className="mt-2 text-xs text-zinc-500">Run without opening UI</p>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="text-sm font-semibold text-zinc-900 dark:text-white">CI Mode</div>
          <code className="mt-2 block text-xs text-zinc-600 dark:text-zinc-400">
            cursor -p &quot;...&quot; --force
          </code>
          <p className="mt-2 text-xs text-zinc-500">Auto-apply changes</p>
        </div>
      </div>

      {/* Pro Tips */}
      <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
          </svg>
          Pro Tips
        </h4>
        <ul className="mt-2 space-y-1 text-sm text-amber-700 dark:text-amber-300">
          <li>• Pipe output from other commands: <code className="rounded bg-amber-500/20 px-1">git diff | cursor -p &quot;Review&quot;</code></li>
          <li>• Use <code className="rounded bg-amber-500/20 px-1">--print</code> to preview changes before applying</li>
          <li>• Set up shell aliases for common workflows</li>
          <li>• Combine with <code className="rounded bg-amber-500/20 px-1">watch</code> for continuous monitoring</li>
        </ul>
      </div>
    </div>
  );
}
