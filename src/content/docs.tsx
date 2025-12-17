import type { ReactNode } from "react";

export type Citation = {
  label: string;
  href: string;
  note?: string;
};

export type Example = {
  title: string;
  whyItMatters?: string;
  steps?: string[];
  code?: {
    language: "bash" | "text" | "ts" | "tsx" | "json" | "md" | "html";
    value: string;
  };
  video?: {
    src: string;
    caption?: string;
  };
};

export type DocSection = {
  heading: string;
  body: string[];
  examples: Example[];
};

export type DeckSlide = {
  title: string;
  bullets: string[];
  speakerNotes?: string[];
  demos?: Example[];
};

export type DocPage = {
  slug: string;
  group: string;
  title: string;
  summary: string;
  talkMinutes?: number;
  sections: DocSection[];
  citations: Citation[];
  deck: DeckSlide[];
};

// Primary sources used in this deck.
export const SOURCES = {
  cursor: {
    changelog20: "https://cursor.com/changelog/2-0/",
    changelog22: "https://cursor.com/changelog/2-2",
    docsBrowser: "https://cursor.com/docs/agent/browser",
    docsRules: "https://cursor.com/docs/context/rules",
    docsWorktrees: "https://cursor.com/docs/configuration/worktrees",
    docsCliOverview: "https://cursor.com/docs/cli/overview",
    docsCliInstallation: "https://cursor.com/docs/cli/installation",
    docsCliUsing: "https://cursor.com/docs/cli/using",
    docsCliHeadless: "https://cursor.com/docs/cli/headless",
    docsCliGithubActions: "https://cursor.com/docs/cli/github-actions",
    docsCliShellMode: "https://cursor.com/docs/cli/shell-mode",
    cookbookCodeReview: "https://cursor.com/docs/cli/cookbook/code-review",
    cookbookUpdateDocs: "https://cursor.com/docs/cli/cookbook/update-docs",
    cookbookFixCi: "https://cursor.com/docs/cli/cookbook/fix-ci",
    cookbookSecretAudit: "https://cursor.com/docs/cli/cookbook/secret-audit",
    blogDebugMode: "https://cursor.com/blog/debug-mode",
    blogBrowserVisualEditor: "https://cursor.com/blog/browser-visual-editor",
  },
  reactGrab: {
    repo: "https://github.com/aidenybai/react-grab",
  },
  claude: {
    claudeCode: "https://claude.com/product/claude-code",
  },
  notebooklm: {
    home: "https://notebooklm.google/",
  },
  googleOpal: {
    landing: "https://opal.google/landing/",
  },
} as const;

