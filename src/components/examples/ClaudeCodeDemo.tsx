"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type Feature = "commands" | "hooks" | "mcp" | "settings" | "comparison";

type CodeExample = {
  id: string;
  title: string;
  description: string;
  filename: string;
  code: string;
};

const SLASH_COMMANDS: CodeExample[] = [
  {
    id: "review",
    title: "Code Review Command",
    description: "Review staged git changes for issues",
    filename: ".claude/commands/review.md",
    code: `Review the staged git changes. Look for:
- Potential bugs and logic errors
- Security vulnerabilities
- Performance issues
- Code style inconsistencies

Provide actionable feedback with specific line references.`,
  },
  {
    id: "test",
    title: "Test Generator Command",
    description: "Generate tests for a specific file",
    filename: ".claude/commands/test.md",
    code: `Generate comprehensive unit tests for the file: $ARGUMENTS

Include:
- Happy path tests
- Edge cases
- Error handling tests
- Mock external dependencies

Use the existing test framework in the project.`,
  },
  {
    id: "refactor",
    title: "Refactor Command",
    description: "Suggest and apply refactoring improvements",
    filename: ".claude/commands/refactor.md",
    code: `Analyze the current file and suggest refactoring improvements.

Focus on:
- Extracting reusable functions
- Reducing complexity
- Improving readability
- Following SOLID principles

Ask before making changes.`,
  },
];

const HOOKS_EXAMPLES: CodeExample[] = [
  {
    id: "pre-edit",
    title: "Backup Before Edit",
    description: "Create backup before any file modification",
    filename: ".claude/settings.json (hooks section)",
    code: `{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "command": "cp $FILE $FILE.backup"
      }
    ]
  }
}`,
  },
  {
    id: "post-edit",
    title: "Lint After Edit",
    description: "Run linter automatically after edits",
    filename: ".claude/settings.json (hooks section)",
    code: `{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit",
        "command": "eslint --fix $FILE"
      }
    ]
  }
}`,
  },
  {
    id: "session-start",
    title: "Load Context on Start",
    description: "Load project context when session begins",
    filename: ".claude/settings.json (hooks section)",
    code: `{
  "hooks": {
    "SessionStart": [
      {
        "command": "cat .claude/context.md"
      }
    ]
  }
}`,
  },
];

const MCP_EXAMPLES: CodeExample[] = [
  {
    id: "github",
    title: "GitHub Integration",
    description: "Access GitHub repos, PRs, and issues",
    filename: ".claude/settings.json (mcpServers section)",
    code: `{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_TOKEN": "your-github-token"
      }
    }
  }
}`,
  },
  {
    id: "postgres",
    title: "PostgreSQL Integration",
    description: "Query databases directly from Claude Code",
    filename: ".claude/settings.json (mcpServers section)",
    code: `{
  "mcpServers": {
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres"],
      "env": {
        "DATABASE_URL": "postgresql://user:pass@localhost/db"
      }
    }
  }
}`,
  },
  {
    id: "filesystem",
    title: "Extended Filesystem",
    description: "Access files outside the project directory",
    filename: ".claude/settings.json (mcpServers section)",
    code: `{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/path/to/allowed/directory"
      ]
    }
  }
}`,
  },
];

const COMPARISON = {
  features: [
    { name: "IDE Integration", claude: "Terminal-based", cursor: "VS Code fork" },
    { name: "Codebase Context", claude: "Full repo awareness", cursor: "Full repo awareness" },
    { name: "Custom Commands", claude: ".claude/commands/", cursor: ".cursor/rules/" },
    { name: "MCP Servers", claude: "Yes", cursor: "Limited" },
    { name: "Hooks System", claude: "Yes", cursor: "No" },
    { name: "Git Integration", claude: "Built-in", cursor: "Built-in" },
    { name: "Task Management", claude: "TodoWrite tool", cursor: "No native support" },
    { name: "Parallel Agents", claude: "Task tool", cursor: "Worktrees" },
    { name: "Visual Editing", claude: "No", cursor: "Browser tool" },
    { name: "Pricing", claude: "Per-token API", cursor: "$20/month" },
  ],
};

