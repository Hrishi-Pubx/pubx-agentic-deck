"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type CommandResult = {
  type: "input" | "output" | "thinking" | "diff" | "success" | "error";
  content: string;
};

type Scenario = {
  id: string;
  title: string;
  description: string;
  prompt: string;
  commands: CommandResult[];
};

const SCENARIOS: Scenario[] = [
  {
    id: "code-review",
    title: "Automated Code Review",
    description: "Run AI code review on a PR",
    prompt: "cursor -p 'Review this code for bugs and security issues' --force",
    commands: [
      { type: "input", content: "$ cursor -p 'Review this code for bugs and security issues' --force" },
      { type: "thinking", content: "Analyzing codebase..." },
      { type: "thinking", content: "Reading src/auth/login.ts..." },
      { type: "thinking", content: "Checking for security vulnerabilities..." },
      { type: "output", content: "## Code Review Report\n\n### Security Issues Found:\n\n**1. SQL Injection Risk** (High)\nFile: src/api/users.ts:45\n```ts\nconst query = `SELECT * FROM users WHERE id = ${userId}`\n```\nFix: Use parameterized queries instead.\n\n**2. Missing Input Validation** (Medium)\nFile: src/auth/login.ts:23\nUser input is passed directly to database without sanitization.\n\n### Recommendations:\n- Add input validation middleware\n- Use prepared statements for all DB queries\n- Implement rate limiting on auth endpoints" },
      { type: "success", content: "Review complete. 2 issues found." },
    ],
  },
  {
    id: "fix-ci",
    title: "Fix CI Failures",
    description: "Automatically fix failing tests",
    prompt: "cursor -p 'Fix the failing tests' --force",
    commands: [
      { type: "input", content: "$ cursor -p 'Fix the failing tests' --force" },
      { type: "thinking", content: "Running test suite..." },
      { type: "error", content: "FAIL tests/auth.test.ts\n  ✕ should validate email format (15ms)\n  ✕ should hash password correctly (8ms)" },
      { type: "thinking", content: "Analyzing test failures..." },
      { type: "thinking", content: "Reading src/utils/validation.ts..." },
      { type: "output", content: "Found issues:\n1. Email regex is missing TLD validation\n2. Password hash function using deprecated bcrypt rounds" },
      { type: "diff", content: "--- src/utils/validation.ts\n+++ src/utils/validation.ts\n@@ -5,7 +5,7 @@\n export function validateEmail(email: string) {\n-  const regex = /^[^\\s@]+@[^\\s@]+$/\n+  const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/\n   return regex.test(email)\n }" },
      { type: "diff", content: "--- src/auth/password.ts\n+++ src/auth/password.ts\n@@ -3,7 +3,7 @@\n import bcrypt from 'bcrypt'\n \n export async function hashPassword(password: string) {\n-  return bcrypt.hash(password, 8)\n+  return bcrypt.hash(password, 12)\n }" },
      { type: "thinking", content: "Applying fixes..." },
      { type: "thinking", content: "Running tests again..." },
      { type: "success", content: "All tests passing! ✓ 2 files modified" },
    ],
  },
  {
    id: "update-docs",
    title: "Update Documentation",
    description: "Sync docs with code changes",
    prompt: "cursor -p 'Update API docs to match implementation' --force",
    commands: [
      { type: "input", content: "$ cursor -p 'Update API docs to match implementation' --force" },
      { type: "thinking", content: "Scanning API endpoints..." },
      { type: "thinking", content: "Comparing with documentation..." },
      { type: "output", content: "Documentation gaps found:\n- POST /api/users missing 'role' parameter\n- GET /api/products has new 'category' filter\n- DELETE /api/orders returns different status code" },
      { type: "diff", content: "--- docs/api/users.md\n+++ docs/api/users.md\n@@ -15,6 +15,7 @@ POST /api/users\n | name     | string | required | User's full name    |\n | email    | string | required | User's email        |\n | password | string | required | Minimum 8 characters|\n+| role     | string | optional | 'user' or 'admin'   |" },
      { type: "success", content: "Documentation updated. 3 files modified." },
    ],
  },
  {
    id: "secret-audit",
    title: "Secret Audit",
    description: "Scan for hardcoded secrets",
    prompt: "cursor -p 'Audit codebase for secrets' --force --output-format json",
    commands: [
      { type: "input", content: "$ cursor -p 'Audit codebase for secrets' --force --output-format json" },
      { type: "thinking", content: "Scanning files for patterns..." },
      { type: "thinking", content: "Checking environment variables..." },
      { type: "thinking", content: "Analyzing configuration files..." },
      { type: "error", content: "⚠️  Potential secrets found!" },
      { type: "output", content: "{\n  \"findings\": [\n    {\n      \"severity\": \"HIGH\",\n      \"type\": \"API_KEY\",\n      \"file\": \"src/config/stripe.ts\",\n      \"line\": 3,\n      \"match\": \"sk_live_*****\"\n    },\n    {\n      \"severity\": \"MEDIUM\",\n      \"type\": \"DATABASE_URL\",\n      \"file\": \"docker-compose.yml\",\n      \"line\": 12,\n      \"match\": \"postgresql://admin:password123@...\"\n    }\n  ],\n  \"recommendations\": [\n    \"Move secrets to environment variables\",\n    \"Use a secrets manager like Vault\",\n    \"Add files to .gitignore\"\n  ]\n}" },
      { type: "success", content: "Audit complete. 2 secrets found." },
    ],
  },
];

