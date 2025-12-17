"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Message = {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  isTyping?: boolean;
};

type Feature = "chat" | "subagents" | "commands" | "hooks" | "mcp";

const FEATURES: { id: Feature; title: string; icon: string }[] = [
  { id: "chat", title: "Chat", icon: "💬" },
  { id: "subagents", title: "Subagents", icon: "🤖" },
  { id: "commands", title: "Commands", icon: "⚡" },
  { id: "hooks", title: "Hooks", icon: "🔗" },
  { id: "mcp", title: "MCP", icon: "🔌" },
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    role: "system",
    content: "Claude Code initialized. Working directory: ~/projects/my-app",
  },
];

const SUBAGENTS = [
  { name: "test-writer", description: "Specialized in writing unit tests", status: "idle" },
  { name: "doc-writer", description: "Writes and updates documentation", status: "idle" },
  { name: "security-auditor", description: "Scans for security issues", status: "idle" },
];

const COMMANDS = [
  { name: "/review", description: "Review staged changes for issues" },
  { name: "/test", description: "Run tests and fix failures" },
  { name: "/deploy", description: "Deploy to staging environment" },
  { name: "/refactor", description: "Suggest refactoring improvements" },
];

const HOOKS = [
  { event: "PreToolUse", trigger: "Edit|Write", action: "backup-file.sh", status: "active" },
  { event: "PostToolUse", trigger: "Edit", action: "run-linter.sh", status: "active" },
  { event: "SessionStart", trigger: "*", action: "load-context.sh", status: "active" },
];

const MCP_SERVERS = [
  { name: "github", status: "connected", description: "GitHub API integration" },
  { name: "postgres", status: "connected", description: "Database access" },
  { name: "slack", status: "disconnected", description: "Team notifications" },
];

const DEMO_RESPONSES: Record<string, string[]> = {
  "help": [
    "I can help you with:",
    "• Writing and editing code",
    "• Running tests and fixing bugs",
    "• Code review and refactoring",
    "• Documentation updates",
    "",
    "Try commands like /review, /test, or just describe what you want to do!",
  ],
  "review": [
    "Reviewing staged changes...",
    "",
    "Found 3 files with changes:",
    "• src/api/users.ts - 15 lines added",
    "• src/hooks/useAuth.ts - 8 lines modified",
    "• tests/auth.test.ts - 22 lines added",
    "",
    "**Issues Found:**",
    "1. Missing null check in users.ts:45",
    "2. Deprecated API usage in useAuth.ts:12",
    "",
    "Would you like me to fix these issues?",
  ],
  "test": [
    "Spawning test-writer subagent...",
    "",
    "Running test suite...",
    "✓ 12 tests passed",
    "✗ 2 tests failed",
    "",
    "Analyzing failures...",
    "The test failures are due to missing mock data.",
    "",
    "Fixing tests/auth.test.ts...",
    "✓ All tests now passing!",
  ],
  "default": [
    "I understand you want me to help with that.",
    "",
    "Let me analyze the codebase first...",
    "",
    "Based on my analysis, I can:",
    "1. Create new files as needed",
    "2. Modify existing code",
    "3. Run tests to verify changes",
    "",
    "Should I proceed?",
  ],
};