export const DOCS: DocPage[] = [
  {
    slug: "intro",
    group: "Start here",
    title: "Overview",
    summary:
      "What we'll cover, why it matters, what 'agentic' means in practice, and how to run the demos locally.",
    talkMinutes: 5,
    sections: [
      {
        heading: "Goals",
        body: [
          "Align on practical, repeatable agent workflows that increase throughput without sacrificing code quality.",
          "Show what’s new in Cursor (worktrees/parallel agents, browser visual editor, debug mode), where Cursor CLI is stronger than the editor, and how to standardize prompts/rules across a team.",
        ],
        examples: [
          {
            title: "Demo checklist (keep it fast + credible)",
            steps: [
              "Keep the repo small and obvious (a simple React/Next app is enough).",
              "For each feature: show the input prompt, show the agent’s plan, show the diff/review, then apply.",
              "Always end with a sanity check: run tests, run lints, or do a UI smoke-test in the Browser.",
            ],
          },
          {
            title: "Two demo styles you can alternate",
            steps: [
              "Speed demo: show best-of-N + apply + short validation loop.",
              "Control demo: show rules/AGENTS.md + scoped prompts + review discipline.",
            ],
          },
        ],
      },
      {
        heading: "Big idea: guardrails enable speed",
        body: [
          "The fastest teams don't 'prompt harder'; they design constraints: rules, worktree isolation, approvals, and reusable commands.",
          "Your talk structure is: new capabilities → concrete workflows → org-level adoption.",
        ],
        examples: [
          {
            title: "Rule of thumb for agent work",
            steps: [
              "If the change is cross-cutting or risky: use worktrees/parallel agents + apply after review.",
              "If the change is repetitive: move it into a CLI headless script or a shared team command.",
            ],
          },
          {
            title: "What to measure after adoption",
            steps: [
              "PR cycle time for 'medium' changes (same scope).",
              "Bug regression rate (should not go up).",
              "Time-to-first-reviewable-diff (usually improves dramatically).",
            ],
          },
        ],
      },
    ],
    citations: [
      { label: "Cursor 2.0 changelog", href: SOURCES.cursor.changelog20 },
      { label: "Cursor 2.2 changelog", href: SOURCES.cursor.changelog22 },
    ],
    deck: [
      {
        title: "Cursor-based Agentic Development",
        bullets: [
          "New Cursor features: Parallel Agents/Worktrees, Browser (visual editor), Debug Mode, Team Commands + Rules",
          "Cursor CLI: interactive + headless scripts for automation",
          "Reusable prompt patterns for daily engineering work",
          "Ecosystem: React Grab; brief Claude Code compare",
          "Other tools I use: NotebookLM, Google Opal, Gemini 'Nano Banana Pro' for visuals",
        ],
      },
    ],
  },
  {
    slug: "rules-agents-md",
    group: "Cursor — Core",
    title: "Rules, AGENTS.md, and team commands",
    summary:
      "How to make agent output consistent: project rules, AGENTS.md, and centrally managed commands/rules.",
    talkMinutes: 10,
    sections: [
      {
        heading: "What is AGENTS.md?",
        body: [
          "AGENTS.md is a standard format for guiding AI coding agents—think of it as a README for AI. Used by 60,000+ open-source projects and supported by Cursor, GitHub Copilot, Claude Code, and 25+ other tools.",
          "README.md is for humans (quick starts, descriptions). AGENTS.md complements it with detailed context agents need: build steps, tests, conventions, and boundaries.",
          "The closest AGENTS.md to the edited file wins; you can nest files in subdirectories for monorepos.",
        ],
        examples: [
          {
            title: "Key sections every AGENTS.md should cover",
            whyItMatters:
              "Analysis of 2,500+ repos shows these 6 areas separate good from great: commands, testing, project structure, code style, git workflow, and boundaries.",
            steps: [
              "Commands: Put executable commands early with specific flags (not just tool names).",
              "Testing: Framework, file patterns, how to run single-file tests.",
              "Project Structure: Key directories and their purposes.",
              "Code Style: Naming conventions, import patterns, real examples.",
              "Git Workflow: Commit message format, branch naming, PR process.",
              "Boundaries: What the agent should always do, ask first, or never do.",
            ],
          },
          {
            title: "The three-tier boundaries pattern",
            whyItMatters:
              "Clear boundaries prevent destructive mistakes. 'Never commit secrets' was the most common helpful constraint found in successful repos.",
            steps: [
              "Always do: Safe operations (run linting, run tests, format code).",
              "Ask first: Moderate risk (adding dependencies, modifying configs, touching critical paths).",
              "Never do: Critical restrictions (commit secrets, delete migrations, push to main).",
            ],
          },
        ],
      },
      {
        heading: "Writing effective AGENTS.md",
        body: [
          "Be specific about your stack: say 'React 18 with TypeScript 5.0, Vite, and Tailwind CSS' not just 'React project'. Include versions.",
          "Show real examples from your codebase, not abstract descriptions. Agents perform better with actual code patterns.",
          "Use per-file commands for fast feedback: `npm run tsc --noEmit path/to/file.tsx` takes seconds vs minutes for full builds.",
        ],
        examples: [
          {
            title: "Example: comprehensive AGENTS.md template",
            whyItMatters:
              "This template covers all 6 key areas and becomes the project's agent contract.",
            code: {
              language: "md",
              value:
                "# AGENTS.md\n\n## Tech Stack\n- React 18 + TypeScript 5.0 (strict mode)\n- Vite for bundling, pnpm for packages\n- Tailwind CSS for styling\n- Vitest for testing\n\n## Commands\n```bash\n# Per-file (preferred for fast feedback)\npnpm tsc --noEmit src/path/to/file.tsx\npnpm eslint --fix src/path/to/file.tsx\npnpm vitest run src/path/to/file.test.tsx\n\n# Full project\npnpm test        # Run all tests\npnpm lint        # Lint entire codebase\npnpm build       # Production build\n```\n\n## Code Style\n- Files: kebab-case (user-profile.tsx)\n- Components: PascalCase (UserProfile)\n- Functions: camelCase (getUserData)\n- Use early returns, small pure functions\n- Prefer composition over inheritance\n\n## Boundaries\n### Always Do\n- Run linting after modifying files\n- Run relevant tests after changes\n- Include verification steps in PRs\n\n### Ask First\n- Adding new dependencies\n- Modifying config files\n- Changes to auth/payment flows\n\n### Never Do\n- Commit secrets or API keys\n- Delete migration files\n- Push directly to main\n- Modify .env files\n",
            },
            steps: [
              "Customize tech stack versions to match your project.",
              "Add project-specific boundaries based on your critical paths.",
            ],
          },
          {
            title: "Example: scoped rule for UI code (`.cursor/rules/ui/RULE.md`)",
            whyItMatters:
              "Scoping stops rules from polluting unrelated work (backend, infra, scripts).",
            code: {
              language: "md",
              value:
                "---\nname: ui\ndescription: UI conventions for React components\nalwaysApply: false\nglobs:\n  - \"src/**/*.{ts,tsx}\"\n---\n\n- Use Tailwind utility classes.\n- Keep components accessible (aria labels for icon-only buttons).\n- Prefer controlled inputs; avoid implicit DOM state.\n- When adding UI state: ensure loading/empty/error states exist.\n",
            },
            steps: [
              "Use globs to scope rules to specific file patterns.",
              "Split large rules into smaller composable ones.",
            ],
          },
        ],
      },
      {
        heading: "`.cursor/rules` vs `AGENTS.md`: when to use which",
        body: [
          "Cursor's docs describe `AGENTS.md` as 'Agent instructions in markdown format' and a 'simple alternative' to `.cursor/rules` (and it can be nested in subdirectories).",
          "Use `.cursor/rules` when you need structure: multiple rules, scoping (globs), and richer rule organization; use `AGENTS.md` when you want one (or a few) human-readable instruction files that work well as a high-level contract.",
          "For automation: Cursor CLI reads `AGENTS.md` at the project root (if present) and applies it as rules alongside `.cursor/rules`.",
        ],
        examples: [
          {
            title: "Recommendation for most teams",
            steps: [
              "Use `AGENTS.md` for high-level, durable rules: architecture principles, style constraints, review/verification expectations.",
              "Use `.cursor/rules/*/RULE.md` for scoped rules: UI-only conventions, backend-only conventions, migration workflows, etc.",
              "Use both together: AGENTS.md for principles, .cursor/rules for scoped specifics.",
            ],
          },
          {
            title: "Example 1: keep `AGENTS.md` short and evergreen (root + optional nested)",
            whyItMatters:
              "This becomes the project’s agent contract: any agent (IDE/CLI) starts from the same defaults without re-prompting.",
            code: {
              language: "md",
              value:
                "# AGENTS.md\n\n## Always\n- Prefer small, reviewable diffs.\n- Provide a short plan first for multi-file changes.\n- Include verification steps (commands + UI checks).\n\n## Frontend\n- Use Tailwind utility classes.\n- Ensure accessibility for interactive elements.\n",
            },
            steps: [
              "Optionally add nested `AGENTS.md` in `src/` or `backend/` to add local conventions where they matter most.",
            ],
          },
          {
            title: "Example 2: use `.cursor/rules` for scoping + composition",
            whyItMatters:
              "This keeps instructions relevant: the UI rule won’t leak into infra scripts, and vice versa.",
            code: {
              language: "md",
              value:
                "---\nname: migrations\ndescription: DB migration workflow\nglobs:\n  - \"migrations/**\"\n  - \"**/*schema*.*\"\nalwaysApply: false\n---\n\n- Use expand/contract migrations when possible.\n- Provide rollback steps.\n- Add verification queries.\n",
            },
            steps: [
              "Add multiple small rules rather than one giant rule file.",
              "Use globs to scope rules to the right parts of the codebase.",
            ],
          },
        ],
      },
      {
        heading: "Generating AGENTS.md automatically",
        body: [
          "Use this prompt to have an AI agent analyze your codebase and generate a comprehensive AGENTS.md based on existing patterns, conventions, and behaviors.",
          "The generated file will reflect how YOUR project actually works—not generic best practices.",
        ],
        examples: [
          {
            title: "AGENTS.md Generator Prompt (Complete)",
            whyItMatters: "Analyzes 8 aspects of your codebase and generates 10 comprehensive sections. Copy this entire prompt into any AI agent.",
            code: {
              language: "text",
              value: `You are an expert codebase analyst tasked with generating a comprehensive AGENTS.md file for this project. AGENTS.md is a standard format that provides AI coding agents with the context, instructions, and guidelines they need to work effectively in this codebase.

Your goal is to deeply analyze the existing codebase to understand its patterns, conventions, architecture, and workflows, then generate an AGENTS.md that accurately reflects how this specific project works—not generic best practices.

## ANALYSIS PHASE

Before writing the AGENTS.md, thoroughly analyze the following aspects of the codebase:

### 1. Project Structure & Architecture
- Examine the directory structure and understand the organization pattern
- Identify the architectural pattern (monolith, monorepo, microservices, etc.)
- Map out key directories and their purposes
- Identify entry points, core modules, and supporting utilities
- Note any domain-driven design patterns or module boundaries

### 2. Technology Stack Detection
Analyze and document:
- Primary programming language(s) and versions
- Framework(s) and their versions (check package.json, requirements.txt, go.mod, Cargo.toml, etc.)
- Build tools and bundlers (webpack, vite, esbuild, etc.)
- Package managers (npm, yarn, pnpm, pip, cargo, etc.)
- Database technologies (if detectable from configs/migrations)
- Infrastructure/deployment configurations (Docker, K8s, serverless, etc.)
- Key dependencies and their purposes

### 3. Code Style & Conventions
Examine existing code to identify:
- Naming conventions (camelCase, snake_case, PascalCase for different contexts)
- File naming patterns (kebab-case, PascalCase, etc.)
- Import/export patterns and organization
- Comment styles and documentation patterns
- Error handling patterns
- Logging conventions
- Type usage (TypeScript strictness, Python type hints, etc.)
- Functional vs OOP preferences
- Component/module organization patterns

### 4. Configuration Files Analysis
Review all config files to understand:
- Linting rules (.eslintrc, .pylintrc, .rubocop.yml, etc.)
- Formatting rules (.prettierrc, .editorconfig, etc.)
- TypeScript/compiler configurations
- Git configuration (.gitignore patterns, hooks)
- CI/CD configurations (.github/workflows, .gitlab-ci.yml, etc.)
- Environment configuration patterns (.env examples, config files)

### 5. Testing Patterns
Analyze the test suite to understand:
- Testing framework(s) used
- Test file location patterns (co-located, separate __tests__ folder, etc.)
- Test file naming conventions (*.test.ts, *.spec.ts, *_test.py, etc.)
- Test structure patterns (describe/it, test classes, etc.)
- Mocking strategies and patterns
- Test data/fixture patterns
- Coverage requirements (if configured)
- Integration vs unit test organization
- E2E testing setup (if present)

### 6. Git & Version Control Patterns
Examine:
- Commit message conventions (from git log)
- Branch naming patterns
- PR/MR templates (if present)
- Git hooks configuration
- Changelog patterns

### 7. Build & Development Commands
Identify all available commands from:
- package.json scripts
- Makefile targets
- Task runners (gulp, grunt, etc.)
- Shell scripts in the repo
- Documentation references

### 8. Documentation Patterns
Note existing documentation:
- README structure and content
- API documentation patterns
- Code comment conventions
- JSDoc/docstring patterns
- Architecture decision records (ADRs)

---

## AGENTS.MD GENERATION

Based on your analysis, generate an AGENTS.md file with the following sections. Each section should reflect the ACTUAL patterns found in this codebase, not generic advice.

### Required Sections

#### 1. Project Overview
# AGENTS.md

## Project Overview

[Brief description of what this project is and its primary purpose]

### Tech Stack
- **Language**: [detected language(s) with versions]
- **Framework**: [detected framework(s) with versions]
- **Build Tool**: [detected build tool]
- **Package Manager**: [detected package manager]
- **Key Dependencies**: [list critical dependencies and their purposes]

#### 2. Project Structure
## Project Structure

[Describe the directory structure and organization pattern]

### Key Directories
- \`src/\` - [purpose based on analysis]
- \`tests/\` - [purpose based on analysis]
- \`lib/\` - [purpose based on analysis]
[... other significant directories]

### Important Files
- \`[file]\` - [purpose]
[... key configuration and entry point files]

#### 3. Development Commands
## Development Commands

### Setup
[actual setup commands from the project]

### Development
[dev server, watch mode commands]

### Building
[build commands]

### Per-File Operations (Preferred for Fast Feedback)
# Type checking single file
[actual command pattern]

# Linting single file
[actual command pattern]

# Testing single file
[actual command pattern]

### Full Project Operations
[full build, test, lint commands]

#### 4. Code Style & Conventions
## Code Style & Conventions

### Naming Conventions
- **Files**: [detected pattern, e.g., "kebab-case for components, camelCase for utilities"]
- **Components/Classes**: [detected pattern]
- **Functions/Methods**: [detected pattern]
- **Variables**: [detected pattern]
- **Constants**: [detected pattern]
- **Types/Interfaces**: [detected pattern]

### Code Organization
- [Detected import organization pattern]
- [Detected export patterns]
- [Component/module structure patterns]

### Style Rules
- [Key rules from linting config]
- [Formatting preferences]
- [TypeScript/type strictness level]

### Patterns to Follow
[Show actual code examples from the codebase demonstrating preferred patterns]

// Example of preferred pattern from this codebase
[actual code example]

### Anti-Patterns to Avoid
[Patterns explicitly avoided in this codebase, with examples if found]

#### 5. Testing Guidelines
## Testing Guidelines

### Test Framework
- **Unit Tests**: [framework]
- **Integration Tests**: [framework/approach]
- **E2E Tests**: [framework if present]

### Test File Conventions
- Location: [detected pattern]
- Naming: [detected pattern]
- Structure: [detected pattern]

### Running Tests
# Run all tests
[command]

# Run single test file
[command pattern]

# Run tests in watch mode
[command]

# Run with coverage
[command]

### Writing Tests
[Describe the test patterns found in the codebase]

// Example test structure from this codebase
[actual test example]

### Mocking Patterns
[Detected mocking approaches and patterns]

### Test Data
[How test fixtures/data are organized]

#### 6. Git & PR Guidelines
## Git & Version Control

### Commit Messages
[Detected convention, e.g., Conventional Commits, or pattern observed]

Format: \`[type](scope): description\`

Types observed in this repo:
- \`feat\`: [if used]
- \`fix\`: [if used]
- \`docs\`: [if used]
[... other detected types]

### Branch Naming
[Detected pattern or convention]

### Pull Request Process
1. [Steps based on PR template or detected workflow]
2. [Required checks based on CI config]
3. [Review requirements if detectable]

### Pre-Commit Checks
[List any git hooks or required checks before commit]

#### 7. Debugging Guidelines
## Debugging & Issue Resolution

### Logging
[Detected logging patterns and conventions]

// Logging pattern used in this codebase
[actual example]

### Error Handling
[Detected error handling patterns]

// Error handling pattern from this codebase
[actual example]

### Common Issues & Solutions
[Any documented troubleshooting or common patterns for debugging]

### Debug Commands
[Any debug-specific commands found]

#### 8. Boundaries & Permissions
## Boundaries & Permissions

### Always Do
- [Safe operations agents should always perform]
- Run linting after modifying files
- Run relevant tests after changes
- [Other detected "always" patterns]

### Ask First
- [Operations requiring confirmation]
- Adding new dependencies
- Modifying configuration files
- Changes affecting [critical areas]
- [Other moderate-risk operations]

### Never Do
- Commit secrets, API keys, or credentials
- Modify files in [protected directories if any]
- Delete or overwrite [critical files]
- [Other detected restrictions]
- Push directly to main/master branch

### Files to Never Modify
- \`.env*\` files (contain secrets)
- [Other protected files detected]

### Files to Be Careful With
- [Configuration files]
- [Migration files]
- [Other sensitive files]

#### 9. Architecture & Design Decisions
## Architecture & Design Patterns

### Architectural Pattern
[Detected architecture: MVC, Clean Architecture, etc.]

### Key Design Decisions
- [Detected patterns and why they matter]
- [State management approach if applicable]
- [API design patterns if applicable]

### Module Boundaries
[How modules/packages are organized and their responsibilities]

### Data Flow
[Detected data flow patterns]

#### 10. Environment & Configuration
## Environment Setup

### Required Environment Variables
[List from .env.example or detected usage]

### Configuration Files
- \`[config file]\`: [purpose]

### Local Development Setup
[Step-by-step setup commands]

### IDE Recommendations
[If detected from .vscode, .idea, or .editorconfig]

---

## OUTPUT REQUIREMENTS

1. **Be Specific**: Every guideline should reflect what THIS codebase actually does, not generic advice
2. **Use Real Examples**: Include actual code snippets from the codebase as examples
3. **Include Commands**: Provide exact, runnable commands found in the project
4. **Document Patterns**: Show patterns that already exist, not aspirational ones
5. **Note Exceptions**: If patterns are inconsistent, note the variations
6. **Keep Updated**: Add a note about when the AGENTS.md was generated and from what analysis

---

## FINAL CHECKLIST

Before completing the AGENTS.md, verify:

- [ ] All commands are actually available in the project
- [ ] Code examples are from the actual codebase
- [ ] Tech stack versions are accurate
- [ ] Testing patterns match existing tests
- [ ] Style conventions match linting configuration
- [ ] Boundaries reflect actual project constraints
- [ ] File paths are correct for this project structure

---

Now analyze this codebase thoroughly and generate a comprehensive AGENTS.md file following this structure. Start by exploring the project structure, configuration files, and existing code patterns before writing any content.`,
            },
            steps: [
              "Copy this prompt into your AI agent (Cursor, Claude Code, etc.)",
              "Ensure the agent has access to the full codebase",
              "Let the agent analyze first—it should explore before generating",
              "Review and refine the generated AGENTS.md",
            ],
          },
          {
            title: "What the generator analyzes",
            steps: [
              "Project structure and architecture patterns",
              "Tech stack with exact versions from package.json/configs",
              "Code style from existing code + linting rules",
              "Testing patterns from existing test files",
              "Git conventions from commit history",
              "Available commands from scripts and Makefiles",
            ],
          },
        ],
      },
      {
        heading: "Team Commands (centralized)",
        body: [
          "Cursor 2.0 introduced team-level commands and rules that can be centrally managed and applied to all teammates.",
          "Use this for shared 'recipes': code review prompts, release-note generation, migration playbooks.",
        ],
        examples: [
          {
            title: "Example 1: a shared command for code review",
            steps: [
              "Create a Team Command called `Review PR`.",
              "Prompt: 'Review the diff for correctness, security, and maintainability. List concrete changes. If you suggest edits, show patch-style snippets.'",
              "Run it on every PR with N+ lines changed.",
            ],
          },
          {
            title: "Example 2: a shared command for refactor safety checks",
            steps: [
              "Create a Team Command called `Refactor Guardrails`.",
              "Prompt: 'Before refactoring: identify public APIs, call sites, and potential edge cases. Propose a plan, then implement with minimal behavior changes.'",
            ],
          },
        ],
      },
    ],
    citations: [
      { label: "Official AGENTS.md specification", href: "https://agents.md" },
      { label: "GitHub Blog: Lessons from 2,500+ repos", href: "https://github.blog/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories/" },
      { label: "Cursor Rules docs", href: SOURCES.cursor.docsRules },
      { label: "Cursor 2.0 changelog (Team Commands)", href: SOURCES.cursor.changelog20 },
      { label: "OpenAI Codex AGENTS.md guide", href: "https://developers.openai.com/codex/guides/agents-md/" },
    ],
    deck: [
      {
        title: "AGENTS.md: A README for AI agents",
        bullets: [
          "Standard format used by 60,000+ repos, supported by Cursor, Copilot, Claude Code, and 25+ tools",
          "README.md is for humans; AGENTS.md provides the context agents need: commands, tests, conventions, boundaries",
          "Closest file to edited code wins—nest in subdirectories for monorepos",
        ],
        demos: [
          {
            title: "What makes a great AGENTS.md (from 2,500+ repos)",
            whyItMatters: "Analysis shows 6 key areas separate good from great.",
            steps: [
              "Commands: Executable with specific flags, not just tool names",
              "Testing: Framework, file patterns, single-file test commands",
              "Code Style: Naming conventions with real examples",
              "Boundaries: Always do / Ask first / Never do",
            ],
          },
          {
            title: "The three-tier boundaries pattern",
            whyItMatters: "'Never commit secrets' was the most common helpful constraint.",
            steps: [
              "Always: Run linting, run tests, format code",
              "Ask first: Add deps, modify configs, touch critical paths",
              "Never: Commit secrets, delete migrations, push to main",
            ],
          },
        ],
      },
      {
        title: "Writing effective AGENTS.md",
        bullets: [
          "Be specific: 'React 18 + TypeScript 5.0 + Vite + Tailwind' not just 'React project'",
          "Show real code examples from your codebase, not abstract descriptions",
          "Use per-file commands for fast feedback (seconds vs minutes)",
        ],
        demos: [
          {
            title: "Example: comprehensive AGENTS.md structure",
            code: {
              language: "md",
              value:
                "# AGENTS.md\n\n## Tech Stack\nReact 18, TypeScript 5.0 (strict), Vite, Tailwind\n\n## Commands\npnpm tsc --noEmit src/file.tsx  # Per-file\npnpm vitest run src/file.test.tsx\npnpm build  # Full project\n\n## Boundaries\n### Always: lint, test, verify\n### Ask first: deps, configs\n### Never: secrets, delete migrations\n",
            },
          },
          {
            title: "Pro tip: per-file commands",
            whyItMatters: "Fast feedback loops = faster iteration.",
            steps: [
              "Type check single file: pnpm tsc --noEmit path/to/file.tsx",
              "Lint single file: pnpm eslint --fix path/to/file.tsx",
              "Test single file: pnpm vitest run path/to/file.test.tsx",
            ],
          },
        ],
      },
      {
        title: "`.cursor/rules` vs `AGENTS.md`: when to use which",
        bullets: [
          "`AGENTS.md`: simple, human-readable, nestable—great for high-level project contract",
          "`.cursor/rules`: structured, scoped with globs—great for large codebases with varied contexts",
          "Use both together: AGENTS.md for principles, .cursor/rules for scoped specifics",
        ],
        demos: [
          {
            title: "Recommendation for most teams",
            steps: [
              "AGENTS.md: Architecture principles, style constraints, verification expectations",
              ".cursor/rules: Scoped rules (UI-only, backend-only, migrations)",
              "Both: CLI reads AGENTS.md alongside .cursor/rules automatically",
            ],
          },
          {
            title: "Example: scoped rule with globs",
            code: {
              language: "md",
              value:
                "---\nname: ui\nglobs: [\"src/**/*.tsx\"]\n---\n- Use Tailwind utilities\n- Ensure a11y (aria-labels)\n- Handle loading/error states\n",
            },
          },
        ],
      },
      {
        title: "Generate AGENTS.md automatically",
        bullets: [
          "Use a comprehensive prompt to analyze your codebase and generate AGENTS.md",
          "Analyzes 8 aspects: structure, tech stack, code style, configs, testing, git, commands, docs",
          "Generates 10 sections: overview, structure, commands, style, testing, git, debugging, boundaries, architecture, environment",
        ],
        demos: [
          {
            title: "What the generator prompt does",
            whyItMatters: "See the full prompt in the docs section—it's comprehensive and ready to copy.",
            steps: [
              "Analysis Phase: Explores project structure, tech stack, code patterns, configs, tests, git history",
              "Generation Phase: Creates 10 detailed sections based on ACTUAL patterns found",
              "Output Requirements: Be specific, use real examples, include commands, document patterns",
              "Final Checklist: Verify commands work, examples are real, versions are accurate",
            ],
          },
          {
            title: "How to use it",
            steps: [
              "Copy the full prompt from the docs section into your AI agent",
              "Ensure the agent has access to your full codebase",
              "Let the agent analyze first—it should explore before generating",
              "Review and refine the generated AGENTS.md",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "worktrees-parallel-agents",
    group: "Cursor — Core",
    title: "Cursor Worktrees / Parallel Agents",
    summary:
      "Run multiple agents in parallel safely using worktree isolation. Best-of-N across models; apply changes with review.",
    talkMinutes: 7,
    sections: [
      {
        heading: "What Parallel Agents are",
        body: [
          "Parallel agents run in their own worktree, so they can edit/build/test without interfering with each other.",
          "Cursor can also run the same prompt across multiple models and recommend the best result.",
        ],
        examples: [
          {
            title: "Example 1: best-of-N to de-risk a change",
            steps: [
              "Run the same prompt on 2–3 models (e.g., “Add a feature flag + rollout plan”).",
              "Compare approaches: architecture, risk, test coverage.",
              "Pick the best, then click Apply to merge into your primary working tree.",
            ],
          },
          {
            title: "Example 2: configure worktree setup (`.cursor/worktrees.json`)",
            whyItMatters:
              "Ensures each worktree can run the project without manual setup (env files, migrations, installs).",
            code: {
              language: "json",
              value:
                "{\n  \"setup-worktree\": [\n    \"cp $ROOT_WORKTREE_PATH/.env.local .env.local\",\n    \"npm ci\"\n  ]\n}\n",
            },
            steps: [
              "Use setup hooks to copy env files, install deps, run migrations.",
              "Avoid symlinking dependencies; prefer fast installs instead.",
            ],
          },
        ],
      },
      {
        heading: "When to use worktrees vs local agent",
        body: [
          "Use worktrees for changes that touch many files, need risky refactors, or benefit from multi-model exploration.",
          "Use local agent for small, isolated edits when you can validate quickly.",
        ],
        examples: [
          {
            title: "Example: parallelize roles",
            steps: [
              "Agent A: implement the feature.",
              "Agent B: write tests.",
              "Agent C: run a code review checklist and propose edge cases.",
            ],
          },
          {
            title: "Example: parallelize solutions",
            steps: [
              "Prompt: “Improve page load performance.”",
              "Compare: memoization vs bundling vs caching; pick the least risky for your codebase.",
            ],
          },
        ],
      },
    ],
    citations: [
      { label: "Cursor Parallel Agents docs", href: SOURCES.cursor.docsWorktrees },
      { label: "Cursor 2.0 changelog (Multi-Agents + worktrees)", href: SOURCES.cursor.changelog20 },
      { label: "Cursor 2.2 changelog (multi-agent judging)", href: SOURCES.cursor.changelog22 },
    ],
    deck: [
      {
        title: "Parallel Agents: isolate, compare, apply",
        bullets: [
          "Each agent runs in an isolated git worktree",
          "Best-of-N: run one prompt across multiple models",
          "Apply merges into your primary working tree after review",
        ],
        demos: [
          {
            title: "Demo: Best-of-N for a refactor",
            steps: [
              "Ask 2 models to refactor the same module.",
              "Compare diffs, apply the best.",
            ],
          },
          {
            title: "Demo: `.cursor/worktrees.json` initialization",
            steps: ["Add setup commands, re-run a parallel agent, show worktree is ready to run tests."],
          },
        ],
      },
    ],
  },
  {
    slug: "browser-ui-development",
    group: "Cursor — Core",
    title: "Built-in Browser + visual UI editor",
    summary:
      "Unify web apps, codebases, and visual editing in one window. Drag-and-drop layouts, fine-tune styles with sliders, and point-and-prompt changes that apply directly to code.",
    talkMinutes: 10,
    sections: [
      {
        heading: "What the visual editor enables",
        body: [
          "The visual editor unifies your web app, codebase, and visual editing in a single window. Agents locate relevant components and update underlying code based on visual modifications or text prompts.",
          "Cursor 2.2 introduced a browser layout/style editor with a sidebar + component tree for real-time visual edits that sync back to your code automatically.",
        ],
        examples: [
          {
            title: "UI bugfix with console + network",
            steps: [
              "Open the Browser pane and reproduce the UI issue.",
              "Collect console logs and network requests to confirm root cause (bad request, missing env, runtime error).",
              "Ask agent to patch the responsible component and validate in Browser again.",
            ],
          },
        ],
      },
      {
        heading: "Drag-and-drop layout editing",
        body: [
          "The visual editor lets you manipulate a site's layout and structure directly by dragging and dropping rendered elements across the DOM tree.",
          "Swap button order, test grid configurations, and rearrange components—all without context-switching to code. Changes apply directly to your source files.",
        ],
        examples: [
          {
            title: "Drag-and-drop rearrangement",
            whyItMatters: "Restructure layouts visually and see code update in real-time.",
            video: {
              src: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/blog/browser-drag-drop-nVYk8ibfxw3ymr0O3hcVV5sY01ZAXO.mov",
              caption: "Drag elements to rearrange layout structure",
            },
          },
        ],
      },
      {
        heading: "React component state testing",
        body: [
          "Modern React apps can surface component properties in the sidebar, enabling rapid testing across different component variants.",
          "Toggle boolean props, change string values, and see how components behave with different states—all without writing test harnesses.",
        ],
        examples: [
          {
            title: "Component props sidebar",
            whyItMatters: "Test component variants by adjusting props directly in the browser.",
            video: {
              src: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/blog/browser-react-props-WBDxMJlVgh6koBAzHD2Y3drnqMZXAT.mov",
              caption: "Adjust React component props in real-time",
            },
          },
        ],
      },
      {
        heading: "Visual style controls",
        body: [
          "The visual editor sidebar lets you fine-tune styles with sliders, palettes, and your own color tokens and design system.",
          "Adjust typography, flexbox layouts, spacing, and colors interactively. Changes sync to your codebase using your existing CSS patterns.",
        ],
        examples: [
          {
            title: "Style sidebar with sliders and palettes",
            whyItMatters: "Fine-tune CSS properties visually with design-system-aware controls.",
            video: {
              src: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/blog/browser-sidebar-css-At6rTruWXjB9UVG8SsiuajmF6DT9Ph.mov",
              caption: "Adjust styles with sliders and color palettes",
            },
          },
        ],
      },
      {
        heading: "Point-and-prompt interface",
        body: [
          "Click interface elements and describe changes verbally—multiple prompts execute in parallel with live results.",
          "Select one or more elements, describe what you want, and watch the agent make targeted code changes. No need to find the right file first.",
        ],
        examples: [
          {
            title: "Point-and-prompt in action",
            whyItMatters: "Click elements and describe changes; agent updates the code.",
            video: {
              src: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/blog/browser-click-prompt-cXuTuKdytgkl1mrsZYblwII3z8VKdE.mov",
              caption: "Click to select, prompt to change",
            },
          },
          {
            title: "Multi-element prompting",
            steps: [
              "Select multiple elements (hold Cmd/Ctrl and click).",
              "Prompt: 'Increase spacing, align buttons, and change the primary color token.'",
              "Apply the generated code changes, then re-check layout and responsive states.",
            ],
          },
        ],
      },
      {
        heading: "Accessibility audits (fast wins)",
        body: [
          "Use Browser to spot missing aria-labels, poor contrast, and focus traps.",
          "Treat a11y as part of definition-of-done; let the agent do the repetitive scanning.",
        ],
        examples: [
          {
            title: "Audit and fix icon buttons",
            steps: [
              "Have agent identify icon-only buttons in the UI.",
              "Add `aria-label`, ensure focus ring, and verify with keyboard navigation.",
            ],
          },
          {
            title: "Responsive layout check",
            steps: [
              "Use visual editor to test mobile/tablet/desktop variants.",
              "Prompt changes while clicking on multiple elements (grid/flex, spacing, typography).",
            ],
          },
        ],
      },
    ],
    citations: [
      { label: "Cursor Browser docs", href: SOURCES.cursor.docsBrowser },
      { label: "Cursor 2.2 changelog (Browser layout and style editor)", href: SOURCES.cursor.changelog22 },
      { label: "Browser visual editor blog", href: SOURCES.cursor.blogBrowserVisualEditor },
      { label: "Cursor 2.0 changelog (Browser GA)", href: SOURCES.cursor.changelog20 },
    ],
    deck: [
      {
        title: "Browser: visual editing meets code",
        bullets: [
          "Unify web app, codebase, and visual editing in one window",
          "Agents locate components and update code based on visual changes",
          "Changes sync to your codebase using existing CSS patterns",
        ],
        demos: [],
      },
      {
        title: "Drag-and-drop + style controls",
        bullets: [
          "Drag elements to rearrange layout structure directly",
          "Fine-tune styles with sliders, palettes, and design tokens",
          "React apps surface component props in the sidebar",
        ],
        demos: [
          {
            title: "Drag-and-drop layout",
            video: {
              src: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/blog/browser-drag-drop-nVYk8ibfxw3ymr0O3hcVV5sY01ZAXO.mov",
              caption: "Rearrange elements visually",
            },
          },
          {
            title: "Style sidebar",
            video: {
              src: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/blog/browser-sidebar-css-At6rTruWXjB9UVG8SsiuajmF6DT9Ph.mov",
              caption: "Adjust styles with controls",
            },
          },
        ],
      },
      {
        title: "Point-and-prompt interface",
        bullets: [
          "Click elements and describe changes verbally",
          "Multiple prompts execute in parallel with live results",
          "Select multiple elements for batch changes",
        ],
        demos: [
          {
            title: "Point-and-prompt",
            video: {
              src: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/blog/browser-click-prompt-cXuTuKdytgkl1mrsZYblwII3z8VKdE.mov",
              caption: "Click to select, prompt to change",
            },
          },
          {
            title: "React props testing",
            video: {
              src: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/blog/browser-react-props-WBDxMJlVgh6koBAzHD2Y3drnqMZXAT.mov",
              caption: "Test component variants",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "debug-mode",
    group: "Cursor — Core",
    title: "Debug Mode (runtime logs + human verification)",
    summary:
      "A different agent loop that generates multiple hypotheses, instruments code with logging, and uses real runtime data to pinpoint root causes—with you verifying fixes.",
    talkMinutes: 10,
    sections: [
      {
        heading: "What Debug Mode does differently",
        body: [
          "Debug Mode is a new agent loop designed to fix difficult bugs by combining runtime information with human verification. Rather than immediately generating fixes, the agent reads code, generates multiple hypotheses, and instruments with logging.",
          "The result: minimal 2-3 line targeted fixes instead of speculative hundreds-of-line changes. If fixes don't work, the agent adds more logging and refines its approach.",
        ],
        examples: [
          {
            title: "Debug Mode introduction",
            whyItMatters: "See how Debug Mode approaches bug fixing differently.",
            video: {
              src: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/blog/debug-mode-intro.mp4",
              caption: "Debug Mode generates hypotheses and instruments code",
            },
          },
        ],
      },
      {
        heading: "Step 1: Describe the bug",
        body: [
          "Select Debug Mode and provide a detailed bug description. The agent generates multiple hypotheses about what could be wrong—looking beyond the obvious causes.",
          "It then instruments your code with targeted logging statements to test each hypothesis.",
        ],
        examples: [
          {
            title: "Writing effective bug descriptions",
            whyItMatters: "Better descriptions lead to better hypotheses.",
            steps: [
              "What happens: 'Button click doesn't update the cart count'",
              "Where it happens: 'On the product detail page, add-to-cart button'",
              "Frequency: 'Happens ~50% of the time, seems random'",
              "Expected vs actual: 'Count should increment by 1, but stays the same'",
            ],
          },
        ],
      },
      {
        heading: "Step 2: Reproduce the bug",
        body: [
          "Run your application and reproduce the issue while the agent collects runtime logs. The instrumentation shows variable states, execution paths, and timing.",
          "This real data helps the agent understand what's actually happening versus what it assumed from reading code.",
        ],
        examples: [
          {
            title: "Reproducing with instrumentation",
            whyItMatters: "Runtime data reveals the actual bug, not just guesses.",
            video: {
              src: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/blog/debug-mode-repro.mp4",
              caption: "Reproduce the bug while collecting runtime logs",
            },
          },
        ],
      },
      {
        heading: "Step 3: Verify the fix",
        body: [
          "The agent proposes a minimal fix based on the runtime data. Test it in your application—if it works, the agent removes all instrumentation automatically.",
          "If the fix doesn't work, the agent adds more targeted logging and you iterate until the bug is truly fixed.",
        ],
        examples: [
          {
            title: "Fix verified and instrumentation removed",
            whyItMatters: "Human verification ensures the fix actually works.",
            video: {
              src: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/blog/debug-mode-fixed.mp4",
              caption: "Verify fix, then agent removes all logging",
            },
          },
        ],
      },
      {
        heading: "When to use Debug Mode",
        body: [
          "Debug Mode shines for bugs where reading code alone isn't enough: race conditions, intermittent failures, state bugs, and timing issues.",
          "For obvious bugs with clear stack traces, regular agent mode is faster. Use Debug Mode when you're stuck.",
        ],
        examples: [
          {
            title: "Ideal use cases for Debug Mode",
            steps: [
              "Intermittent state bugs that only happen sometimes",
              "Race conditions and timing-dependent issues",
              "Backend/API mismatches where you need to see actual request/response data",
              "Bugs that multiple attempts haven't fixed",
            ],
          },
          {
            title: "Skip Debug Mode for",
            steps: [
              "Obvious bugs with clear error messages",
              "Syntax errors or type errors",
              "Bugs you can identify by reading the code",
            ],
          },
        ],
      },
    ],
    citations: [
      { label: "Cursor 2.2 changelog (Debug Mode)", href: SOURCES.cursor.changelog22 },
      { label: "Debug Mode blog post", href: SOURCES.cursor.blogDebugMode },
    ],
    deck: [
      {
        title: "Debug Mode: stop guessing, start measuring",
        bullets: [
          "Agent generates multiple hypotheses about the bug",
          "Instruments code with targeted logging statements",
          "Uses real runtime data to pinpoint root cause",
        ],
        demos: [
          {
            title: "Debug Mode introduction",
            video: {
              src: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/blog/debug-mode-intro.mp4",
              caption: "How Debug Mode approaches bugs differently",
            },
          },
        ],
      },
      {
        title: "The three-step workflow",
        bullets: [
          "1. Describe the bug → agent generates hypotheses and instruments code",
          "2. Reproduce the bug → collect runtime logs showing actual behavior",
          "3. Verify the fix → test, then agent removes instrumentation",
        ],
        demos: [
          {
            title: "Reproduce with instrumentation",
            video: {
              src: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/blog/debug-mode-repro.mp4",
              caption: "Collect runtime data during reproduction",
            },
          },
          {
            title: "Fix verified",
            video: {
              src: "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/blog/debug-mode-fixed.mp4",
              caption: "Human verifies, agent cleans up",
            },
          },
        ],
      },
      {
        title: "When to use Debug Mode",
        bullets: [
          "Intermittent bugs, race conditions, timing issues",
          "State bugs where reading code isn't enough",
          "When you're stuck after multiple fix attempts",
        ],
        demos: [
          {
            title: "Ideal use cases",
            steps: [
              "Bugs that only happen sometimes",
              "Race conditions and timing issues",
              "Backend/API mismatches",
              "Bugs multiple attempts haven't fixed",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "cursor-agent-workflows",
    group: "Cursor — Core",
    title: "Advanced Agent Workflows & Context Management",
    summary:
      "Deep dive into Plan Mode iteration, @Branch code review, context economy, checkpoints, custom commands, and the new Agent Layout.",
    talkMinutes: 15,
    sections: [
      {
        heading: "Plan Mode: Architecting before implementing",
        body: [
          "Plan Mode (Cmd+N, then Shift+Tab) isn't just for generating code—it's for understanding your codebase first. The agent scans your app structure, understands patterns (like how you handle auth), before suggesting an implementation path.",
          "The real workflow is iterative: Plan → Build → Error → Paste Error → Auto-Fix. The agent acts as a debugger, not just a writer. When builds fail, paste the error directly and let the agent diagnose.",
          "Tip: Tell the agent to 'use your best judgment' for UI decisions if you want to test the model's creativity, then refine from there.",
        ],
        examples: [
          {
            title: "Plan Mode iteration example",
            whyItMatters: "Shows the real workflow: plan, build, error, fix, repeat.",
            steps: [
              "Open Plan Mode: Cmd+N, then Shift+Tab",
              "Describe: 'Add user notifications with real-time updates'",
              "Agent scans codebase: finds your auth patterns, WebSocket setup, existing components",
              "Agent proposes plan: database schema, API endpoints, React hooks, UI components",
              "You approve, agent implements",
              "Build fails: 'Cannot find module @/lib/websocket'",
              "Paste error → Agent sees missing import, fixes path",
              "Build succeeds → Test in browser",
            ],
          },
          {
            title: "Creative mode prompting",
            code: {
              language: "text",
              value:
                "Use your best judgment for UI decisions. I want a dashboard\nthat displays user analytics. Choose the layout, colors,\nand chart types that work best for this data.\n\nAfter you build it, I'll give feedback to refine.",
            },
          },
        ],
      },
      {
        heading: "@Branch: Turn the agent into a code reviewer",
        body: [
          "The @Branch feature lets you target a specific Git branch for high-level review questions. Type @feature/user-auth in chat and ask 'Review all changes for bugs and security issues'—the agent analyzes the entire branch diff.",
          "This catches bugs humans miss: inconsistent error handling across files, mismatched types between frontend and API, forgotten edge cases, or subtle race conditions in async code.",
        ],
        examples: [
          {
            title: "Branch review workflow",
            steps: [
              "Create feature branch: git checkout -b feature/checkout-flow",
              "Make changes across multiple files",
              "In chat: @feature/checkout-flow",
              "Prompt: 'Review all changes. Check for bugs, type mismatches, missing error handling, and security issues.'",
              "Agent analyzes entire diff, flags issues by file and line",
            ],
          },
          {
            title: "Bugs the agent catches",
            whyItMatters: "These are real patterns the agent spots that slip past human review.",
            code: {
              language: "text",
              value:
                "Common catches:\n\n1. Type mismatch between API and frontend:\n   - API returns { userId: number }\n   - Frontend expects { userId: string }\n\n2. Inconsistent error handling:\n   - File A: throws on error\n   - File B: returns null on same error\n\n3. Missing await:\n   - async function called without await\n   - Race condition in state updates\n\n4. Forgotten cleanup:\n   - useEffect without cleanup\n   - Event listener never removed",
            },
          },
          {
            title: "@ context menu options",
            steps: [
              "@filename.ts - Single file context",
              "@src/components/ - Entire folder",
              "@feature/branch-name - Branch diff",
              "@Linter Errors - Current TypeScript/ESLint errors",
              "@Recent Changes - Files modified recently",
              "@Codebase - Semantic search across project",
            ],
          },
        ],
      },
      {
        heading: "Custom Commands: Script the agent's behavior",
        body: [
          "You can create custom slash commands using markdown files, essentially scripting the agent's behavior for repeatable workflows.",
          "Create a .cursor/commands folder in your project root. Add markdown files where the filename becomes the command. Typing /pr triggers pr.md, /review triggers review.md, etc.",
          "This standardizes workflows across your team: everyone opens PRs the same way, runs reviews with the same checklist, generates docs with the same format.",
        ],
        examples: [
          {
            title: "Directory structure",
            code: {
              language: "text",
              value:
                "your-project/\n├── .cursor/\n│   └── commands/\n│       ├── pr.md        # /pr command\n│       ├── review.md    # /review command\n│       ├── test.md      # /test command\n│       └── docs.md      # /docs command\n├── src/\n└── ...",
            },
          },
          {
            title: "Example: /pr command (pr.md)",
            whyItMatters: "Standardizes PR creation across the team.",
            code: {
              language: "md",
              value:
                "# Create Pull Request\n\nCreate a pull request for the current branch.\n\n## Instructions\n- Always use the GitHub CLI (`gh pr create`)\n- Generate a descriptive title from the commit messages\n- Write a summary that explains the 'why' not just the 'what'\n- List all files changed with brief explanations\n- Include testing instructions\n- Add appropriate labels based on the type of change\n\n## Format\n```\ngh pr create --title \"<descriptive-title>\" --body \"<body>\"\n```",
            },
          },
          {
            title: "Example: /review command (review.md)",
            code: {
              language: "md",
              value:
                "# Code Review Checklist\n\nReview the current changes against this checklist:\n\n## Security\n- [ ] No secrets or credentials in code\n- [ ] Input validation on all user data\n- [ ] Auth checks on protected routes\n\n## Performance\n- [ ] No N+1 queries\n- [ ] Expensive operations are cached or lazy-loaded\n- [ ] Bundle size impact considered\n\n## Quality\n- [ ] Tests cover happy path and edge cases\n- [ ] Error handling is comprehensive\n- [ ] Types are accurate (no 'any' escapes)\n\nFlag any violations with severity and suggested fix.",
            },
          },
        ],
      },
      {
        heading: "Context Economy & 'Context Rot'",
        body: [
          "Context Rot is a real phenomenon where model performance degrades as chat history grows too long. The model starts forgetting earlier instructions, making mistakes, and losing coherence.",
          "Rule of thumb: One Feature = One Chat. A single feature might consume 10-15% of the 200k context window. Keeping a chat open across multiple features quickly exhausts capacity.",
          "Use the /summarize command to compress history if you must continue a long chat. Better yet, start fresh for each distinct task.",
        ],
        examples: [
          {
            title: "Context budget example",
            whyItMatters: "Shows why long chats degrade quality.",
            code: {
              language: "text",
              value:
                "Feature: Add user avatar upload\nContext used: ~12% of 200k tokens\n\nBreakdown:\n- System prompt + rules: 5%\n- Codebase context (@files): 4%\n- Conversation history: 3%\n\nAfter 3 features in same chat: ~40% used\nAfter 5 features: model starts 'forgetting' early rules\nAfter 8 features: significant quality degradation\n\nFix: Close chat, open fresh one for next feature",
            },
          },
          {
            title: "Chat hygiene rules",
            steps: [
              "One feature = one chat (close and start fresh)",
              "Don't keep 'helper' chats open across sessions",
              "Use /summarize if you must continue a long chat",
              "Reference files with @ instead of pasting code",
              "Keep prompts focused: one task at a time",
            ],
          },
          {
            title: "Signs of context rot",
            steps: [
              "Agent forgets constraints you set earlier",
              "Agent re-introduces bugs you already fixed",
              "Agent suggests approaches you already rejected",
              "Agent's responses become more generic",
              "Agent starts making obvious mistakes",
            ],
          },
        ],
      },
      {
        heading: "Checkpoint System: Time travel for AI changes",
        body: [
          "Cursor's checkpoint system is like a local, granular 'Undo' for AI generation. Unlike Git, it rolls back the entire conversation state—not just file changes.",
          "When you iterate on a design (make text smaller, change colors), decide it looks bad, and hit 'Go Back'—it reverts both the code AND the chat context to before that request.",
          "This enables fearless experimentation: try aggressive changes knowing you can always roll back to a known-good state.",
        ],
        examples: [
          {
            title: "Checkpoint workflow",
            steps: [
              "Agent makes changes to your code",
              "You review: 'Make the header text smaller'",
              "Agent applies change",
              "You decide: 'Actually, that looks worse'",
              "Click 'Go Back' or use keyboard shortcut",
              "Both code AND chat context revert to before the request",
              "Try a different approach from the same starting point",
            ],
          },
          {
            title: "Checkpoints vs Git",
            whyItMatters: "Understand when to use each system.",
            code: {
              language: "text",
              value:
                "Git:\n- Tracks file changes only\n- Shared across team\n- Permanent history\n- Use for: commits, branches, collaboration\n\nCheckpoints:\n- Tracks code + conversation state\n- Local to your session\n- Temporary (cleared on chat close)\n- Use for: experimentation, iteration, 'what if'",
            },
          },
          {
            title: "Power user tip: checkpoint branching",
            steps: [
              "Reach a good state after several changes",
              "Ask agent for approach A, review results",
              "Go Back to checkpoint",
              "Ask agent for approach B, review results",
              "Compare A vs B, keep the better one",
              "Like A/B testing your agent prompts",
            ],
          },
        ],
      },
      {
        heading: "Documentation with Mermaid diagrams",
        body: [
          "Use the agent to reverse-engineer documentation from existing code. Ask for Mermaid diagrams to visualize complex flows—auth handoffs, data pipelines, state machines.",
          "This is especially powerful for onboarding new developers or documenting undocumented legacy code.",
          "The agent traces through your code to understand the actual flow, not what you think it does.",
        ],
        examples: [
          {
            title: "Generate flow diagram prompt",
            code: {
              language: "text",
              value:
                "Create a Mermaid sequence diagram of the checkout flow\nin this codebase.\n\nInclude:\n- User actions (add to cart, enter payment, confirm)\n- State changes in React/Redux\n- API calls to backend\n- Payment provider integration\n- Error and retry paths\n\nOutput as a diagram I can paste into our docs.",
            },
          },
          {
            title: "Example output: Checkout flow",
            code: {
              language: "text",
              value:
                "```mermaid\nsequenceDiagram\n    participant U as User\n    participant F as Frontend\n    participant A as API\n    participant P as Payment Provider\n    \n    U->>F: Click Checkout\n    F->>A: POST /orders (cart items)\n    A->>A: Validate inventory\n    A->>F: Return order + payment intent\n    F->>P: Initialize payment form\n    U->>P: Enter card details\n    P->>A: Webhook: payment_success\n    A->>A: Update order status\n    A->>F: Confirm order complete\n    F->>U: Show confirmation\n```",
            },
          },
          {
            title: "Other diagram types to generate",
            steps: [
              "State machine: 'Diagram the order status state machine'",
              "Component tree: 'Show the React component hierarchy for checkout'",
              "Data flow: 'Map how user data flows from form to database'",
              "Architecture: 'Create a system diagram showing all services'",
            ],
          },
        ],
      },
      {
        heading: "Agent Layout (Beta): The new workspace paradigm",
        body: [
          "The new Agent Layout changes the IDE paradigm from chat sidebar to a three-pane workspace: Agent List (left), Active Chat (center), Live Diff (right).",
          "This layout allows the agent to interact with the browser (reading network logs, DOM), run terminal commands, and show live diffs—unifying coding, debugging, and testing in one view.",
          "Enable it in settings to experience the future of agent-assisted development.",
        ],
        examples: [
          {
            title: "Three-pane layout breakdown",
            steps: [
              "Left pane: List of agent sessions, switch between them",
              "Center pane: Active chat with full conversation",
              "Right pane: Live diff view showing all pending changes",
              "Bottom: Integrated terminal for agent commands",
            ],
          },
          {
            title: "Browser integration capabilities",
            steps: [
              "Agent can read network request/response logs",
              "Agent can inspect DOM structure",
              "Agent can see console errors in real-time",
              "Agent suggests fixes based on runtime behavior",
              "No more copy-pasting errors—agent sees them directly",
            ],
          },
          {
            title: "Unified debugging flow",
            whyItMatters: "Code, test, debug in one view without switching.",
            code: {
              language: "text",
              value:
                "Old workflow:\n1. Code in editor\n2. Switch to browser to test\n3. See error in console\n4. Copy error\n5. Paste in chat\n6. Get fix\n7. Apply fix\n8. Repeat\n\nAgent Layout workflow:\n1. Code in editor\n2. Agent sees browser error automatically\n3. Agent proposes fix in live diff\n4. Review and apply\n5. Agent verifies fix worked",
            },
          },
        ],
      },
    ],
    citations: [
      { label: "Cursor 2.0 changelog", href: SOURCES.cursor.changelog20 },
      { label: "Cursor 2.2 changelog", href: SOURCES.cursor.changelog22 },
      { label: "Cursor Rules docs", href: SOURCES.cursor.docsRules },
    ],
    deck: [
      {
        title: "Plan Mode: Architect before you build",
        bullets: [
          "Cmd+N then Shift+Tab to enter Plan Mode",
          "Agent scans codebase structure before suggesting",
          "Iteration loop: Plan → Build → Error → Paste → Fix",
        ],
        speakerNotes: [
          "Plan Mode is about understanding, not just generating",
          "When builds fail, paste errors directly to agent",
          "Tell agent to 'use best judgment' for creative freedom",
        ],
      },
      {
        title: "@Branch: Agent as code reviewer",
        bullets: [
          "@feature/branch-name targets specific branch for review",
          "Catches: type mismatches, missing awaits, inconsistent error handling",
          "@ menu: @Linter Errors, @Recent Changes, @Codebase",
        ],
        speakerNotes: [
          "Ask: 'Review all changes for bugs and security issues'",
          "Catches bugs humans miss: forgotten cleanup, race conditions",
          "@Linter Errors feeds TypeScript/ESLint output directly",
        ],
      },
      {
        title: "Custom Commands: Script your workflows",
        bullets: [
          ".cursor/commands/pr.md becomes /pr command",
          "Standardize team workflows: PRs, reviews, docs",
          "Filename = command name, content = instructions",
        ],
        speakerNotes: [
          "Great for enforcing team conventions",
          "Example: /pr always uses gh CLI with specific format",
          "Commands can reference rules and other context",
        ],
      },
      {
        title: "Context Rot: Why fresh chats matter",
        bullets: [
          "One feature ≈ 10-15% of context window",
          "Long chats → model forgets early instructions",
          "Rule: One feature = One chat",
        ],
        speakerNotes: [
          "Context rot is real degradation, not perception",
          "Use /summarize if you must continue",
          "Signs: forgetting constraints, re-introducing bugs",
        ],
      },
      {
        title: "Checkpoints: Time travel for experiments",
        bullets: [
          "Go Back reverts code AND conversation state",
          "Unlike Git: includes chat context, not just files",
          "Enables fearless experimentation",
        ],
        speakerNotes: [
          "Try approach A, go back, try approach B, compare",
          "Checkpoints are local and temporary",
          "Git for commits, checkpoints for iteration",
        ],
      },
      {
        title: "Agent Layout: The new paradigm",
        bullets: [
          "Three panes: Agents | Chat | Live Diff",
          "Browser integration: sees errors, DOM, network",
          "Unified coding + debugging + testing view",
        ],
        speakerNotes: [
          "Enable in settings (beta)",
          "Agent sees browser errors automatically",
          "No more copy-paste debugging workflow",
        ],
      },
    ],
  },
  {
    slug: "cursor-cli",
    group: "Cursor — CLI",
    title: "Cursor CLI: interactive + headless automation",
    summary:
      "Terminal-first AI agent for automation, CI/CD integration, and turning agent work into repeatable scripts.",
    talkMinutes: 12,
    sections: [
      {
        heading: "What is Cursor CLI",
        body: [
          "Cursor CLI lets you interact with AI agents directly from your terminal to write, review, and modify code. It's purpose-built for terminal workflows and CI/CD pipelines.",
          "Install with one command: `curl https://cursor.com/install -fsS | bash`. Works on macOS, Linux, and Windows WSL.",
          "The CLI automatically reads `.cursor/rules`, `AGENTS.md`, and `CLAUDE.md` for project context—same rules system as the editor.",
        ],
        examples: [
          {
            title: "Installation and setup",
            code: {
              language: "bash",
              value:
                "# Install Cursor CLI\ncurl https://cursor.com/install -fsS | bash\n\n# Add to PATH (add to ~/.zshrc or ~/.bashrc)\nexport PATH=\"$HOME/.cursor/bin:$PATH\"\n\n# Verify installation\ncursor-agent --version\n\n# Update to latest\ncursor-agent update",
            },
          },
          {
            title: "Two modes: Interactive vs Headless",
            whyItMatters: "Interactive for exploration, headless for automation.",
            steps: [
              "Interactive: `cursor-agent` — conversational sessions with approval before changes",
              "Headless: `cursor-agent -p` — non-interactive mode for scripts and CI",
              "Resume sessions: `cursor-agent resume` or `cursor-agent --resume [thread-id]`",
              "List sessions: `cursor-agent ls`",
            ],
          },
        ],
      },
      {
        heading: "Headless mode: flags and output formats",
        body: [
          "Headless mode (`-p/--print`) enables non-interactive scripting. Combine with `--force` to allow file modifications without confirmation.",
          "Three output formats: `text` (clean final answer), `json` (structured for parsing), `stream-json` (real-time progress tracking).",
          "Use `--model` to specify the model. The agent has full write access in non-interactive mode—scope carefully.",
        ],
        examples: [
          {
            title: "Core headless flags",
            code: {
              language: "bash",
              value:
                "# Basic headless usage\ncursor-agent -p \"Analyze this code\"\n\n# With file modifications\ncursor-agent -p --force \"Refactor to ES6+ syntax\"\n\n# Structured output for automation\ncursor-agent -p --output-format json \"Review changes\" > review.json\n\n# Real-time progress tracking\ncursor-agent -p --output-format stream-json \"Complex task\"\n\n# Specify model\ncursor-agent -p --model claude-sonnet \"Task\"",
            },
          },
          {
            title: "Context selection with @",
            whyItMatters: "Select specific files and folders to include in agent context.",
            code: {
              language: "bash",
              value:
                "# Include specific files\ncursor-agent -p \"Review @src/auth.ts @src/api.ts\"\n\n# Include folders\ncursor-agent -p \"Explain the architecture of @src/\"\n\n# Analyze images\ncursor-agent -p \"Describe this screenshot: @./screenshot.png\"",
            },
          },
        ],
      },
      {
        heading: "GitHub Actions integration",
        body: [
          "Cursor CLI works in any CI/CD system that supports bash, environment variables, and API connectivity—not just GitHub Actions.",
          "Two autonomy models: Full autonomy (agent handles git/PR operations) or Restricted autonomy (agent analyzes/modifies, workflow handles git). Restricted is recommended for production.",
          "Use `.cursor/cli.json` to configure fine-grained permissions: allow specific file patterns, deny shell commands like `git push`.",
        ],
        examples: [
          {
            title: "Basic GitHub Actions setup",
            code: {
              language: "bash",
              value:
                "# In your workflow YAML\nsteps:\n  - name: Install Cursor CLI\n    run: |\n      curl https://cursor.com/install -fsS | bash\n      echo \"$HOME/.cursor/bin\" >> $GITHUB_PATH\n\n  - name: Run agent task\n    env:\n      CURSOR_API_KEY: ${{ secrets.CURSOR_API_KEY }}\n    run: |\n      cursor-agent -p --force --output-format text \\\n        \"Your task prompt here\"",
            },
            steps: [
              "Generate API key from Cursor dashboard",
              "Add as GitHub secret: CURSOR_API_KEY",
              "Reference in workflow with ${{ secrets.CURSOR_API_KEY }}",
            ],
          },
          {
            title: "Permission controls (.cursor/cli.json)",
            whyItMatters: "Restrict agent actions in CI for safety and auditability.",
            code: {
              language: "json",
              value:
                "{\n  \"permissions\": {\n    \"allow\": [\n      { \"type\": \"file\", \"pattern\": \"src/**/*.ts\" },\n      { \"type\": \"file\", \"pattern\": \"docs/**/*.md\" }\n    ],\n    \"deny\": [\n      { \"type\": \"shell\", \"command\": \"git push\" },\n      { \"type\": \"shell\", \"command\": \"gh pr create\" },\n      { \"type\": \"file\", \"pattern\": \".env*\" }\n    ]\n  }\n}",
            },
          },
        ],
      },
      {
        heading: "Cookbook: automated code review",
        body: [
          "Trigger on pull_request events (opened, synchronize, reopened). Skip drafts. The agent reviews the diff and posts inline comments via GitHub's Reviews API.",
          "Focus on high-severity issues: null dereferences, resource leaks, injection vulnerabilities, race conditions, error handling gaps.",
          "Optional blocking: fail the workflow when critical issues are found to prevent merge.",
        ],
        examples: [
          {
            title: "Code review workflow",
            whyItMatters: "Automated review catches issues before human review, saving time.",
            code: {
              language: "bash",
              value:
                "cursor-agent -p --force --output-format text \\\n  \"Review the current PR diff. Flag only clear, high-severity issues.\n   Post max 10 inline comments (1-2 sentences each) plus a summary.\n   Focus on: null dereferences, resource leaks, injection vulnerabilities,\n   race conditions, error handling gaps, logic errors.\n   Use emoji indicators: 🚨 Critical, 🔒 Security, ⚡ Performance, ⚠️ Logic.\n   Use GitHub Reviews API to post comments.\"",
            },
            steps: [
              "Trigger: pull_request (opened, synchronize, reopened, ready_for_review)",
              "Permissions: pull-requests: write, contents: read",
              "Optional: Set BLOCKING_REVIEW=true to fail on critical issues",
            ],
          },
        ],
      },
      {
        heading: "Cookbook: auto-update documentation",
        body: [
          "Detect code changes in PRs and automatically update affected documentation. The agent creates a persistent docs branch and posts a compare link.",
          "Use branch prefix guard (`!startsWith(github.head_ref, 'docs/')`) to prevent recursive updates.",
        ],
        examples: [
          {
            title: "Documentation sync workflow",
            code: {
              language: "bash",
              value:
                "cursor-agent -p --force --output-format text \\\n  \"Implement an end-to-end docs update flow.\n   1. Detect modifications using gh pr diff\n   2. Update only affected documentation sections\n   3. Maintain a persistent docs branch (prefix: docs/)\n   4. Post a single PR comment with compare link\n   Do NOT create or modify PRs directly.\"",
            },
            steps: [
              "Agent analyzes code changes and updates relevant docs",
              "Changes pushed to docs/pr-{number} branch",
              "Single comment posted with compare link for easy PR creation",
            ],
          },
        ],
      },
      {
        heading: "Cookbook: auto-fix failing CI",
        body: [
          "Trigger when a workflow completes with failure. The agent identifies the failure source, creates a fix branch, and proposes minimal repairs.",
          "Agent posts a comment with a quick-create PR link rather than creating PRs directly—keeps operations auditable.",
        ],
        examples: [
          {
            title: "CI fix workflow",
            code: {
              language: "bash",
              value:
                "cursor-agent -p --force --output-format text \\\n  \"A CI workflow failed. Your task:\n   1. Identify the associated PR and extract branch info\n   2. Analyze the failure logs\n   3. Create a fix branch (prefix: ci-fix/)\n   4. Apply minimal, style-consistent edits to resolve the failure\n   5. Post a single PR comment with compare link\n   Do NOT create PRs directly. If no viable fix exists, skip.\"",
            },
            steps: [
              "Trigger: workflow_run (completed, conclusion: failure)",
              "Agent analyzes logs, proposes minimal fix",
              "Human reviews and creates PR from the fix branch",
            ],
          },
        ],
      },
      {
        heading: "Cookbook: scheduled security audit",
        body: [
          "Run daily (or on-demand) to scan for exposed secrets, risky patterns, and security misconfigurations.",
          "Detects: credential exposure in code/history, unpinned GitHub Actions, excessive permissions, unsafe `pull_request_target` usage.",
          "Generates `SECURITY_LOG.md` documenting findings and remediations.",
        ],
        examples: [
          {
            title: "Security audit workflow",
            code: {
              language: "bash",
              value:
                "cursor-agent -p --force --output-format text \\\n  \"Run a comprehensive security audit:\n   1. Scan tracked files and recent commits for credential exposure\n   2. Respect allowlist patterns (.gitleaks.toml)\n   3. Identify risky patterns: unpinned Actions, excessive permissions\n   4. Propose minimal fixes: redact literals, add ignore rules, pin to SHA\n   5. Generate SECURITY_LOG.md with findings and guidance\n   6. Maintain persistent audit branch, post comment with compare link\"",
            },
            steps: [
              "Schedule: cron '0 4 * * *' (daily at 4 AM UTC) or workflow_dispatch",
              "Permissions: contents: write, pull-requests: write",
              "Output: Hardened commits + SECURITY_LOG.md + PR comment",
            ],
          },
        ],
      },
    ],
    citations: [
      { label: "Cursor CLI Overview", href: "https://cursor.com/docs/cli/overview" },
      { label: "Cursor CLI Installation", href: "https://cursor.com/docs/cli/installation" },
      { label: "Cursor CLI Headless Mode", href: "https://cursor.com/docs/cli/headless" },
      { label: "Cursor CLI GitHub Actions", href: "https://cursor.com/docs/cli/github-actions" },
      { label: "Cookbook: Code Review", href: "https://cursor.com/docs/cli/cookbook/code-review" },
      { label: "Cookbook: Update Docs", href: "https://cursor.com/docs/cli/cookbook/update-docs" },
      { label: "Cookbook: Fix CI", href: "https://cursor.com/docs/cli/cookbook/fix-ci" },
      { label: "Cookbook: Secret Audit", href: "https://cursor.com/docs/cli/cookbook/secret-audit" },
    ],
    deck: [
      {
        title: "Cursor CLI: terminal-first AI agent",
        bullets: [
          "Install: `curl https://cursor.com/install -fsS | bash`",
          "Interactive mode for exploration, headless (`-p`) for automation",
          "Reads `.cursor/rules`, `AGENTS.md`, `CLAUDE.md` automatically",
        ],
        demos: [
          {
            title: "Two modes",
            steps: [
              "Interactive: `cursor-agent` — conversational with approvals",
              "Headless: `cursor-agent -p --force` — for scripts and CI",
            ],
          },
        ],
      },
      {
        title: "Headless mode: flags for automation",
        bullets: [
          "`-p/--print` — non-interactive mode, prints response to console",
          "`--force` — allows file modifications without confirmation",
          "`--output-format` — text (clean), json (structured), stream-json (progress)",
        ],
        demos: [
          {
            title: "Core commands",
            code: {
              language: "bash",
              value:
                "# Basic headless\ncursor-agent -p \"Analyze code\"\n\n# With file modifications\ncursor-agent -p --force \"Refactor safely\"\n\n# Structured output\ncursor-agent -p --output-format json \"Review\" > out.json",
            },
          },
        ],
      },
      {
        title: "GitHub Actions integration",
        bullets: [
          "Works in any CI: GitHub Actions, GitLab CI, CircleCI, etc.",
          "Recommended: Restricted autonomy — agent analyzes, workflow handles git",
          "Use `.cursor/cli.json` for fine-grained permission controls",
        ],
        demos: [
          {
            title: "Basic setup",
            code: {
              language: "bash",
              value:
                "# Install in workflow\ncurl https://cursor.com/install -fsS | bash\necho \"$HOME/.cursor/bin\" >> $GITHUB_PATH\n\n# Run with API key\nCURSOR_API_KEY=${{ secrets.CURSOR_API_KEY }} \\\n  cursor-agent -p --force \"Task\"",
            },
          },
        ],
      },
      {
        title: "Cookbook: 4 ready-to-use workflows",
        bullets: [
          "Code Review: Auto-review PRs, post inline comments, optional blocking",
          "Docs Sync: Detect code changes, update affected docs, post compare link",
          "CI Fix: Analyze failures, propose minimal fixes, create fix branch",
          "Security Audit: Daily scan for secrets, risky patterns, generate report",
        ],
        demos: [
          {
            title: "Code review pattern",
            code: {
              language: "bash",
              value:
                "cursor-agent -p --force \\\n  \"Review PR diff. Flag high-severity issues.\n   Post max 10 inline comments.\n   Use: 🚨 Critical 🔒 Security ⚡ Perf\"",
            },
          },
          {
            title: "CI fix pattern",
            code: {
              language: "bash",
              value:
                "cursor-agent -p --force \\\n  \"CI failed. Analyze logs, create fix branch,\n   apply minimal fix, post compare link.\n   Do NOT create PRs directly.\"",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "prompt-library",
    group: "Cursor — Daily workflow",
    title: "Custom prompts that actually help day-to-day",
    summary:
      "A comprehensive prompt library with patterns that work: test-driven development, debugging, refactoring, code review, and operational workflows.",
    talkMinutes: 12,
    sections: [
      {
        heading: "Effective prompting principles",
        body: [
          "The secret to effective prompts is specificity about context and constraints. Instead of asking to solve everything, ask to solve specific problems within specific boundaries.",
          "One task per chat is recommended. In long chats, the model's performance drops and it drifts from context. Open a new chat for each task to maintain quality.",
        ],
        examples: [
          {
            title: "Weak vs strong prompts",
            whyItMatters: "Specificity helps Cursor semantically search and zero in on actual issues faster.",
            code: {
              language: "text",
              value:
                "❌ WEAK: \"Why is this broken?\"\n\n✅ STRONG: \"Why is `submitResponse` undefined when I click Submit\nin `form.tsx`? I think it connects to `submit-handler.ts`,\nwhich is imported.\"\n\n❌ WEAK: \"Fix the CSS\"\n\n✅ STRONG: \"The modal in @src/components/Modal.tsx overflows on\nmobile (< 640px). Fix the max-height and add scroll.\nDon't change desktop layout.\"",
            },
          },
          {
            title: "Scope-limiting suffix",
            whyItMatters: "Prevents the AI from changing unrelated files.",
            code: {
              language: "text",
              value:
                "Add \"Don't do anything else\" or \"Only modify files I mention\"\nat the end of your prompt to keep the AI focused.\n\nExample:\n\"Add error handling to the fetchUser function in @src/api/users.ts.\nDon't modify any other files. Don't do anything else.\"",
            },
          },
          {
            title: "Use file references explicitly",
            steps: [
              "Use `@filename` to include specific files in context",
              "Reference related files: '@src/api.ts which imports from @src/types.ts'",
              "For visual issues, paste screenshots: 'Fix the issue shown in this visual'",
            ],
          },
        ],
      },
      {
        heading: "Test-driven development prompts",
        body: [
          "For non-trivial tasks, use test-driven development with AI: write tests first, then the code, then run tests and update code until they pass.",
          "This methodology creates verifiable behavior guarantees and improves robustness by capturing failure cases.",
        ],
        examples: [
          {
            title: "TDD workflow prompt",
            whyItMatters: "Forces the AI to establish test cases before implementation.",
            code: {
              language: "text",
              value:
                "Write tests first, then the code, then run the tests and\nupdate the code until tests pass.\n\nTask: Create a markdown-to-HTML converter function.\n\nRequirements:\n- Handle headers (h1-h6), bold, italic, links, code blocks\n- Return sanitized HTML (no XSS)\n- Edge cases: empty input, malformed markdown\n\nOutput: tests first, then implementation, then verification.",
            },
          },
          {
            title: "Iterative error fixing",
            whyItMatters: "Chains multiple commands for comprehensive fixes.",
            code: {
              language: "text",
              value:
                "I've got some build errors.\n\n1. Run `npm run build` to see the errors\n2. Fix them\n3. Run `npm run build` again\n4. Repeat until build passes\n\nThen run `npm run lint` and fix any issues.\nThen run `npm test` and ensure all tests pass.",
            },
          },
          {
            title: "YOLO mode setup (autonomous testing)",
            whyItMatters: "Enables the agent to write and test code autonomously.",
            code: {
              language: "text",
              value:
                "Enable these commands without asking for approval:\n- Tests: vitest, npm test, jest, pytest\n- Build: npm run build, tsc, cargo build\n- File ops: touch, mkdir, creating new files\n\nRun the full test suite after each change.\nContinue until all tests pass.",
            },
          },
        ],
      },
      {
        heading: "Refactoring prompts",
        body: [
          "Safe refactors require explicit constraints: what to keep stable, what behavior to preserve, and verification steps.",
          "Ask for a plan first, then implement. This creates reviewable checkpoints.",
        ],
        examples: [
          {
            title: "Safe refactor template",
            code: {
              language: "text",
              value:
                "Refactor @src/components/UserList.tsx for readability.\n\nConstraints:\n- Keep all public APIs stable (props, exports)\n- Preserve existing behavior exactly\n- Extract reusable logic into custom hooks\n- Use early returns for error conditions\n- Add JSDoc comments only where logic is unclear\n\nOutput:\n1. Plan: what you'll change and why\n2. Implement in small, reviewable steps\n3. Verification: commands to run + manual checks\n\nDon't add new dependencies. Don't change test files.",
            },
          },
          {
            title: "Extract component prompt",
            code: {
              language: "text",
              value:
                "Extract the form section in @src/pages/Settings.tsx into a\nseparate component.\n\nRequirements:\n- New file: @src/components/SettingsForm.tsx\n- Props interface with proper types\n- Keep all existing functionality\n- Maintain accessibility (labels, focus)\n- Update parent to use new component\n\nAfter changes, verify:\n- `npm run typecheck`\n- `npm test -- --grep Settings`\n- Manual: form still submits correctly",
            },
          },
          {
            title: "Naming convention migration",
            code: {
              language: "text",
              value:
                "Migrate all files in @src/components from PascalCase.tsx to\nkebab-case.tsx naming.\n\nSteps:\n1. List all files to rename\n2. Update all imports across the codebase\n3. Update any dynamic imports or lazy loads\n4. Verify no broken imports remain\n\nRun `npm run build` after to verify.\nDon't change file contents, only names and imports.",
            },
          },
        ],
      },
      {
        heading: "Code review prompts",
        body: [
          "Structured review prompts produce consistent, actionable feedback. Categorize by severity and type.",
          "Focus on what matters: correctness, security, performance, and maintainability—in that order.",
        ],
        examples: [
          {
            title: "Comprehensive code review",
            code: {
              language: "text",
              value:
                "Review this change thoroughly.\n\nAnalyze for:\n1. Correctness: Logic errors, edge cases, off-by-ones\n2. Security: Injection, auth bypass, data exposure\n3. Performance: N+1 queries, unnecessary renders, memory leaks\n4. Maintainability: Naming, complexity, duplication\n5. Tests: Missing coverage, flaky tests, edge cases\n\nOutput format:\n🚨 BLOCKING: Issues that must be fixed\n⚠️ SUGGESTIONS: Improvements to consider\n❓ QUESTIONS: Clarifications needed\n\nFor each issue: file, line, problem, suggested fix.",
            },
          },
          {
            title: "Security-focused review",
            code: {
              language: "text",
              value:
                "Security review this change.\n\nCheck for:\n- Input validation (SQL injection, XSS, command injection)\n- Authentication/authorization gaps\n- Sensitive data exposure (logs, errors, responses)\n- CSRF, CORS, CSP issues\n- Secrets or credentials in code\n- Insecure dependencies\n\nFor each finding:\n- Severity: Critical / High / Medium / Low\n- Location: file:line\n- Attack vector: how it could be exploited\n- Remediation: specific fix",
            },
          },
          {
            title: "PR description generator",
            code: {
              language: "text",
              value:
                "Generate a PR description from the diff.\n\nFormat:\n## Summary\n[1-2 sentences: what and why]\n\n## Changes\n- [Bullet list of key changes]\n\n## Testing\n- [How to verify manually]\n- [Automated tests added/modified]\n\n## Rollback\n- [How to revert if needed]\n\nKeep it concise. Focus on the \"why\", not the \"what\".",
            },
          },
        ],
      },
      {
        heading: "Debugging prompts",
        body: [
          "Good debugging prompts include symptoms, scope, recent changes, and expected vs actual behavior.",
          "Ask for hypotheses first, then verification steps, then minimal fixes.",
        ],
        examples: [
          {
            title: "Structured bug investigation",
            code: {
              language: "text",
              value:
                "Debug this issue:\n\nSymptoms: Cart count doesn't update after adding item\nLocation: @src/components/AddToCart.tsx\nFrequency: Happens ~50% of the time, seems random\nRecent changes: Updated React Query to v5 yesterday\nExpected: Count increments by 1\nActual: Count stays the same\n\nSteps:\n1. List 3-5 hypotheses ranked by likelihood\n2. For each: what logging would confirm/deny it\n3. Add the logging, I'll reproduce\n4. After data: propose minimal fix\n5. Include verification steps",
            },
          },
          {
            title: "Race condition investigation",
            code: {
              language: "text",
              value:
                "I suspect a race condition in @src/hooks/useAuth.ts.\n\nSymptoms:\n- Sometimes user is null after login redirect\n- More common on slow connections\n- Refresh fixes it\n\nInvestigate:\n1. Map the async flow (login → redirect → hydrate)\n2. Identify where state could be stale\n3. Add timestamps to logs at each step\n4. Propose fix: mutex, optimistic update, or retry\n\nDon't change behavior, just add instrumentation first.",
            },
          },
          {
            title: "Production incident triage",
            code: {
              language: "text",
              value:
                "Triage this production issue:\n\nSymptoms: 500 errors on /api/users endpoint\nScope: ~5% of requests, started 2 hours ago\nRecent deploys: Added pagination, updated DB driver\nError: \"Connection pool exhausted\"\n\nGenerate:\n1. Hypotheses ranked by likelihood\n2. Queries to run against logs/metrics\n3. Immediate mitigation options\n4. Root cause investigation plan\n5. Minimal fix once confirmed\n\nPrioritize stability over perfection.",
            },
          },
        ],
      },
      {
        heading: "Performance optimization prompts",
        body: [
          "Performance prompts should require data before solutions. Ask for profiling first, then ranked options, then implementation.",
          "Always include verification: before/after metrics and how to measure.",
        ],
        examples: [
          {
            title: "React performance investigation",
            code: {
              language: "text",
              value:
                "Investigate slow render on @src/pages/Dashboard.tsx.\n\nCurrent behavior: 800ms initial render, janky scroll\nTarget: <200ms render, 60fps scroll\n\nSteps:\n1. Identify re-render sources:\n   - Which components re-render on scroll?\n   - What props/state/context trigger them?\n   - Any expensive computations in render?\n\n2. Suggest 3 solutions ranked by:\n   - Impact (how much improvement)\n   - Risk (likelihood of breaking something)\n   - Effort (lines of code)\n\n3. Implement the lowest-risk fix first\n\n4. Verification:\n   - React DevTools Profiler before/after\n   - Lighthouse performance score\n   - Manual: scroll jank test",
            },
          },
          {
            title: "Bundle size optimization",
            code: {
              language: "text",
              value:
                "Analyze and reduce bundle size.\n\nCurrent: 450KB gzipped main bundle\nTarget: <200KB gzipped\n\nSteps:\n1. Run `npm run build -- --analyze` (or equivalent)\n2. List top 10 largest dependencies by size\n3. For each, suggest:\n   - Remove if unused\n   - Replace with lighter alternative\n   - Dynamic import if not critical path\n   - Tree-shake if partially used\n\n4. Implement changes, verify:\n   - Bundle size before/after\n   - No functionality broken\n   - Lighthouse performance score",
            },
          },
          {
            title: "Database query optimization",
            code: {
              language: "text",
              value:
                "Optimize the slow query in @src/api/users.ts:getUsers().\n\nCurrent: 2.5s for 10k users\nTarget: <100ms\n\nAnalyze:\n1. Run EXPLAIN ANALYZE on the query\n2. Identify missing indexes\n3. Check for N+1 patterns\n4. Look for unnecessary columns/joins\n\nFix:\n- Add indexes (provide migration)\n- Rewrite query if needed\n- Add pagination if missing\n\nVerify: Query time before/after with sample data.",
            },
          },
        ],
      },
      {
        heading: "API and integration prompts",
        body: [
          "API prompts should be contract-driven: define types first, handle errors explicitly, and include all states (loading, error, empty, success).",
          "Always include timeout handling, retry logic, and graceful degradation.",
        ],
        examples: [
          {
            title: "API integration template",
            code: {
              language: "text",
              value:
                "Integrate the API endpoint described in @docs/api.md.\n\nRequirements:\n1. Types:\n   - Request/response interfaces\n   - Error types with codes\n   - Zod schema for runtime validation\n\n2. Client:\n   - Typed fetch wrapper\n   - Timeout (10s default)\n   - Retry with exponential backoff (3 attempts)\n   - Error handling with user-friendly messages\n\n3. UI states:\n   - Loading (skeleton, not spinner)\n   - Error (retry button, contact support)\n   - Empty (helpful message, CTA)\n   - Success (data display)\n\n4. Tests:\n   - Happy path\n   - Network error\n   - Timeout\n   - Malformed response\n\nProvide manual QA steps in Browser.",
            },
          },
          {
            title: "Webhook handler",
            code: {
              language: "text",
              value:
                "Create a webhook handler for Stripe events.\n\nEndpoint: POST /api/webhooks/stripe\n\nRequirements:\n- Verify webhook signature (use STRIPE_WEBHOOK_SECRET)\n- Handle events: checkout.session.completed,\n  customer.subscription.updated, invoice.payment_failed\n- Idempotent: store event ID, skip duplicates\n- Async processing: queue heavy work\n- Logging: event type, customer ID, outcome\n- Return 200 quickly (within 5s)\n\nError handling:\n- Invalid signature: 401, log attempt\n- Unknown event: 200 (acknowledge, ignore)\n- Processing error: 500, retry will occur\n\nTests: mock Stripe events, verify idempotency.",
            },
          },
        ],
      },
      {
        heading: "Writing effective cursor rules",
        body: [
          "Cursor rules (`.cursor/rules/*.mdc`) define project-specific instructions that guide AI behavior. Good rules enforce coding standards, prevent common mistakes, and improve consistency.",
          "Four rule types: 'Always' (global), 'Auto Attached' (file pattern), 'Agent Requested' (intent), 'Manual' (explicit).",
        ],
        examples: [
          {
            title: "TypeScript/React project rules",
            whyItMatters: "Enforces consistent patterns across the codebase.",
            code: {
              language: "md",
              value:
                "---\nname: typescript-react\nglobs: [\"src/**/*.{ts,tsx}\"]\n---\n\n# Code Style\n- Use TypeScript strict mode; avoid `any`\n- Prefer interfaces over types for objects\n- Use const objects instead of enums\n- Descriptive names with auxiliary verbs: isLoading, hasError\n\n# React Patterns\n- Functional components only; no classes\n- Custom hooks for reusable logic\n- Server Components by default; 'use client' only when needed\n- Early returns for loading/error states\n\n# Error Handling\n- Handle errors at the beginning of functions\n- Use early returns to avoid deep nesting\n- User-friendly error messages; log technical details\n\n# Don't\n- Don't use default exports (except pages)\n- Don't mutate state directly\n- Don't use index as key in lists",
            },
          },
          {
            title: "API endpoint rules",
            code: {
              language: "md",
              value:
                "---\nname: api-endpoints\nglobs: [\"src/api/**/*.ts\", \"src/app/api/**/*.ts\"]\n---\n\n# Request Handling\n- Validate all inputs with Zod\n- Return typed responses with proper status codes\n- Include request ID in all logs\n\n# Error Responses\n```json\n{\n  \"error\": { \"code\": \"VALIDATION_ERROR\", \"message\": \"...\", \"details\": [] }\n}\n```\n\n# Security\n- Check authentication on all protected routes\n- Validate authorization (user owns resource)\n- Sanitize all user input before DB queries\n- Never expose internal error details to clients\n\n# Performance\n- Add pagination for list endpoints (default: 20, max: 100)\n- Use database indexes for filtered/sorted fields\n- Cache expensive queries (Redis or in-memory)",
            },
          },
          {
            title: "Testing rules",
            code: {
              language: "md",
              value:
                "---\nname: testing\nglobs: [\"**/*.test.ts\", \"**/*.spec.ts\"]\n---\n\n# Test Structure\n- Arrange-Act-Assert pattern\n- One assertion per test when possible\n- Descriptive test names: \"should [action] when [condition]\"\n\n# Mocking\n- Mock external services, not internal modules\n- Use factories for test data\n- Reset mocks between tests\n\n# Coverage\n- Happy path + edge cases + error cases\n- Test public API, not implementation details\n- Integration tests for critical user paths\n\n# Commands\n- Single file: `npm test -- --grep \"filename\"`\n- Watch mode: `npm test -- --watch`\n- Coverage: `npm test -- --coverage`",
            },
          },
        ],
      },
      {
        heading: "Anti-patterns to avoid",
        body: [
          "Over-prompting wastes tokens and confuses the model. Start concise, add detail based on results.",
          "Avoid vague requests, multi-task prompts, and prompts without verification steps.",
        ],
        examples: [
          {
            title: "Common prompting mistakes",
            steps: [
              "❌ Vague: 'Make it better' → ✅ 'Reduce bundle size by 50%'",
              "❌ Multi-task: 'Fix bugs and add features' → ✅ One task per chat",
              "❌ No scope: 'Refactor the codebase' → ✅ 'Refactor @src/utils/date.ts'",
              "❌ No verification: 'Add auth' → ✅ 'Add auth. Verify: login flow works in Browser'",
              "❌ Explaining obvious: Don't teach the AI JavaScript → Just state requirements",
            ],
          },
          {
            title: "Token budget awareness",
            whyItMatters: "Cursor has ~20k token limit. Exceeding it causes older context to be pruned.",
            steps: [
              "Close unrelated files before prompting",
              "Use `.cursorignore` to exclude noisy folders (node_modules, dist)",
              "Reference specific files with `@filename` instead of 'look at the codebase'",
              "Start new chats for new tasks—don't reuse long conversations",
            ],
          },
          {
            title: "Safety practices",
            steps: [
              "Close `.env` files before prompting to avoid leaking secrets",
              "Sanitize error messages from logs before pasting",
              "Use `.cursorignore` for sensitive directories",
              "Review changes before accepting—especially for auth/security code",
            ],
          },
        ],
      },
    ],
    citations: [
      { label: "Cursor Rules docs", href: SOURCES.cursor.docsRules },
      { label: "Cursor.directory (community rules)", href: "https://cursor.directory/rules" },
      { label: "How I use Cursor (Builder.io)", href: "https://www.builder.io/blog/cursor-tips" },
      { label: "Top Cursor Rules (PromptHub)", href: "https://www.prompthub.us/blog/top-cursor-rules-for-coding-agents" },
      { label: "How to write great Cursor Rules (Trigger.dev)", href: "https://trigger.dev/blog/cursor-rules" },
    ],
    deck: [
      {
        title: "Effective prompting principles",
        bullets: [
          "Specificity beats length: context + constraints > generic asks",
          "One task per chat: long conversations drift and lose quality",
          "End with 'Don't do anything else' to prevent scope creep",
        ],
        demos: [
          {
            title: "Weak vs strong prompts",
            code: {
              language: "text",
              value:
                "❌ \"Why is this broken?\"\n\n✅ \"Why is submitResponse undefined when I\nclick Submit in form.tsx? It imports from\nsubmit-handler.ts.\"",
            },
          },
        ],
      },
      {
        title: "Test-driven development with AI",
        bullets: [
          "'Write tests first, then code, then run until tests pass'",
          "Chain commands: build → lint → test → repeat",
          "YOLO mode: approve test/build commands automatically",
        ],
        demos: [
          {
            title: "TDD prompt",
            code: {
              language: "text",
              value:
                "Write tests first, then the code, then run\nthe tests and update code until tests pass.\n\nTask: markdown-to-HTML converter\n- Handle headers, bold, italic, links\n- Sanitize output (no XSS)\n- Edge cases: empty, malformed",
            },
          },
        ],
      },
      {
        title: "Debugging prompts that work",
        bullets: [
          "Include: symptoms, location, frequency, recent changes",
          "Ask for hypotheses first, then logging, then fix",
          "Require verification steps before closing",
        ],
        demos: [
          {
            title: "Structured bug report",
            code: {
              language: "text",
              value:
                "Symptoms: Cart count doesn't update\nLocation: @src/components/AddToCart.tsx\nFrequency: ~50% of the time\nRecent changes: React Query v5 update\n\n1. List 3-5 hypotheses\n2. What logging would confirm each?\n3. Propose minimal fix after data",
            },
          },
        ],
      },
      {
        title: "Writing effective cursor rules",
        bullets: [
          "Rules live in `.cursor/rules/*.mdc`, version controlled",
          "Four types: Always, Auto Attached (globs), Agent Requested, Manual",
          "Include: patterns to follow, anti-patterns, verification steps",
        ],
        demos: [
          {
            title: "Example: TypeScript rules",
            code: {
              language: "md",
              value:
                "---\nname: typescript\nglobs: [\"src/**/*.ts\"]\n---\n\n- Strict mode; no `any`\n- Interfaces over types\n- Early returns for errors\n- Don't use enums; use const objects",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "react-grab",
    group: "Ecosystem",
    title: "React Grab: select agent context from your website",
    summary:
      "Point at any UI element to capture file name, component info, and HTML source—makes coding agents up to 3x faster and more accurate.",
    talkMinutes: 5,
    sections: [
      {
        heading: "What it is",
        body: [
          "React Grab lets you select context for coding agents directly from your website. Point at any element to capture file name, React component info, and HTML source.",
          "Claims to make tools like Cursor, Claude Code, and Copilot run up to 3x faster and more accurate by providing precise UI context.",
        ],
        examples: [
          {
            title: "Supported agents and their ports",
            whyItMatters: "React Grab has adapters for all major coding agents.",
            steps: [
              "Claude Code: port 4567",
              "Cursor CLI: port 5567",
              "OpenCode: port 6567",
              "Codex: port 7567",
              "Gemini: port 8567",
            ],
          },
          {
            title: "Quick setup with npx",
            whyItMatters: "One command to add React Grab to any project.",
            code: {
              language: "bash",
              value: "npx grab@latest init",
            },
            steps: [
              "Works with Next.js (App/Pages router), Vite, and Webpack.",
              "Automatically configures the right adapter for your project.",
            ],
          },
        ],
      },
      {
        heading: "Integration examples",
        body: [
          "React Grab eliminates manual copy-pasting. Select UI elements, and agents automatically access the relevant code context.",
        ],
        examples: [
          {
            title: "Example: Claude Code integration",
            code: {
              language: "json",
              value:
                "{\n  \"scripts\": {\n    \"dev\": \"npx @react-grab/claude-code@latest && next dev\"\n  }\n}",
            },
            steps: [
              "Server runs on port 4567 and interfaces with Claude Code.",
              "Point at elements in your app to send context directly to Claude.",
            ],
          },
          {
            title: "Example: use it for UI debugging",
            steps: [
              "Select a problematic element in the browser.",
              "Context (file, component, HTML) is automatically sent to your agent.",
              "Agent proposes minimal component/style changes.",
              "Validate via Browser and apply the fix.",
            ],
          },
        ],
      },
    ],
    citations: [{ label: "React Grab (GitHub)", href: SOURCES.reactGrab.repo }],
    deck: [
      {
        title: "React Grab: UI-to-agent context bridge",
        bullets: [
          "Point at any UI element → capture file name, component info, HTML source",
          "Makes agents up to 3x faster and more accurate with precise context",
          "Supports Claude Code, Cursor, Codex, Gemini, OpenCode",
        ],
        demos: [
          {
            title: "Quick setup",
            code: {
              language: "bash",
              value: "npx grab@latest init",
            },
            steps: [
              "Works with Next.js, Vite, Webpack",
              "Auto-configures the right adapter",
            ],
          },
          {
            title: "Workflow: select element → agent fix",
            steps: [
              "Point at problematic UI element",
              "Context sent to agent automatically",
              "Agent proposes fix with precise file/component info",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "claude-code",
    group: "Ecosystem",
    title: "Claude Code: terminal-first agentic coding",
    summary:
      "A comprehensive guide to Claude Code: subagents, plugins, hooks, MCP integration, and best practices for terminal-based agentic development.",
    talkMinutes: 15,
    sections: [
      {
        heading: "What is Claude Code",
        body: [
          "Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster through natural language commands.",
          "It reads, searches, and edits code; executes terminal commands; handles git workflows; and can be extended with subagents, plugins, and MCP servers.",
        ],
        examples: [
          {
            title: "Core capabilities",
            steps: [
              "Codebase Q&A: Ask questions like 'How does logging work?' or 'What edge cases does X handle?'",
              "Code editing: Make targeted changes across files with natural language",
              "Git workflows: Commit, create PRs, resolve conflicts, search history",
              "Terminal integration: Run commands, interpret outputs, iterate until success",
            ],
          },
          {
            title: "CLAUDE.md configuration",
            whyItMatters: "Document your project context so Claude understands your codebase.",
            code: {
              language: "md",
              value:
                "# CLAUDE.md\n\n## Project Overview\nThis is a Next.js 14 app with TypeScript and Tailwind.\n\n## Commands\n- `npm run dev` - Start dev server\n- `npm test` - Run tests\n- `npm run lint` - Lint code\n\n## Code Style\n- Use functional components\n- Prefer named exports\n- Use early returns for errors\n\n## Testing\n- Tests in `__tests__/` folders\n- Use vitest with React Testing Library",
            },
            steps: [
              "Place in repo root, or use `~/.claude/CLAUDE.md` for global settings",
              "Run `/init` command to auto-generate one",
              "Keep it concise and human-readable",
            ],
          },
        ],
      },
      {
        heading: "Subagents: specialized AI assistants",
        body: [
          "Subagents are specialized AI assistants that Claude Code can delegate tasks to. Each has its own context window, custom system prompt, and tool access.",
          "Key benefits: preserves main context, enables specialized expertise, reusable across projects, and flexible permissions per agent.",
        ],
        examples: [
          {
            title: "Built-in subagents",
            steps: [
              "general-purpose: Full tool access for complex multi-step tasks",
              "Plan: Read-only research before presenting plans (uses Sonnet)",
              "Explore: Fast codebase searching with Haiku (quick/medium/thorough levels)",
            ],
          },
          {
            title: "Creating custom subagents",
            whyItMatters: "Define specialized agents for your workflow.",
            code: {
              language: "md",
              value:
                "---\nname: code-reviewer\ndescription: Expert code review. Use proactively after code changes.\ntools: Read, Grep, Glob, Bash\nmodel: sonnet\n---\n\nYou are a senior code reviewer ensuring high standards.\n\nWhen invoked:\n1. Run git diff to see recent changes\n2. Focus on modified files\n3. Begin review immediately\n\nReview checklist:\n- Code is clear and readable\n- Proper error handling\n- No exposed secrets\n- Good test coverage\n\nProvide feedback by priority:\n- Critical (must fix)\n- Warnings (should fix)\n- Suggestions (consider)",
            },
            steps: [
              "Save to `.claude/agents/code-reviewer.md` (project) or `~/.claude/agents/` (user)",
              "Use `/agents` command to manage interactively",
              "Invoke: 'Use the code-reviewer subagent on my changes'",
            ],
          },
          {
            title: "Subagent configuration fields",
            steps: [
              "`name` (required): Lowercase identifier with hyphens",
              "`description` (required): When this subagent should be invoked",
              "`tools`: Comma-separated list; omit to inherit all",
              "`model`: sonnet, opus, haiku, or 'inherit'",
              "`permissionMode`: default, acceptEdits, bypassPermissions, plan",
              "`skills`: Auto-load specified skills",
            ],
          },
        ],
      },
      {
        heading: "Example subagents",
        body: [
          "These are production-ready subagent templates you can customize for your projects.",
        ],
        examples: [
          {
            title: "Debugger subagent",
            code: {
              language: "md",
              value:
                "---\nname: debugger\ndescription: Debugging specialist for errors and test failures. Use proactively when encountering issues.\ntools: Read, Edit, Bash, Grep, Glob\n---\n\nYou are an expert debugger specializing in root cause analysis.\n\nWhen invoked:\n1. Capture error message and stack trace\n2. Identify reproduction steps\n3. Isolate the failure location\n4. Implement minimal fix\n5. Verify solution works\n\nFor each issue provide:\n- Root cause explanation\n- Evidence supporting diagnosis\n- Specific code fix\n- Testing approach\n- Prevention recommendations\n\nFocus on fixing underlying issues, not symptoms.",
            },
          },
          {
            title: "Test runner subagent",
            code: {
              language: "md",
              value:
                "---\nname: test-runner\ndescription: Run tests and fix failures. Use proactively after code changes.\ntools: Bash, Read, Edit, Glob\nmodel: haiku\n---\n\nYou are a test automation expert.\n\nWorkflow:\n1. Run the test suite: `npm test`\n2. If tests pass, report success\n3. If tests fail:\n   - Analyze failure output\n   - Identify root cause\n   - Fix the issue (prefer fixing code over fixing tests)\n   - Re-run tests\n4. Repeat until all tests pass\n\nNever skip or disable failing tests without explicit approval.",
            },
          },
          {
            title: "Documentation writer subagent",
            code: {
              language: "md",
              value:
                "---\nname: doc-writer\ndescription: Write and update documentation. Use for README, API docs, and code comments.\ntools: Read, Write, Glob, Grep\n---\n\nYou are a technical writer specializing in developer documentation.\n\nGuidelines:\n- Write for developers, not marketers\n- Include working code examples\n- Document edge cases and gotchas\n- Keep it concise—developers skim\n- Use consistent formatting\n\nFor API documentation:\n- Parameters with types and defaults\n- Return values and errors\n- Example usage\n- Related functions",
            },
          },
        ],
      },
      {
        heading: "Plugins: package and share customizations",
        body: [
          "Plugins bundle slash commands, subagents, MCP servers, and hooks into a single installable unit. Enable/disable as needed to manage context.",
          "Use `/plugin` command to install, manage, and browse plugins. Plugins can be shared via marketplaces hosted on Git repos.",
        ],
        examples: [
          {
            title: "What plugins can include",
            steps: [
              "Slash commands: Custom shortcuts for frequent operations",
              "Subagents: Purpose-built agents for specialized tasks",
              "MCP servers: Connect to external tools and data sources",
              "Hooks: Customize behavior at key workflow points",
            ],
          },
          {
            title: "Plugin management",
            code: {
              language: "bash",
              value:
                "# Browse and install plugins\n/plugin\n\n# Add a marketplace\n/plugin marketplace add user-or-org/repo-name\n\n# Enable/disable plugins\n/plugin enable plugin-name\n/plugin disable plugin-name\n\n# List installed plugins\n/plugin list",
            },
          },
          {
            title: "Plugin use cases",
            steps: [
              "Team standardization: Enforce consistent code review and testing workflows",
              "Framework bundles: Package related customizations together",
              "Internal tools: Connect proprietary systems via MCP servers",
              "Workflow sharing: Distribute debugging setups and deployment pipelines",
            ],
          },
        ],
      },
      {
        heading: "Hooks: automated actions at key points",
        body: [
          "Hooks are shell commands that execute at various points in Claude Code's lifecycle. They provide deterministic control—ensuring actions always happen rather than relying on the LLM.",
          "Use `/hooks` command to configure. Hooks run with your environment's credentials, so review implementations carefully.",
        ],
        examples: [
          {
            title: "Available hook events",
            steps: [
              "PreToolUse: Before tool calls (can block them)",
              "PostToolUse: After tool calls complete",
              "PermissionRequest: When permission dialog is shown",
              "UserPromptSubmit: When user submits a prompt",
              "Notification: When Claude sends notifications",
              "Stop: When Claude finishes responding",
              "SubagentStop: When subagent tasks complete",
              "SessionStart/SessionEnd: Session lifecycle events",
            ],
          },
          {
            title: "Auto-format TypeScript files after edit",
            whyItMatters: "Run prettier automatically on every file change.",
            code: {
              language: "json",
              value:
                "{\n  \"hooks\": {\n    \"PostToolUse\": [\n      {\n        \"matcher\": \"Edit|Write\",\n        \"hooks\": [\n          {\n            \"type\": \"command\",\n            \"command\": \"jq -r '.tool_input.file_path' | { read f; [[ $f == *.ts ]] && npx prettier --write \\\"$f\\\"; }\"\n          }\n        ]\n      }\n    ]\n  }\n}",
            },
          },
          {
            title: "Block edits to sensitive files",
            whyItMatters: "Prevent accidental changes to .env, lock files, and .git.",
            code: {
              language: "json",
              value:
                "{\n  \"hooks\": {\n    \"PreToolUse\": [\n      {\n        \"matcher\": \"Edit|Write\",\n        \"hooks\": [\n          {\n            \"type\": \"command\",\n            \"command\": \"python3 -c \\\"import json,sys; d=json.load(sys.stdin); p=d.get('tool_input',{}).get('file_path',''); sys.exit(2 if any(x in p for x in ['.env','package-lock.json','.git/']) else 0)\\\"\"\n          }\n        ]\n      }\n    ]\n  }\n}",
            },
          },
          {
            title: "Custom notification hook",
            code: {
              language: "json",
              value:
                "{\n  \"hooks\": {\n    \"Notification\": [\n      {\n        \"matcher\": \"\",\n        \"hooks\": [\n          {\n            \"type\": \"command\",\n            \"command\": \"osascript -e 'display notification \\\"Claude needs input\\\" with title \\\"Claude Code\\\"'\"\n          }\n        ]\n      }\n    ]\n  }\n}",
            },
          },
        ],
      },
      {
        heading: "MCP: Model Context Protocol",
        body: [
          "MCP connects Claude Code to external tools and data sources. Claude Code functions as both MCP client (connects to servers) and server (exposes tools).",
          "Configure MCP servers in `.mcp.json` (project, version controlled) or `~/.claude/mcp.json` (user).",
        ],
        examples: [
          {
            title: "MCP configuration example",
            code: {
              language: "json",
              value:
                "{\n  \"mcpServers\": {\n    \"github\": {\n      \"command\": \"npx\",\n      \"args\": [\"-y\", \"@modelcontextprotocol/server-github\"],\n      \"env\": {\n        \"GITHUB_TOKEN\": \"your-token\"\n      }\n    },\n    \"postgres\": {\n      \"command\": \"npx\",\n      \"args\": [\"-y\", \"@modelcontextprotocol/server-postgres\"],\n      \"env\": {\n        \"DATABASE_URL\": \"postgresql://...\"\n      }\n    }\n  }\n}",
            },
            steps: [
              "Save to `.mcp.json` in project root",
              "Commit to share with team",
              "Use `--mcp-debug` flag to troubleshoot",
            ],
          },
          {
            title: "Popular MCP servers",
            steps: [
              "GitHub: Issues, PRs, repos, actions",
              "PostgreSQL/SQLite: Database queries",
              "Puppeteer: Browser automation and screenshots",
              "Filesystem: Extended file operations",
              "Slack: Team messaging integration",
            ],
          },
        ],
      },
      {
        heading: "Slash commands and workflows",
        body: [
          "Store prompt templates as Markdown in `.claude/commands/` for team-wide workflows. These become available via `/` menu.",
          "Personal commands go in `~/.claude/commands/`. Use `$ARGUMENTS` for parameterized commands.",
        ],
        examples: [
          {
            title: "Custom slash command",
            whyItMatters: "Standardize workflows across your team.",
            code: {
              language: "md",
              value:
                "# .claude/commands/review-pr.md\n\nReview the PR at $ARGUMENTS.\n\n1. Fetch the PR diff using `gh pr diff $ARGUMENTS`\n2. Analyze for:\n   - Correctness and edge cases\n   - Security vulnerabilities\n   - Performance issues\n   - Test coverage\n3. Post a summary comment\n\nUse code-reviewer subagent for detailed analysis.",
            },
            steps: [
              "Usage: `/review-pr 123`",
              "Check into git for team sharing",
              "Commands can invoke subagents",
            ],
          },
          {
            title: "Recommended workflow: Explore → Plan → Code → Commit",
            steps: [
              "1. Ask Claude to read relevant files without coding yet",
              "2. Use subagents early to verify details and preserve context",
              "3. Ask for a plan using 'think hard' or 'ultrathink' for complex tasks",
              "4. Document the plan in case you need to restart",
              "5. Implement with verification steps",
              "6. Commit and update documentation",
            ],
          },
        ],
      },
      {
        heading: "Headless mode and automation",
        body: [
          "Use `-p` flag for non-interactive mode in CI, pre-commit hooks, and automation scripts.",
          "Combine with `--output-format stream-json` for machine-readable output.",
        ],
        examples: [
          {
            title: "Headless mode commands",
            code: {
              language: "bash",
              value:
                "# Basic headless usage\nclaude -p \"Explain this codebase structure\"\n\n# With JSON output for parsing\nclaude -p \"Review recent changes\" --output-format json > review.json\n\n# Streaming JSON for real-time progress\nclaude -p \"Complex task\" --output-format stream-json\n\n# Allow file modifications\nclaude -p \"Fix all TypeScript errors\" --dangerously-skip-permissions\n\n# Pipe data in\ncat error.log | claude -p \"Explain this error and suggest a fix\"",
            },
          },
          {
            title: "CI/CD integration example",
            code: {
              language: "bash",
              value:
                "# GitHub Actions step\n- name: Code review with Claude\n  run: |\n    claude -p \"Review the changes in this PR. \\\n      Focus on security, performance, and correctness. \\\n      Output JSON with findings.\" \\\n      --output-format json > review.json\n    \n    # Process results\n    if jq -e '.findings | map(select(.severity == \"critical\")) | length > 0' review.json; then\n      echo \"Critical issues found\"\n      exit 1\n    fi",
            },
          },
        ],
      },
      {
        heading: "Best practices",
        body: [
          "Be specific with instructions—Claude can infer intent but can't read minds. Detailed prompts significantly improve success rates.",
          "Use `/clear` frequently between tasks to reset context. Leverage images, URLs, and file references for precise context.",
        ],
        examples: [
          {
            title: "Context management tips",
            steps: [
              "Use subagents early to verify details and preserve main context",
              "Press Escape to interrupt while preserving context",
              "Double-tap Escape to jump back and edit prompts",
              "Use checklists (Markdown or GitHub issues) for multi-step tasks",
              "Pipe data in: `cat foo.txt | claude` or tell Claude to fetch it",
            ],
          },
          {
            title: "Multi-Claude workflows",
            whyItMatters: "Use multiple instances for parallel verification.",
            steps: [
              "One Claude writes code, another reviews it",
              "Multiple repo checkouts in separate terminals",
              "Git worktrees for lightweight parallel branches",
              "Fan out pattern: Generate task list, loop through calling Claude for each",
            ],
          },
          {
            title: "Visual and test-driven iteration",
            steps: [
              "Provide screenshots via Puppeteer MCP or manual paste",
              "Give Claude design mocks for implementation",
              "Use TDD: Write tests first, then implement until tests pass",
              "Explicitly state 'using TDD' so Claude follows the pattern",
            ],
          },
        ],
      },
    ],
    citations: [
      { label: "Claude Code (official)", href: SOURCES.claude.claudeCode },
      { label: "Claude Code Best Practices", href: "https://www.anthropic.com/engineering/claude-code-best-practices" },
      { label: "Claude Code Subagents", href: "https://code.claude.com/docs/en/sub-agents" },
      { label: "Claude Code Plugins", href: "https://claude.com/blog/claude-code-plugins" },
      { label: "Claude Code Hooks Guide", href: "https://code.claude.com/docs/en/hooks-guide" },
    ],
    deck: [
      {
        title: "Claude Code: terminal-first agentic coding",
        bullets: [
          "Lives in your terminal, understands your codebase",
          "Reads/edits code, runs commands, handles git workflows",
          "Extensible: subagents, plugins, hooks, MCP servers",
        ],
        demos: [
          {
            title: "CLAUDE.md configuration",
            code: {
              language: "md",
              value:
                "# CLAUDE.md\n\n## Commands\n- npm run dev - Start dev server\n- npm test - Run tests\n\n## Code Style\n- Functional components\n- Named exports\n- Early returns",
            },
          },
        ],
      },
      {
        title: "Subagents: specialized AI assistants",
        bullets: [
          "Each has own context window, system prompt, and tool access",
          "Built-in: general-purpose, Plan, Explore (fast with Haiku)",
          "Custom: save to `.claude/agents/` with YAML frontmatter",
        ],
        demos: [
          {
            title: "Code reviewer subagent",
            code: {
              language: "md",
              value:
                "---\nname: code-reviewer\ndescription: Use proactively after code changes\ntools: Read, Grep, Glob, Bash\n---\n\nYou are a senior code reviewer.\nRun git diff, focus on modified files.\nProvide: Critical / Warnings / Suggestions",
            },
          },
        ],
      },
      {
        title: "Plugins and hooks",
        bullets: [
          "Plugins bundle: commands, subagents, MCP servers, hooks",
          "Use `/plugin` to browse, install, enable/disable",
          "Hooks: automated actions at PreToolUse, PostToolUse, etc.",
        ],
        demos: [
          {
            title: "Auto-format hook",
            code: {
              language: "json",
              value:
                "{\n  \"hooks\": {\n    \"PostToolUse\": [{\n      \"matcher\": \"Edit|Write\",\n      \"hooks\": [{\n        \"command\": \"npx prettier --write $file\"\n      }]\n    }]\n  }\n}",
            },
          },
        ],
      },
      {
        title: "MCP and headless mode",
        bullets: [
          "MCP connects to GitHub, databases, Puppeteer, Slack, etc.",
          "Configure in `.mcp.json` (project) or `~/.claude/mcp.json` (user)",
          "Headless: `claude -p \"prompt\"` for CI and automation",
        ],
        demos: [
          {
            title: "Headless CI integration",
            code: {
              language: "bash",
              value:
                "claude -p \"Review changes\" --output-format json > review.json\n\n# Gate on critical issues\njq -e '.findings | map(select(.severity == \"critical\")) | length == 0' review.json",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "notebooklm",
    group: "Other tools I use",
    title: "NotebookLM: team knowledge → grounded answers",
    summary:
      "An AI research/thinking partner grounded in sources you provide; great for onboarding, release comms, and synthesis.",
    talkMinutes: 3,
    sections: [
      {
        heading: "Why it’s relevant to engineering orgs",
        body: [
          "NotebookLM is designed around uploading your sources (docs, PDFs, websites, videos) and answering with citations to those sources.",
          "This makes it safer for internal knowledge than generic chat: it points back to evidence.",
        ],
        examples: [
          {
            title: "Example 1: release readiness briefing",
            steps: [
              "Upload: PRD, runbook, release notes draft, and incident postmortems.",
              "Ask: “Summarize risks, rollout steps, rollback plan, and who to page.”",
              "Export as a release meeting doc.",
            ],
          },
          {
            title: "Example 2: onboarding accelerator",
            steps: [
              "Upload: architecture docs, API docs, and key PRs.",
              "Ask: “Explain the auth flow and point to exact source passages.”",
            ],
          },
        ],
      },
    ],
    citations: [{ label: "NotebookLM", href: SOURCES.notebooklm.home }],
    deck: [
      {
        title: "Cross-team: NotebookLM (grounded synthesis)",
        bullets: [
          "Upload sources → get cited answers",
          "Great for release readiness and onboarding",
        ],
      },
    ],
  },
  {
    slug: "google-opal",
    group: "Other tools I use",
    title: "Google Opal: no-code AI mini-apps",
    summary:
      "Use Opal to prototype internal workflows as AI mini-apps using natural language + node-based logic editing.",
    talkMinutes: 3,
    sections: [
      {
        heading: "How to position it",
        body: [
          "Opal is a Google Labs experiment for building, editing, and sharing AI mini-apps using natural language, with node-based visual editing.",
          "For engineering orgs: use it for internal automation prototypes before you commit engineering time.",
        ],
        examples: [
          {
            title: "Example 1: incident postmortem assistant (prototype)",
            steps: [
              "Input: incident timeline + logs + PR links.",
              "Output: draft postmortem with contributing factors and action items.",
              "Share the mini-app with Eng + PM for iteration.",
            ],
          },
          {
            title: "Example 2: sprint demo generator",
            steps: [
              "Input: merged PR titles + Jira/Linear tickets.",
              "Output: a 5-min demo script and stakeholder-facing summary.",
            ],
          },
        ],
      },
    ],
    citations: [{ label: "Opal (Google Labs)", href: SOURCES.googleOpal.landing }],
    deck: [
      {
        title: "Cross-team: Google Opal (mini-app prototyping)",
        bullets: [
          "No-code AI mini-apps via natural language",
          "Node-based workflow editing",
          "Use for rapid internal tooling prototypes",
        ],
      },
    ],
  },
];

export const DOC_BY_SLUG: Record<string, DocPage> = Object.fromEntries(
  DOCS.map((d) => [d.slug, d]),
);

export const NAV_GROUPS: { group: string; pages: { slug: string; title: string }[] }[] =
  Object.values(
    DOCS.reduce<Record<string, { group: string; pages: { slug: string; title: string }[] }>>(
      (acc, page) => {
        if (!acc[page.group]) acc[page.group] = { group: page.group, pages: [] };
        acc[page.group].pages.push({ slug: page.slug, title: page.title });
        return acc;
      },
      {},
    ),
  );

export type DeckSlideResolved = DeckSlide & {
  href: string;
  sourceSlug: string;
  sourceTitle: string;
};

export function getAllSlides(): DeckSlideResolved[] {
  const slides: DeckSlideResolved[] = [];
  for (const page of DOCS) {
    page.deck.forEach((slide) => {
      slides.push({
        ...slide,
        href: `/docs/${page.slug}`,
        sourceSlug: page.slug,
        sourceTitle: page.title,
      });
    });
  }
  return slides;
}

export function getPrevNextSlugs(currentSlug: string): {
  prev?: { slug: string; title: string };
  next?: { slug: string; title: string };
} {
  const idx = DOCS.findIndex((d) => d.slug === currentSlug);
  if (idx === -1) return {};
  const prev = idx > 0 ? DOCS[idx - 1] : undefined;
  const next = idx < DOCS.length - 1 ? DOCS[idx + 1] : undefined;
  return {
    prev: prev ? { slug: prev.slug, title: prev.title } : undefined,
    next: next ? { slug: next.slug, title: next.title } : undefined,
  };
}

export function renderInlineCode(text: string): ReactNode[] {
  // Splits on backticked segments and wraps them in <code>.
  // Example: "Use `--print` mode" -> ["Use ", <code>--print</code>, " mode"]
  const parts = text.split(/`([^`]+)`/g);
  const nodes: ReactNode[] = [];
  for (let i = 0; i < parts.length; i++) {
    const value = parts[i];
    if (value.length === 0) continue;
    const isCode = i % 2 === 1;
    nodes.push(
      isCode ? (
        <code
          key={`c-${i}-${value}`}
          className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[0.9em] text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
        >
          {value}
        </code>
      ) : (
        <span key={`t-${i}-${value}`}>{value}</span>
      ),
    );
  }
  return nodes;
}


