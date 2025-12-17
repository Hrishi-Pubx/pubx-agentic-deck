"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type InspectedComponent = {
  name: string;
  props: Record<string, unknown>;
  path: string[];
};

// Sample components for demonstration
function SampleUserCard({ name, email, role }: { name: string; email: string; role: string }) {
  return (
    <div className="react-grab-target rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-sm font-semibold text-violet-600 dark:bg-violet-900 dark:text-violet-400">
          {name.charAt(0)}
        </div>
        <div>
          <div className="font-medium text-zinc-900 dark:text-white">{name}</div>
          <div className="text-sm text-zinc-500">{email}</div>
        </div>
      </div>
      <div className="mt-3">
        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-900 dark:text-blue-400">
          {role}
        </span>
      </div>
    </div>
  );
}

function SampleStatCard({ label, value, change }: { label: string; value: string; change: number }) {
  return (
    <div className="react-grab-target rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <div className="text-sm text-zinc-500">{label}</div>
      <div className="mt-1 text-2xl font-bold text-zinc-900 dark:text-white">{value}</div>
      <div className={`mt-1 text-sm ${change >= 0 ? "text-green-500" : "text-red-500"}`}>
        {change >= 0 ? "+" : ""}{change}%
      </div>
    </div>
  );
}

function SampleButton({ variant, children }: { variant: "primary" | "secondary"; children: React.ReactNode }) {
  return (
    <button
      className={`react-grab-target rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
        variant === "primary"
          ? "bg-violet-500 text-white hover:bg-violet-600"
          : "border border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
      }`}
    >
      {children}
    </button>
  );
}

const INSTALLATION_CODE = `# Install React Grab
npm install react-grab

# Or add via CDN in your HTML
<script src="https://unpkg.com/react-grab/dist/index.global.js"></script>`;

const SETUP_CODE = `// In your app's entry point (e.g., layout.tsx)
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        {process.env.NODE_ENV === "development" && (
          <Script
            src="https://unpkg.com/react-grab/dist/index.global.js"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}`;

const USAGE_CODE = `// React Grab automatically attaches to your React app
// No additional code needed!

// Usage:
// 1. Hold Alt/Option key
// 2. Hover over any React component
// 3. Click to copy component info to clipboard
// 4. Paste into Cursor/Claude for context`;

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

