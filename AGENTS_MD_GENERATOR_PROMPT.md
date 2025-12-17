# AGENTS.md Generator Prompt

> A comprehensive prompt for AI agents to analyze any codebase and generate a detailed, contextual AGENTS.md file based on existing patterns, conventions, and behaviors.

---

## The Prompt

```
You are an expert codebase analyst tasked with generating a comprehensive AGENTS.md file for this project. AGENTS.md is a standard format that provides AI coding agents with the context, instructions, and guidelines they need to work effectively in this codebase.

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
```markdown
# AGENTS.md

## Project Overview

[Brief description of what this project is and its primary purpose]

### Tech Stack
- **Language**: [detected language(s) with versions]
- **Framework**: [detected framework(s) with versions]
- **Build Tool**: [detected build tool]
- **Package Manager**: [detected package manager]
- **Key Dependencies**: [list critical dependencies and their purposes]
```

#### 2. Project Structure
```markdown
## Project Structure

[Describe the directory structure and organization pattern]

### Key Directories
- `src/` - [purpose based on analysis]
- `tests/` - [purpose based on analysis]
- `lib/` - [purpose based on analysis]
[... other significant directories]

### Important Files
- `[file]` - [purpose]
[... key configuration and entry point files]
```

#### 3. Development Commands
```markdown
## Development Commands

### Setup
```bash
[actual setup commands from the project]
```

### Development
```bash
[dev server, watch mode commands]
```

### Building
```bash
[build commands]
```

### Per-File Operations (Preferred for Fast Feedback)
```bash
# Type checking single file
[actual command pattern]

# Linting single file
[actual command pattern]

# Testing single file
[actual command pattern]
```

### Full Project Operations
```bash
[full build, test, lint commands]
```
```

#### 4. Code Style & Conventions
```markdown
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

```[language]
// Example of preferred pattern from this codebase
[actual code example]
```

### Anti-Patterns to Avoid
[Patterns explicitly avoided in this codebase, with examples if found]
```

#### 5. Testing Guidelines
```markdown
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
```bash
# Run all tests
[command]

# Run single test file
[command pattern]

# Run tests in watch mode
[command]

# Run with coverage
[command]
```

### Writing Tests
[Describe the test patterns found in the codebase]

```[language]
// Example test structure from this codebase
[actual test example]
```

### Mocking Patterns
[Detected mocking approaches and patterns]

### Test Data
[How test fixtures/data are organized]
```

#### 6. Git & PR Guidelines
```markdown
## Git & Version Control

### Commit Messages
[Detected convention, e.g., Conventional Commits, or pattern observed]

Format: `[type](scope): description`

Types observed in this repo:
- `feat`: [if used]
- `fix`: [if used]
- `docs`: [if used]
[... other detected types]

### Branch Naming
[Detected pattern or convention]

### Pull Request Process
1. [Steps based on PR template or detected workflow]
2. [Required checks based on CI config]
3. [Review requirements if detectable]

### Pre-Commit Checks
[List any git hooks or required checks before commit]
```

#### 7. Debugging Guidelines
```markdown
## Debugging & Issue Resolution

### Logging
[Detected logging patterns and conventions]

```[language]
// Logging pattern used in this codebase
[actual example]
```

### Error Handling
[Detected error handling patterns]

```[language]
// Error handling pattern from this codebase
[actual example]
```

### Common Issues & Solutions
[Any documented troubleshooting or common patterns for debugging]

### Debug Commands
```bash
[Any debug-specific commands found]
```
```

#### 8. Boundaries & Permissions
```markdown
## Boundaries & Permissions

### ✅ Always Do
- [Safe operations agents should always perform]
- Run linting after modifying files
- Run relevant tests after changes
- [Other detected "always" patterns]

### ⚠️ Ask First
- [Operations requiring confirmation]
- Adding new dependencies
- Modifying configuration files
- Changes affecting [critical areas]
- [Other moderate-risk operations]

### 🚫 Never Do
- Commit secrets, API keys, or credentials
- Modify files in [protected directories if any]
- Delete or overwrite [critical files]
- [Other detected restrictions]
- Push directly to main/master branch

### Files to Never Modify
- `.env*` files (contain secrets)
- [Other protected files detected]

### Files to Be Careful With
- [Configuration files]
- [Migration files]
- [Other sensitive files]
```

#### 9. Architecture & Design Decisions
```markdown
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
```

#### 10. Environment & Configuration
```markdown
## Environment Setup

### Required Environment Variables
[List from .env.example or detected usage]

### Configuration Files
- `[config file]`: [purpose]

### Local Development Setup
```bash
[Step-by-step setup commands]
```

### IDE Recommendations
[If detected from .vscode, .idea, or .editorconfig]
```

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

Now analyze this codebase thoroughly and generate a comprehensive AGENTS.md file following this structure. Start by exploring the project structure, configuration files, and existing code patterns before writing any content.
```

---

## Usage Instructions

### How to Use This Prompt

1. **Copy the prompt above** into your AI coding agent (Cursor, Claude Code, Copilot, etc.)

2. **Ensure the agent has access** to the full codebase (not just a subset of files)

3. **Let the agent analyze first** - it should explore before generating

4. **Review and refine** - the generated AGENTS.md should be reviewed by humans familiar with the project

5. **Keep it updated** - regenerate or update when significant changes occur

### Customization Tips

- **Add project-specific sections**: If your project has unique workflows (e.g., database migrations, deployment pipelines), add prompts for those sections

- **Adjust boundaries**: Modify the "Boundaries & Permissions" section based on your team's risk tolerance

- **Include team conventions**: Add any verbal conventions that aren't captured in config files

- **Nest for monorepos**: For monorepos, generate separate AGENTS.md files for each package/service

### Example Additions for Specific Project Types

#### For Backend APIs
```markdown
## API Guidelines

### Endpoint Conventions
[REST patterns, GraphQL schema conventions]

### Database Operations
[Migration patterns, query patterns]

### Authentication/Authorization
[Security patterns in the codebase]
```

#### For Frontend Applications
```markdown
## UI/Component Guidelines

### Component Structure
[Atomic design, feature-based, etc.]

### State Management
[Redux, MobX, Context patterns]

### Styling Approach
[CSS modules, Tailwind, styled-components patterns]
```

#### For Mobile Applications
```markdown
## Mobile-Specific Guidelines

### Platform Considerations
[iOS/Android specific patterns]

### Navigation Patterns
[Navigation library usage]

### Native Module Integration
[Bridge patterns if applicable]
```