export function CursorCLIDemo() {
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(SCENARIOS[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [visibleCommands, setVisibleCommands] = useState<CommandResult[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const terminalRef = useRef<HTMLDivElement>(null);

  const runScenario = () => {
    setIsRunning(true);
    setVisibleCommands([]);
    setCurrentIndex(0);
  };

  useEffect(() => {
    if (!isRunning || currentIndex >= selectedScenario.commands.length) {
      if (currentIndex >= selectedScenario.commands.length) {
        setIsRunning(false);
      }
      return;
    }

    const delay = selectedScenario.commands[currentIndex].type === "thinking" ? 800 :
                  selectedScenario.commands[currentIndex].type === "diff" ? 1200 : 600;

    const timer = setTimeout(() => {
      setVisibleCommands((prev) => [...prev, selectedScenario.commands[currentIndex]]);
      setCurrentIndex((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [isRunning, currentIndex, selectedScenario.commands]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [visibleCommands]);

  const resetDemo = () => {
    setIsRunning(false);
    setVisibleCommands([]);
    setCurrentIndex(0);
  };

  return (
    <div className="space-y-6">
      {/* Scenario Selector */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {SCENARIOS.map((scenario) => (
          <button
            key={scenario.id}
            onClick={() => {
              setSelectedScenario(scenario);
              resetDemo();
            }}
            className={`rounded-lg border p-3 text-left transition-all ${
              selectedScenario.id === scenario.id
                ? "border-violet-500 bg-violet-500/10"
                : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700"
            }`}
          >
            <div className="text-sm font-semibold text-zinc-900 dark:text-white">
              {scenario.title}
            </div>
            <div className="mt-1 text-xs text-zinc-500">{scenario.description}</div>
          </button>
        ))}
      </div>

      {/* Command Display */}
      <div className="rounded-lg border border-zinc-200 bg-zinc-100 p-3 dark:border-zinc-800 dark:bg-zinc-800">
        <code className="text-sm text-zinc-700 dark:text-zinc-300">
          {selectedScenario.prompt}
        </code>
      </div>

      {/* Terminal */}
      <div className="overflow-hidden rounded-xl border border-zinc-700 bg-zinc-900">
        {/* Terminal Header */}
        <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-2">
          <div className="h-3 w-3 rounded-full bg-red-500" />
          <div className="h-3 w-3 rounded-full bg-amber-500" />
          <div className="h-3 w-3 rounded-full bg-green-500" />
          <span className="ml-4 text-sm text-zinc-500">Terminal</span>
        </div>

        {/* Terminal Body */}
        <div ref={terminalRef} className="h-96 overflow-auto p-4 font-mono text-sm">
          <AnimatePresence>
            {visibleCommands.map((cmd, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-2"
              >
                {cmd.type === "input" && (
                  <div className="text-green-400">{cmd.content}</div>
                )}
                {cmd.type === "thinking" && (
                  <div className="flex items-center gap-2 text-zinc-500">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    >
                      ⟳
                    </motion.span>
                    {cmd.content}
                  </div>
                )}
                {cmd.type === "output" && (
                  <div className="whitespace-pre-wrap text-zinc-300">{cmd.content}</div>
                )}
                {cmd.type === "diff" && (
                  <div className="mt-2 rounded border border-zinc-700 bg-zinc-800 p-2">
                    {cmd.content.split("\n").map((line, j) => (
                      <div
                        key={j}
                        className={
                          line.startsWith("+")
                            ? "text-green-400"
                            : line.startsWith("-")
                            ? "text-red-400"
                            : line.startsWith("@@")
                            ? "text-cyan-400"
                            : "text-zinc-400"
                        }
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                )}
                {cmd.type === "success" && (
                  <div className="mt-2 flex items-center gap-2 text-green-400">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {cmd.content}
                  </div>
                )}
                {cmd.type === "error" && (
                  <div className="text-red-400">{cmd.content}</div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {visibleCommands.length === 0 && (
            <div className="text-zinc-500">
              Click "Run Command" to start the simulation...
            </div>
          )}

          {isRunning && currentIndex < selectedScenario.commands.length && (
            <motion.span
              animate={{ opacity: [0, 1] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block h-4 w-2 bg-green-400"
            />
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        <button
          onClick={runScenario}
          disabled={isRunning}
          className="flex items-center gap-2 rounded-lg bg-violet-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-600 disabled:opacity-50"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
          </svg>
          Run Command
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

      {/* Features Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-white">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-violet-100 text-violet-600 dark:bg-violet-900 dark:text-violet-400">
              -p
            </span>
            Prompt Flag
          </div>
          <p className="mt-2 text-sm text-zinc-500">
            Pass prompts directly for non-interactive use
          </p>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-white">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-violet-100 text-violet-600 dark:bg-violet-900 dark:text-violet-400">
              --force
            </span>
            Force Flag
          </div>
          <p className="mt-2 text-sm text-zinc-500">
            Skip confirmations for automation pipelines
          </p>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-white">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-violet-100 text-violet-600 dark:bg-violet-900 dark:text-violet-400">
              --output
            </span>
            Output Format
          </div>
          <p className="mt-2 text-sm text-zinc-500">
            Get JSON, markdown, or plain text output
          </p>
        </div>
      </div>
    </div>
  );
}