export function ClaudeCodeDemo() {
  const [activeFeature, setActiveFeature] = useState<Feature>("chat");
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [subagents, setSubagents] = useState(SUBAGENTS);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const simulateResponse = (userMessage: string) => {
    setIsTyping(true);

    const lowerMessage = userMessage.toLowerCase();
    let responseLines: string[];

    if (lowerMessage.includes("help")) {
      responseLines = DEMO_RESPONSES.help;
    } else if (lowerMessage.includes("review") || lowerMessage.includes("/review")) {
      responseLines = DEMO_RESPONSES.review;
    } else if (lowerMessage.includes("test") || lowerMessage.includes("/test")) {
      responseLines = DEMO_RESPONSES.test;
      // Simulate subagent activation
      setTimeout(() => {
        setSubagents((prev) =>
          prev.map((s) => (s.name === "test-writer" ? { ...s, status: "running" } : s))
        );
        setTimeout(() => {
          setSubagents((prev) =>
            prev.map((s) => (s.name === "test-writer" ? { ...s, status: "completed" } : s))
          );
        }, 3000);
      }, 1000);
    } else {
      responseLines = DEMO_RESPONSES.default;
    }

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content: responseLines.join("\n"),
        },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    simulateResponse(input);
  };

  const runCommand = (command: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: command,
    };
    setMessages((prev) => [...prev, userMessage]);
    simulateResponse(command);
  };

  return (
    <div className="space-y-6">
      {/* Feature Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {FEATURES.map((feature) => (
          <button
            key={feature.id}
            onClick={() => setActiveFeature(feature.id)}
            className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeFeature === feature.id
                ? "bg-violet-500 text-white"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            }`}
          >
            <span>{feature.icon}</span>
            {feature.title}
          </button>
        ))}
      </div>

      {/* Chat Feature */}
      {activeFeature === "chat" && (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Chat Window */}
          <div className="lg:col-span-2">
            <div className="flex h-[500px] flex-col rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
              {/* Chat Header */}
              <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-sm font-medium text-zinc-900 dark:text-white">
                  Claude Code
                </span>
              </div>

              {/* Messages */}
              <div className="flex-1 space-y-4 overflow-auto p-4">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-2 text-sm ${
                        message.role === "user"
                          ? "bg-violet-500 text-white"
                          : message.role === "system"
                          ? "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                          : "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white"
                      }`}
                    >
                      <pre className="whitespace-pre-wrap font-sans">{message.content}</pre>
                    </div>
                  </motion.div>
                ))}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-center gap-1 rounded-lg bg-zinc-100 px-4 py-2 dark:bg-zinc-800">
                      <motion.span
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                        className="h-2 w-2 rounded-full bg-zinc-400"
                      />
                      <motion.span
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                        className="h-2 w-2 rounded-full bg-zinc-400"
                      />
                      <motion.span
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                        className="h-2 w-2 rounded-full bg-zinc-400"
                      />
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <form onSubmit={handleSubmit} className="border-t border-zinc-200 p-4 dark:border-zinc-800">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask Claude anything... (try 'help', '/review', '/test')"
                    className="flex-1 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm focus:border-violet-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-violet-500 px-4 py-2 text-sm font-medium text-white hover:bg-violet-600"
                  >
                    Send
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Quick Commands */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Quick Commands</h3>
            <div className="space-y-2">
              {COMMANDS.map((cmd) => (
                <button
                  key={cmd.name}
                  onClick={() => runCommand(cmd.name)}
                  className="w-full rounded-lg border border-zinc-200 bg-white p-3 text-left transition-colors hover:border-violet-500 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div className="font-mono text-sm font-semibold text-violet-600 dark:text-violet-400">
                    {cmd.name}
                  </div>
                  <div className="mt-1 text-xs text-zinc-500">{cmd.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Subagents Feature */}
      {activeFeature === "subagents" && (
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Subagents are specialized AI workers that handle specific tasks in isolation.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {subagents.map((agent) => (
              <motion.div
                key={agent.name}
                className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
                animate={agent.status === "running" ? { borderColor: "#8b5cf6" } : {}}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold text-zinc-900 dark:text-white">
                    {agent.name}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      agent.status === "running"
                        ? "bg-violet-100 text-violet-600 dark:bg-violet-900 dark:text-violet-400"
                        : agent.status === "completed"
                        ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400"
                        : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                    }`}
                  >
                    {agent.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-zinc-500">{agent.description}</p>
                {agent.status === "running" && (
                  <motion.div
                    className="mt-3 h-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800"
                  >
                    <motion.div
                      className="h-full bg-violet-500"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                      style={{ width: "50%" }}
                    />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Commands Feature */}
      {activeFeature === "commands" && (
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Custom slash commands for frequently used prompts. Store in .claude/commands/
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {COMMANDS.map((cmd) => (
              <div
                key={cmd.name}
                className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="font-mono text-lg font-semibold text-violet-600 dark:text-violet-400">
                  {cmd.name}
                </div>
                <p className="mt-2 text-sm text-zinc-500">{cmd.description}</p>
                <div className="mt-3 rounded bg-zinc-100 p-2 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                  .claude/commands{cmd.name.replace("/", "/")}.md
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Hooks Feature */}
      {activeFeature === "hooks" && (
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Hooks run custom scripts at specific points during Claude Code's operation.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800">
                  <th className="px-4 py-2 text-left font-medium text-zinc-900 dark:text-white">Event</th>
                  <th className="px-4 py-2 text-left font-medium text-zinc-900 dark:text-white">Trigger</th>
                  <th className="px-4 py-2 text-left font-medium text-zinc-900 dark:text-white">Action</th>
                  <th className="px-4 py-2 text-left font-medium text-zinc-900 dark:text-white">Status</th>
                </tr>
              </thead>
              <tbody>
                {HOOKS.map((hook, i) => (
                  <tr key={i} className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="px-4 py-3 font-mono text-violet-600 dark:text-violet-400">{hook.event}</td>
                    <td className="px-4 py-3 font-mono text-zinc-600 dark:text-zinc-400">{hook.trigger}</td>
                    <td className="px-4 py-3 font-mono text-zinc-600 dark:text-zinc-400">{hook.action}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-600 dark:bg-green-900 dark:text-green-400">
                        {hook.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MCP Feature */}
      {activeFeature === "mcp" && (
        <div className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Model Context Protocol servers connect Claude Code to external services.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {MCP_SERVERS.map((server) => (
              <div
                key={server.name}
                className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold text-zinc-900 dark:text-white">
                    {server.name}
                  </span>
                  <span
                    className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                      server.status === "connected"
                        ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400"
                        : "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400"
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${server.status === "connected" ? "bg-green-500" : "bg-red-500"}`} />
                    {server.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-zinc-500">{server.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
