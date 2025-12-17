export type ExampleDemo = {
  title: string;
  description: string;
  steps?: string[];
  code?: {
    language: "bash" | "text" | "ts" | "tsx" | "json" | "md" | "yaml";
    value: string;
  };
  video?: {
    src: string;
    caption?: string;
  };
  tips?: string[];
};

export type ExamplePage = {
  slug: string;
  tool: string;
  title: string;
  tagline: string;
  description: string;
  icon: "worktrees" | "browser" | "debug" | "grab" | "cli" | "claude";
  demos: ExampleDemo[];
  tryItYourself?: {
    title: string;
    instructions: string[];
    code?: {
      language: "bash" | "text" | "ts" | "tsx" | "json" | "md" | "yaml";
      value: string;
    };
  };
  resources: { label: string; href: string }[];
};

export const EXAMPLES: ExamplePage[] = [
  {
    slug: "worktrees",
    tool: "Cursor",
    title: "Parallel Agents & Worktrees",
    tagline: "Run multiple agents in isolated git worktrees",
    description:
      "Worktrees let you spawn multiple AI agents that work in parallel on different features, each in their own isolated git branch. This prevents conflicts and allows for massive parallelization of development work.",
    icon: "worktrees",
    demos: [
      {
        title: "How Worktrees Work",
        description:
          "Git worktrees create separate working directories that share the same repository history. Cursor leverages this to run isolated agents.",
        steps: [
          "Each worktree is a separate checkout of your repo with its own branch",
          "Agents can work simultaneously without stepping on each other's changes",
          "Changes are isolated until you're ready to merge",
          "Perfect for breaking down large tasks into parallel subtasks",
        ],
      },
      {
        title: "Creating a New Worktree Agent",
        description:
          "Launch a background agent in a new worktree from the Cursor command palette or right-click menu.",
        code: {
          language: "bash",
          value: `# Cursor creates worktrees automatically, but you can also do it manually:
git worktree add ../my-feature-worktree feature-branch

# List all worktrees
git worktree list

# Remove a worktree when done
git worktree remove ../my-feature-worktree`,
        },
        tips: [
          "Use descriptive branch names that match the task",
          "Review changes in each worktree before merging",
          "Clean up worktrees after merging to avoid clutter",
        ],
      },
      {
        title: "Parallel Task Decomposition",
        description:
          "Break down a large feature into independent subtasks that can run in parallel.",
        steps: [
          'Task 1: "Implement the database schema for user preferences"',
          'Task 2: "Create the API endpoints for preference CRUD operations"',
          'Task 3: "Build the React components for the settings page"',
          'Task 4: "Write unit tests for the preference service"',
        ],
        tips: [
          "Each task should be independently testable",
          "Define clear interfaces between parallel tasks",
          "Use the same coding conventions across all worktrees",
        ],
      },
      {
        title: "Merging Worktree Changes",
        description:
          "After reviewing each worktree's changes, merge them back to your main branch.",
        code: {
          language: "bash",
          value: `# From your main branch
git checkout main

# Merge each feature branch
git merge feature-db-schema
git merge feature-api-endpoints
git merge feature-ui-components
git merge feature-tests

# Or use rebase for linear history
git rebase feature-branch`,
        },
      },
    ],
    tryItYourself: {
      title: "Try Parallel Agents",
      instructions: [
        "Open Cursor and navigate to a project",
        "Press Cmd/Ctrl+Shift+P and search for 'Background Agent'",
        "Select 'Start Background Agent in New Worktree'",
        "Give your agent a specific, isolated task",
        "Repeat to spawn multiple parallel agents",
        "Monitor progress in the Background Agents panel",
      ],
    },
    resources: [
      {
        label: "Cursor Worktrees Documentation",
        href: "https://cursor.com/docs/configuration/worktrees",
      },
      {
        label: "Git Worktrees Manual",
        href: "https://git-scm.com/docs/git-worktree",
      },
    ],
  },
  {
    slug: "visual-editor",
    tool: "Cursor",
    title: "Browser Visual Editor",
    tagline: "Point-and-click UI editing with AI",
    description:
      "Cursor's Browser feature lets you visually select and modify UI elements. Point at any component, describe your changes in natural language, and watch the AI update your code in real-time.",
    icon: "browser",
    demos: [
      {
        title: "Point-and-Prompt Editing",
        description:
          "Click on any UI element to select it, then describe what changes you want.",
        video: {
          src: "https://cursor.com/videos/browser/component.mp4",
          caption: "Selecting and modifying components with natural language",
        },
        steps: [
          "Open your app in Cursor's integrated browser",
          "Hold Alt/Option and hover over elements to highlight them",
          "Click to select the element you want to modify",
          'Type your change: "Make this button larger and change color to blue"',
        ],
      },
      {
        title: "Drag-and-Drop Rearrangement",
        description:
          "Restructure your UI by dragging elements to new positions.",
        video: {
          src: "https://cursor.com/videos/browser/drag.mp4",
          caption: "Rearranging UI elements with drag-and-drop",
        },
        tips: [
          "Great for reordering navigation items, form fields, or card layouts",
          "The AI updates your JSX/HTML structure automatically",
          "Works with any component-based framework",
        ],
      },
      {
        title: "Live Style Controls",
        description:
          "Adjust spacing, colors, and typography using visual controls.",
        video: {
          src: "https://cursor.com/videos/browser/style.mp4",
          caption: "Fine-tuning styles with visual sliders and pickers",
        },
        steps: [
          "Select an element to open the style panel",
          "Use sliders for margin, padding, and sizing",
          "Pick colors from the color wheel or enter values",
          "Changes are applied to your actual code in real-time",
        ],
      },
      {
        title: "Full Page Prompts",
        description:
          "Describe sweeping changes that affect the entire page layout.",
        video: {
          src: "https://cursor.com/videos/browser/prompting.mp4",
          caption: "Making page-wide changes with natural language",
        },
        tips: [
          "Use full page prompts for theme changes, layout restructuring, or adding new sections",
          'Example: "Add a hero section with a gradient background and centered text"',
          'Example: "Convert this page to a dark theme"',
        ],
      },
    ],
    tryItYourself: {
      title: "Try the Visual Editor",
      instructions: [
        "Open a React/Next.js project in Cursor",
        "Start your dev server (npm run dev)",
        "Click the Browser icon in Cursor's toolbar",
        "Navigate to a page in your app",
        "Hold Alt/Option and click on any element",
        "Type a change in natural language and press Enter",
      ],
    },
    resources: [
      {
        label: "Browser Documentation",
        href: "https://cursor.com/docs/agent/browser",
      },
      {
        label: "Browser Visual Editor Blog Post",
        href: "https://cursor.com/blog/browser-visual-editor",
      },
    ],
  },
  {
    slug: "debug-mode",
    tool: "Cursor",
    title: "Debug Mode",
    tagline: "AI-powered debugging with hypothesis generation",
    description:
      "Debug Mode transforms how you fix bugs. Instead of manually adding console.logs, the AI generates hypotheses about what's wrong, instruments your code automatically, and verifies fixes through iterative testing.",
    icon: "debug",
    demos: [
      {
        title: "The 3-Step Debug Workflow",
        description:
          "Debug Mode follows a systematic approach: Hypothesize, Instrument, Verify.",
        steps: [
          "Step 1: Hypothesize - AI analyzes your code and error to generate potential causes",
          "Step 2: Instrument - AI adds targeted logging to test each hypothesis",
          "Step 3: Verify - Run your code, AI analyzes logs, and either fixes or refines hypotheses",
        ],
        video: {
          src: "https://cursor.com/videos/debug/instrument.mp4",
          caption: "Automatic instrumentation based on AI hypotheses",
        },
      },
      {
        title: "Triggering Debug Mode",
        description:
          "Start debugging by sharing an error message or describing unexpected behavior.",
        code: {
          language: "text",
          value: `# Ways to trigger Debug Mode:

1. Copy an error from your terminal and paste it in chat
2. Describe the bug: "The form submits but data isn't saved"
3. Share a failing test: "This test was passing but now fails"
4. Point to unexpected behavior: "The button should open a modal but nothing happens"`,
        },
      },
      {
        title: "Hypothesis Generation",
        description:
          "The AI examines your codebase and generates ranked hypotheses about the root cause.",
        video: {
          src: "https://cursor.com/videos/debug/hypotheses.mp4",
          caption: "AI generating and ranking potential bug causes",
        },
        tips: [
          "Hypotheses are ranked by likelihood based on code analysis",
          "Each hypothesis explains the reasoning behind it",
          "You can guide the AI by confirming or rejecting hypotheses",
        ],
      },
      {
        title: "Automatic Instrumentation",
        description:
          "Instead of manually adding logs, Debug Mode instruments your code automatically.",
        code: {
          language: "ts",
          value: `// Before Debug Mode instrumentation
async function saveUser(user: User) {
  const result = await db.users.insert(user);
  return result;
}

// After Debug Mode instrumentation (temporary)
async function saveUser(user: User) {
  console.log('[DEBUG] saveUser called with:', JSON.stringify(user));
  console.log('[DEBUG] db.users state:', db.users ? 'initialized' : 'undefined');
  const result = await db.users.insert(user);
  console.log('[DEBUG] insert result:', JSON.stringify(result));
  return result;
}`,
        },
        tips: [
          "Instrumentation is automatically cleaned up after debugging",
          "Logs are designed to test specific hypotheses",
          "The AI reads the logs and continues the investigation",
        ],
      },
    ],
    tryItYourself: {
      title: "Try Debug Mode",
      instructions: [
        "Encounter a bug in your application",
        "Copy the error message or describe the unexpected behavior",
        "Paste it into Cursor's chat with context about what you expected",
        "Let the AI generate hypotheses",
        "Run the instrumented code when prompted",
        "Share the output and let AI continue debugging",
      ],
    },
    resources: [
      {
        label: "Debug Mode Blog Post",
        href: "https://cursor.com/blog/debug-mode",
      },
    ],
  },
  {
    slug: "react-grab",
    tool: "Ecosystem",
    title: "React Grab",
    tagline: "Visual debugging and component inspection",
    description:
      "React Grab is a development tool that lets you visually inspect, grab, and manipulate React components. Click on any component to see its props, state, and hierarchy - then send that context directly to AI.",
    icon: "grab",
    demos: [
      {
        title: "How React Grab Works",
        description:
          "React Grab adds an overlay to your app that lets you inspect and grab component information.",
        steps: [
          "Install the React Grab script in your development environment",
          "Hold Alt/Option to activate the inspection overlay",
          "Hover over components to see their boundaries",
          "Click to grab component details including props and state",
        ],
        code: {
          language: "tsx",
          value: `// Add to your app for development only
// In layout.tsx or _app.tsx
{process.env.NODE_ENV === "development" && (
  <Script
    src="//unpkg.com/react-grab/dist/index.global.js"
    crossOrigin="anonymous"
    strategy="beforeInteractive"
  />
)}`,
        },
      },
      {
        title: "Component Inspection",
        description:
          "See the full component tree, props, and state of any element you click.",
        tips: [
          "View the component hierarchy from root to selected element",
          "Inspect all props passed to the component",
          "See current state values in real-time",
          "Copy component information to clipboard for AI context",
        ],
      },
      {
        title: "Claude Code Integration",
        description:
          "Send grabbed component context directly to Claude Code for AI-assisted debugging and modification.",
        code: {
          language: "tsx",
          value: `// Add Claude Code client for AI integration
{process.env.NODE_ENV === "development" && (
  <Script
    src="//unpkg.com/@react-grab/claude-code/dist/client.global.js"
    strategy="lazyOnload"
  />
)}

// Now when you grab a component, you can:
// 1. See full component tree and props
// 2. Send context to Claude Code with one click
// 3. Get AI suggestions for fixes or improvements`,
        },
        tips: [
          "Perfect for debugging props that aren't being passed correctly",
          "Quickly understand unfamiliar component hierarchies",
          "Share exact component state when asking AI for help",
        ],
      },
      {
        title: "Debugging Use Cases",
        description:
          "Common scenarios where React Grab accelerates debugging.",
        steps: [
          "Props drilling issues: Trace where props get lost in the tree",
          "State management bugs: See actual state values vs expected",
          "Styling problems: Identify which component owns a style",
          "Performance issues: Spot unnecessary re-renders by watching state",
        ],
      },
    ],
    tryItYourself: {
      title: "Try React Grab",
      instructions: [
        "Add the React Grab script to your development setup",
        "Start your React application in development mode",
        "Hold Alt/Option to activate the overlay",
        "Hover over your UI to see component boundaries",
        "Click on a component to inspect its details",
        "Use the grabbed info for debugging or AI context",
      ],
      code: {
        language: "bash",
        value: `# Or install via npm for more control
npm install react-grab --save-dev

# Then import in your dev setup
import 'react-grab';`,
      },
    },
    resources: [
      {
        label: "React Grab GitHub",
        href: "https://github.com/aidenybai/react-grab",
      },
    ],
  },
  {
    slug: "cursor-cli",
    tool: "Cursor",
    title: "Cursor CLI",
    tagline: "Command-line AI for automation and CI/CD",
    description:
      "Cursor CLI brings AI-powered code editing to your terminal. Use it interactively for quick tasks, or in headless mode for automated workflows like code reviews, documentation updates, and CI/CD pipelines.",
    icon: "cli",
    demos: [
      {
        title: "Interactive Mode",
        description:
          "Use Cursor CLI interactively for quick code tasks without opening the editor.",
        code: {
          language: "bash",
          value: `# Start interactive mode
cursor

# Or with a specific prompt
cursor "Add error handling to the fetchUsers function"

# Specify a file context
cursor --file src/api/users.ts "Add retry logic"`,
        },
        tips: [
          "Great for quick fixes from the terminal",
          "Maintains conversation history within the session",
          "Can read and modify files just like the editor",
        ],
      },
      {
        title: "Headless Mode for Automation",
        description:
          "Run Cursor non-interactively for CI/CD pipelines and automated workflows.",
        code: {
          language: "bash",
          value: `# Headless mode with --force flag
cursor -p "Review this PR for security issues" \\
  --force \\
  --output-format json

# With specific context
cursor -p "Update API documentation" \\
  --force \\
  --output-format markdown`,
        },
        steps: [
          "-p: Provide the prompt non-interactively",
          "--force: Skip confirmations for automation",
          "--output-format: Get structured output (json, markdown, text)",
        ],
      },
      {
        title: "GitHub Actions Integration",
        description:
          "Automate code reviews, documentation, and fixes in your CI/CD pipeline.",
        code: {
          language: "yaml",
          value: `# .github/workflows/ai-review.yml
name: AI Code Review
on: [pull_request]

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup Cursor CLI
        run: |
          curl -fsSL https://cursor.com/install.sh | bash
          export PATH="$HOME/.cursor/bin:$PATH"

      - name: AI Review
        env:
          CURSOR_API_KEY: \${{ secrets.CURSOR_API_KEY }}
        run: |
          git diff origin/main...HEAD > changes.diff
          cursor -p "Review this diff for bugs and security issues: \\n$(cat changes.diff)" \\
            --force --output-format markdown > review.md

      - name: Post Review
        uses: actions/github-script@v7
        with:
          script: |
            const fs = require('fs');
            const review = fs.readFileSync('review.md', 'utf8');
            github.rest.issues.createComment({
              owner: context.repo.owner,
              repo: context.repo.repo,
              issue_number: context.issue.number,
              body: review
            });`,
        },
      },
      {
        title: "Cookbook: Code Review",
        description:
          "Automated code review that catches bugs, security issues, and style violations.",
        code: {
          language: "bash",
          value: `#!/bin/bash
# review-pr.sh

# Get the diff
DIFF=$(git diff origin/main...HEAD)

# Run AI review
cursor -p "Review this code diff for:
- Security vulnerabilities (SQL injection, XSS, etc.)
- Logic errors and edge cases
- Performance issues
- Code style violations

Diff:
$DIFF" --force --output-format markdown`,
        },
      },
      {
        title: "Cookbook: Update Documentation",
        description:
          "Keep documentation in sync with code changes automatically.",
        code: {
          language: "bash",
          value: `#!/bin/bash
# update-docs.sh

# Find changed source files
CHANGED=$(git diff --name-only origin/main...HEAD | grep -E '\\.(ts|tsx|js|jsx)$')

# Update docs for each changed file
for file in $CHANGED; do
  cursor -p "Update the JSDoc comments in $file to match the current implementation. Keep existing documentation style." \\
    --file "$file" --force
done`,
        },
      },
      {
        title: "Cookbook: Fix CI Failures",
        description:
          "Automatically analyze and fix failing CI builds.",
        code: {
          language: "bash",
          value: `#!/bin/bash
# fix-ci.sh

# Capture CI logs
CI_LOG=$(cat ci-output.log)

# Ask AI to analyze and fix
cursor -p "The CI build failed with these logs:

$CI_LOG

Analyze the failure and fix the issue. Focus on:
1. Test failures
2. Lint errors
3. Type errors
4. Build issues" --force`,
        },
      },
      {
        title: "Cookbook: Secret Audit",
        description:
          "Scan codebase for accidentally committed secrets and credentials.",
        code: {
          language: "bash",
          value: `#!/bin/bash
# secret-audit.sh

cursor -p "Audit this codebase for security issues:
1. Hardcoded secrets, API keys, or passwords
2. Credentials in config files
3. Sensitive data in comments
4. Environment variables with default secret values

Report findings with file paths and line numbers.
Suggest fixes using environment variables or secret managers." \\
  --force --output-format json`,
        },
      },
    ],
    tryItYourself: {
      title: "Try Cursor CLI",
      instructions: [
        "Install Cursor CLI from the command line",
        "Navigate to a project directory",
        'Run: cursor "Add input validation to the login form"',
        "Review the suggested changes",
        "For automation, try the --force flag with a simple prompt",
      ],
      code: {
        language: "bash",
        value: `# Install Cursor CLI
curl -fsSL https://cursor.com/install.sh | bash

# Add to PATH
export PATH="$HOME/.cursor/bin:$PATH"

# Verify installation
cursor --version`,
      },
    },
    resources: [
      {
        label: "CLI Overview",
        href: "https://cursor.com/docs/cli/overview",
      },
      {
        label: "Headless Mode",
        href: "https://cursor.com/docs/cli/headless",
      },
      {
        label: "GitHub Actions",
        href: "https://cursor.com/docs/cli/github-actions",
      },
      {
        label: "Cookbook: Code Review",
        href: "https://cursor.com/docs/cli/cookbook/code-review",
      },
    ],
  },
  {
    slug: "claude-code",
    tool: "Ecosystem",
    title: "Claude Code",
    tagline: "Terminal-native AI coding with plugins and subagents",
    description:
      "Claude Code is Anthropic's official CLI for coding with Claude. It features subagents for parallel work, a plugin system for customization, hooks for workflow automation, and MCP integration for external tools.",
    icon: "claude",
    demos: [
      {
        title: "Getting Started",
        description:
          "Install and configure Claude Code for your development workflow.",
        code: {
          language: "bash",
          value: `# Install Claude Code
npm install -g @anthropic-ai/claude-code

# Start Claude Code in your project
cd your-project
claude

# Or with a specific task
claude "Implement user authentication"`,
        },
      },
      {
        title: "Subagents: Parallel AI Workers",
        description:
          "Spawn specialized AI agents that work on subtasks independently, each with their own context and focus.",
        code: {
          language: "md",
          value: `# In ~/.claude/agents/test-writer.md
You are a test-writing specialist. Your role is to:
- Write comprehensive unit tests
- Cover edge cases and error scenarios
- Use the project's testing framework consistently
- Ensure tests are isolated and deterministic

When given code, write tests that verify:
1. Happy path functionality
2. Error handling
3. Edge cases
4. Integration points`,
        },
        steps: [
          "Subagents run in isolation with their own conversation context",
          "Each subagent can be specialized for specific tasks",
          "Main agent can spawn multiple subagents in parallel",
          "Results are collected and synthesized automatically",
        ],
      },
      {
        title: "The Plugin System",
        description:
          "Bundle custom commands, subagents, MCP servers, and hooks into shareable plugins.",
        code: {
          language: "json",
          value: `// .claude/plugins/my-team-plugin/manifest.json
{
  "name": "my-team-standards",
  "version": "1.0.0",
  "commands": {
    "review": "commands/review.md",
    "deploy": "commands/deploy.md"
  },
  "agents": {
    "security-auditor": "agents/security.md",
    "doc-writer": "agents/docs.md"
  },
  "hooks": {
    "pre-commit": "hooks/lint.sh"
  },
  "mcp": {
    "jira": "mcp/jira-config.json"
  }
}`,
        },
        tips: [
          "Share plugins across your team via git or npm",
          "Plugins can extend Claude Code's capabilities",
          "Combine multiple plugins for comprehensive workflows",
        ],
      },
      {
        title: "Hooks: Workflow Automation",
        description:
          "Hooks let you run custom scripts at specific points in Claude Code's operation.",
        code: {
          language: "json",
          value: `// .claude/hooks.json
{
  "PreToolUse": [
    {
      "matcher": "Edit|Write",
      "script": "./hooks/backup-file.sh"
    }
  ],
  "PostToolUse": [
    {
      "matcher": "Edit",
      "script": "./hooks/run-linter.sh"
    }
  ],
  "SessionStart": [
    {
      "script": "./hooks/load-context.sh"
    }
  ]
}`,
        },
        steps: [
          "PreToolUse: Run before Claude executes a tool (backup, validate)",
          "PostToolUse: Run after tool execution (lint, format, test)",
          "SessionStart: Initialize context when Claude Code starts",
          "SessionEnd: Cleanup or reporting when session ends",
        ],
      },
      {
        title: "MCP Integration",
        description:
          "Connect Claude Code to external services using Model Context Protocol servers.",
        code: {
          language: "json",
          value: `// .claude/mcp.json
{
  "servers": {
    "github": {
      "command": "mcp-server-github",
      "env": {
        "GITHUB_TOKEN": "$GITHUB_TOKEN"
      }
    },
    "postgres": {
      "command": "mcp-server-postgres",
      "args": ["--connection-string", "$DATABASE_URL"]
    },
    "slack": {
      "command": "mcp-server-slack",
      "env": {
        "SLACK_TOKEN": "$SLACK_TOKEN"
      }
    }
  }
}`,
        },
        tips: [
          "MCP servers expose external tools to Claude",
          "Query databases, manage GitHub issues, send Slack messages",
          "Build custom MCP servers for your internal tools",
          "Servers run locally and communicate via stdio",
        ],
      },
      {
        title: "Custom Slash Commands",
        description:
          "Define reusable commands for common tasks.",
        code: {
          language: "md",
          value: `# .claude/commands/review.md
Review the staged changes for:

## Code Quality
- Logic errors
- Missing error handling
- Code style consistency

## Security
- Input validation
- SQL injection risks
- XSS vulnerabilities

## Performance
- N+1 queries
- Unnecessary re-renders
- Memory leaks

Format as a PR review comment.`,
        },
        steps: [
          "Save prompts as .md files in .claude/commands/",
          "Run with /review in the Claude Code chat",
          "Commands can include dynamic variables",
          "Share commands across your team",
        ],
      },
    ],
    tryItYourself: {
      title: "Try Claude Code",
      instructions: [
        "Install Claude Code globally with npm",
        "Navigate to your project directory",
        'Run: claude "Explain this codebase structure"',
        "Try creating a custom command in .claude/commands/",
        "Explore subagents by creating an agent file in .claude/agents/",
      ],
      code: {
        language: "bash",
        value: `# Install
npm install -g @anthropic-ai/claude-code

# Start in your project
cd my-project
claude

# Use a custom command
/review

# Spawn a subagent
"Use the test-writer agent to add tests for the auth module"`,
      },
    },
    resources: [
      {
        label: "Claude Code Official Page",
        href: "https://claude.com/product/claude-code",
      },
      {
        label: "Claude Code Documentation",
        href: "https://docs.anthropic.com/en/docs/claude-code",
      },
    ],
  },
];

export const EXAMPLE_BY_SLUG: Record<string, ExamplePage> = Object.fromEntries(
  EXAMPLES.map((e) => [e.slug, e])
);

export const EXAMPLE_NAV = [
  { group: "Cursor", pages: EXAMPLES.filter((e) => e.tool === "Cursor") },
  { group: "Ecosystem", pages: EXAMPLES.filter((e) => e.tool === "Ecosystem") },
];