export function ReactGrabDemo() {
  const [isDevMode, setIsDevMode] = useState(false);
  const [selectedDemo, setSelectedDemo] = useState<"live" | "setup">("live");

  useEffect(() => {
    // Check if we're in development mode
    setIsDevMode(process.env.NODE_ENV === "development");
  }, []);

  return (
    <div className="space-y-6">
      {/* Status Banner */}
      {isDevMode ? (
        <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-500/20">
              <svg className="h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-green-600 dark:text-green-400">React Grab is Active!</h3>
              <p className="mt-1 text-sm text-green-600/80 dark:text-green-400/80">
                React Grab is loaded on this page. Hold <kbd className="rounded bg-green-500/20 px-1.5 py-0.5 font-mono text-xs">Alt</kbd> / <kbd className="rounded bg-green-500/20 px-1.5 py-0.5 font-mono text-xs">Option</kbd> and hover over any component below to inspect it.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/20">
              <svg className="h-4 w-4 text-amber-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-amber-600 dark:text-amber-400">Production Mode</h3>
              <p className="mt-1 text-sm text-amber-600/80 dark:text-amber-400/80">
                React Grab is only loaded in development mode. Run <code className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-xs">npm run dev</code> to enable it.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab Selector */}
      <div className="flex gap-2">
        <button
          onClick={() => setSelectedDemo("live")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            selectedDemo === "live"
              ? "bg-violet-500 text-white"
              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
          }`}
        >
          Try It Live
        </button>
        <button
          onClick={() => setSelectedDemo("setup")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            selectedDemo === "setup"
              ? "bg-violet-500 text-white"
              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
          }`}
        >
          Setup Guide
        </button>
      </div>

      {selectedDemo === "live" ? (
        <>
          {/* How to Use */}
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">How to Use React Grab</h3>
            <ol className="mt-3 space-y-2">
              <li className="flex items-center gap-3 text-sm">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500 text-xs font-bold text-white">1</span>
                <span className="text-zinc-600 dark:text-zinc-400">
                  Hold <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">Alt</kbd> or <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">Option</kbd> key
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500 text-xs font-bold text-white">2</span>
                <span className="text-zinc-600 dark:text-zinc-400">Hover over any React component - it will highlight</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500 text-xs font-bold text-white">3</span>
                <span className="text-zinc-600 dark:text-zinc-400">Click to copy component info (name, props, path)</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500 text-xs font-bold text-white">4</span>
                <span className="text-zinc-600 dark:text-zinc-400">Paste into Cursor or Claude for instant context</span>
              </li>
            </ol>
          </div>

          {/* Live Demo Area */}
          <div className="rounded-xl border-2 border-dashed border-violet-500/50 bg-violet-500/5 p-6">
            <div className="mb-4 text-center">
              <h4 className="text-sm font-semibold text-violet-600 dark:text-violet-400">
                Interactive Demo Area
              </h4>
              <p className="mt-1 text-xs text-violet-600/70 dark:text-violet-400/70">
                Hold Alt/Option and hover over these components
              </p>
            </div>

            <div className="space-y-4">
              {/* Stats Row */}
              <div className="grid grid-cols-2 gap-4">
                <SampleStatCard label="Revenue" value="$12,345" change={12.5} />
                <SampleStatCard label="Users" value="1,234" change={-3.2} />
              </div>

              {/* User Card */}
              <SampleUserCard name="John Doe" email="john@example.com" role="Admin" />

              {/* Buttons */}
              <div className="flex gap-3">
                <SampleButton variant="primary">Save Changes</SampleButton>
                <SampleButton variant="secondary">Cancel</SampleButton>
              </div>
            </div>
          </div>

          {/* What Gets Copied */}
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-white">
              What Gets Copied to Clipboard
            </h4>
            <p className="mt-2 text-sm text-zinc-500">
              When you click a component, React Grab copies JSON with the component name, props, and tree path:
            </p>
            <div className="mt-3 rounded-lg bg-zinc-900 p-3">
              <pre className="overflow-x-auto text-xs text-green-400">
{`{
  "name": "SampleUserCard",
  "props": {
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Admin"
  },
  "path": ["ReactGrabDemo", "SampleUserCard"]
}`}
              </pre>
            </div>
          </div>

          {/* Use Case */}
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
              </svg>
              Perfect for AI-Assisted Development
            </h4>
            <p className="mt-2 text-sm text-amber-700 dark:text-amber-300">
              Paste the copied component info directly into Cursor or Claude to give it precise context about what you&apos;re working on. The AI can then help you modify props, add features, or debug issues with full understanding of the component structure.
            </p>
          </div>
        </>
      ) : (
        <>
          {/* Installation */}
          <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <h4 className="font-semibold text-zinc-900 dark:text-white">1. Installation</h4>
              <CopyButton text={INSTALLATION_CODE} />
            </div>
            <div className="bg-zinc-900 p-4">
              <pre className="overflow-x-auto text-sm text-green-400">
                <code>{INSTALLATION_CODE}</code>
              </pre>
            </div>
          </div>

          {/* Setup */}
          <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <h4 className="font-semibold text-zinc-900 dark:text-white">2. Add to Your App (Next.js Example)</h4>
              <CopyButton text={SETUP_CODE} />
            </div>
            <div className="bg-zinc-900 p-4">
              <pre className="overflow-x-auto text-sm text-green-400">
                <code>{SETUP_CODE}</code>
              </pre>
            </div>
          </div>

          {/* Usage */}
          <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <h4 className="font-semibold text-zinc-900 dark:text-white">3. Usage</h4>
              <CopyButton text={USAGE_CODE} />
            </div>
            <div className="bg-zinc-900 p-4">
              <pre className="overflow-x-auto text-sm text-green-400">
                <code>{USAGE_CODE}</code>
              </pre>
            </div>
          </div>

          {/* Tips */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="text-sm font-semibold text-zinc-900 dark:text-white">Dev Only</div>
              <p className="mt-2 text-sm text-zinc-500">
                React Grab is designed for development. The conditional loading ensures it&apos;s not included in production builds.
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="text-sm font-semibold text-zinc-900 dark:text-white">Zero Config</div>
              <p className="mt-2 text-sm text-zinc-500">
                No need to wrap components or add special attributes. React Grab automatically detects all React components.
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="text-sm font-semibold text-zinc-900 dark:text-white">Works Everywhere</div>
              <p className="mt-2 text-sm text-zinc-500">
                Compatible with Next.js, Create React App, Vite, and any React application.
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="text-sm font-semibold text-zinc-900 dark:text-white">AI-Optimized Output</div>
              <p className="mt-2 text-sm text-zinc-500">
                The JSON output is designed to be easily understood by AI assistants like Cursor and Claude.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