const CLI_COMMANDS = [
  { command: "claude", description: "Start interactive session" },
  { command: "claude -p 'prompt'", description: "Run single prompt" },
  { command: "claude --print", description: "Print output, don't apply" },
  { command: "claude --help", description: "Show all options" },
  { command: "claude /help", description: "In-session help" },
  { command: "claude /init", description: "Initialize CLAUDE.md" },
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

export function ClaudeCodeDemo() {
  const [activeFeature, setActiveFeature] = useState<Feature>("commands");

  const features: { id: Feature; title: string; icon: string }[] = [
    { id: "commands", title: "Slash Commands", icon: "⚡" },
    { id: "hooks", title: "Hooks", icon: "🔗" },
    { id: "mcp", title: "MCP Servers", icon: "🔌" },
    { id: "settings", title: "Quick Reference", icon: "⌨️" },
    { id: "comparison", title: "vs Cursor", icon: "⚖️" },
  ];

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
            <h3 className="font-semibold text-violet-600 dark:text-violet-400">Claude Code Configuration</h3>
            <p className="mt-1 text-sm text-violet-600/80 dark:text-violet-400/80">
              Copy these configurations to set up Claude Code for your workflow. Each example can be added to your project&apos;s <code className="rounded bg-violet-500/20 px-1">.claude/</code> directory.
            </p>
          </div>
        </div>
      </div>

      {/* Feature Tabs */}
      <div className="flex flex-wrap gap-2">
        {features.map((feature) => (
          <button
            key={feature.id}
            onClick={() => setActiveFeature(feature.id)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeFeature === feature.id
                ? "bg-violet-500 text-white"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            <span>{feature.icon}</span>
            {feature.title}
          </button>
        ))}
      </div>

      {/* Slash Commands */}
      {activeFeature === "commands" && (
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Create custom slash commands by adding markdown files to <code className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-800">.claude/commands/</code>. Use them with <code className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-800">/command-name</code>.
          </p>

          {SLASH_COMMANDS.map((cmd, index) => (
            <motion.div
              key={cmd.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
                <div>
                  <div className="flex items-center gap-2">
                    <code className="rounded bg-violet-500/10 px-2 py-0.5 text-sm font-semibold text-violet-600 dark:text-violet-400">
                      /{cmd.id}
                    </code>
                    <span className="font-medium text-zinc-900 dark:text-white">{cmd.title}</span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-500">{cmd.description}</p>
                </div>
                <CopyButton text={cmd.code} />
              </div>
              <div className="border-b border-zinc-200 bg-zinc-50 px-4 py-2 dark:border-zinc-800 dark:bg-zinc-800/50">
                <code className="text-xs text-zinc-500">{cmd.filename}</code>
              </div>
              <div className="bg-zinc-900 p-4">
                <pre className="overflow-x-auto text-sm text-green-400">
                  <code>{cmd.code}</code>
                </pre>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Hooks */}
      {activeFeature === "hooks" && (
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Hooks run shell commands at specific points during Claude Code&apos;s operation. Configure them in your settings file.
          </p>

          {HOOKS_EXAMPLES.map((hook, index) => (
            <motion.div
              key={hook.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-white">{hook.title}</h4>
                  <p className="mt-1 text-sm text-zinc-500">{hook.description}</p>
                </div>
                <CopyButton text={hook.code} />
              </div>
              <div className="bg-zinc-900 p-4">
                <pre className="overflow-x-auto text-sm text-green-400">
                  <code>{hook.code}</code>
                </pre>
              </div>
            </motion.div>
          ))}

          <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4">
            <h4 className="text-sm font-semibold text-amber-600 dark:text-amber-400">Available Hook Events</h4>
            <div className="mt-2 grid gap-2 md:grid-cols-2">
              <div className="text-sm text-amber-700 dark:text-amber-300">• <code>PreToolUse</code> - Before tool execution</div>
              <div className="text-sm text-amber-700 dark:text-amber-300">• <code>PostToolUse</code> - After tool execution</div>
              <div className="text-sm text-amber-700 dark:text-amber-300">• <code>SessionStart</code> - When session begins</div>
              <div className="text-sm text-amber-700 dark:text-amber-300">• <code>SessionEnd</code> - When session ends</div>
            </div>
          </div>
        </div>
      )}

      {/* MCP Servers */}
      {activeFeature === "mcp" && (
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Model Context Protocol (MCP) servers extend Claude Code with access to external services and data sources.
          </p>

          {MCP_EXAMPLES.map((mcp, index) => (
            <motion.div
              key={mcp.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-white">{mcp.title}</h4>
                  <p className="mt-1 text-sm text-zinc-500">{mcp.description}</p>
                </div>
                <CopyButton text={mcp.code} />
              </div>
              <div className="bg-zinc-900 p-4">
                <pre className="overflow-x-auto text-sm text-green-400">
                  <code>{mcp.code}</code>
                </pre>
              </div>
            </motion.div>
          ))}

          <div className="rounded-lg border border-violet-500/30 bg-violet-500/5 p-4">
            <h4 className="text-sm font-semibold text-violet-600 dark:text-violet-400">Popular MCP Servers</h4>
            <div className="mt-2 grid gap-2 md:grid-cols-2 text-sm text-violet-700 dark:text-violet-300">
              <div>• <code>@modelcontextprotocol/server-github</code></div>
              <div>• <code>@modelcontextprotocol/server-postgres</code></div>
              <div>• <code>@modelcontextprotocol/server-filesystem</code></div>
              <div>• <code>@modelcontextprotocol/server-slack</code></div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Reference */}
      {activeFeature === "settings" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <h4 className="font-semibold text-zinc-900 dark:text-white">CLI Commands</h4>
            <div className="mt-3 space-y-2">
              {CLI_COMMANDS.map((cmd) => (
                <div key={cmd.command} className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-800">
                  <code className="text-sm text-violet-600 dark:text-violet-400">{cmd.command}</code>
                  <span className="text-sm text-zinc-500">{cmd.description}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <h4 className="font-semibold text-zinc-900 dark:text-white">Directory Structure</h4>
            <div className="mt-3 rounded-lg bg-zinc-900 p-4">
              <pre className="text-sm text-green-400">
{`project/
├── .claude/
│   ├── commands/      # Custom slash commands
│   │   └── review.md
│   ├── settings.json  # Hooks, MCP servers
│   └── context.md     # Project context
├── CLAUDE.md          # Project instructions
└── ...`}
              </pre>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="text-sm font-semibold text-zinc-900 dark:text-white">Keyboard Shortcuts</div>
              <div className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                <div><kbd className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-800">Ctrl+C</kbd> Cancel current operation</div>
                <div><kbd className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-800">Ctrl+D</kbd> End session</div>
                <div><kbd className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-800">↑/↓</kbd> Navigate history</div>
              </div>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="text-sm font-semibold text-zinc-900 dark:text-white">Built-in Commands</div>
              <div className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                <div><code className="text-violet-600 dark:text-violet-400">/help</code> Show help</div>
                <div><code className="text-violet-600 dark:text-violet-400">/clear</code> Clear conversation</div>
                <div><code className="text-violet-600 dark:text-violet-400">/init</code> Create CLAUDE.md</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Comparison */}
      {activeFeature === "comparison" && (
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Both tools excel at AI-assisted coding but have different strengths. Choose based on your workflow preferences.
          </p>

          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
                  <th className="px-4 py-3 text-left font-semibold text-zinc-900 dark:text-white">Feature</th>
                  <th className="px-4 py-3 text-left font-semibold text-violet-600 dark:text-violet-400">Claude Code</th>
                  <th className="px-4 py-3 text-left font-semibold text-blue-600 dark:text-blue-400">Cursor</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-zinc-900">
                {COMPARISON.features.map((feature, i) => (
                  <tr key={feature.name} className={i % 2 === 0 ? "bg-zinc-50/50 dark:bg-zinc-800/30" : ""}>
                    <td className="px-4 py-2 font-medium text-zinc-900 dark:text-white">{feature.name}</td>
                    <td className="px-4 py-2 text-zinc-600 dark:text-zinc-400">{feature.claude}</td>
                    <td className="px-4 py-2 text-zinc-600 dark:text-zinc-400">{feature.cursor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-violet-500/30 bg-violet-500/5 p-4">
              <h4 className="font-semibold text-violet-600 dark:text-violet-400">Best for Claude Code</h4>
              <ul className="mt-2 space-y-1 text-sm text-violet-700 dark:text-violet-300">
                <li>• Terminal-first workflows</li>
                <li>• CI/CD automation</li>
                <li>• Custom hooks and integrations</li>
                <li>• MCP server extensibility</li>
              </ul>
            </div>
            <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
              <h4 className="font-semibold text-blue-600 dark:text-blue-400">Best for Cursor</h4>
              <ul className="mt-2 space-y-1 text-sm text-blue-700 dark:text-blue-300">
                <li>• Visual IDE experience</li>
                <li>• Browser-based editing</li>
                <li>• Inline code suggestions</li>
                <li>• Team collaboration features</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
