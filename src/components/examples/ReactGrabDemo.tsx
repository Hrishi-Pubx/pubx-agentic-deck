"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type ComponentInfo = {
  name: string;
  props: Record<string, unknown>;
  state?: Record<string, unknown>;
  path: string[];
};

// Sample components to inspect
function UserCard({ name, email, role }: { name: string; email: string; role: string }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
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

function StatCard({ label, value, change }: { label: string; value: string; change: number }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      <div className="text-sm text-zinc-500">{label}</div>
      <div className="mt-1 text-2xl font-bold text-zinc-900 dark:text-white">{value}</div>
      <div className={`mt-1 text-sm ${change >= 0 ? "text-green-500" : "text-red-500"}`}>
        {change >= 0 ? "+" : ""}{change}%
      </div>
    </div>
  );
}

function ActionButton({ variant, children }: { variant: "primary" | "secondary"; children: React.ReactNode }) {
  return (
    <button
      className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
        variant === "primary"
          ? "bg-violet-500 text-white hover:bg-violet-600"
          : "border border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
      }`}
    >
      {children}
    </button>
  );
}

function NavItem({ label, icon, active }: { label: string; icon: string; active: boolean }) {
  return (
    <div
      className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
        active
          ? "bg-violet-100 text-violet-600 dark:bg-violet-900 dark:text-violet-400"
          : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
      }`}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </div>
  );
}

const INSPECTABLE_COMPONENTS: { id: string; component: React.ReactNode; info: ComponentInfo }[] = [
  {
    id: "user-card",
    component: <UserCard name="John Doe" email="john@example.com" role="Admin" />,
    info: {
      name: "UserCard",
      props: { name: "John Doe", email: "john@example.com", role: "Admin" },
      path: ["App", "Dashboard", "UserSection", "UserCard"],
    },
  },
  {
    id: "stat-revenue",
    component: <StatCard label="Revenue" value="$12,345" change={12.5} />,
    info: {
      name: "StatCard",
      props: { label: "Revenue", value: "$12,345", change: 12.5 },
      path: ["App", "Dashboard", "StatsGrid", "StatCard"],
    },
  },
  {
    id: "stat-users",
    component: <StatCard label="Active Users" value="1,234" change={-3.2} />,
    info: {
      name: "StatCard",
      props: { label: "Active Users", value: "1,234", change: -3.2 },
      path: ["App", "Dashboard", "StatsGrid", "StatCard"],
    },
  },
  {
    id: "btn-primary",
    component: <ActionButton variant="primary">Save Changes</ActionButton>,
    info: {
      name: "ActionButton",
      props: { variant: "primary", children: "Save Changes" },
      path: ["App", "Dashboard", "Actions", "ActionButton"],
    },
  },
  {
    id: "btn-secondary",
    component: <ActionButton variant="secondary">Cancel</ActionButton>,
    info: {
      name: "ActionButton",
      props: { variant: "secondary", children: "Cancel" },
      path: ["App", "Dashboard", "Actions", "ActionButton"],
    },
  },
  {
    id: "nav-home",
    component: <NavItem label="Home" icon="🏠" active={true} />,
    info: {
      name: "NavItem",
      props: { label: "Home", icon: "🏠", active: true },
      state: { isHovered: false },
      path: ["App", "Sidebar", "Navigation", "NavItem"],
    },
  },
  {
    id: "nav-settings",
    component: <NavItem label="Settings" icon="⚙️" active={false} />,
    info: {
      name: "NavItem",
      props: { label: "Settings", icon: "⚙️", active: false },
      state: { isHovered: false },
      path: ["App", "Sidebar", "Navigation", "NavItem"],
    },
  },
];

export function ReactGrabDemo() {
  const [selectedComponent, setSelectedComponent] = useState<typeof INSPECTABLE_COMPONENTS[0] | null>(null);
  const [isInspecting, setIsInspecting] = useState(true);
  const [copiedToClipboard, setCopiedToClipboard] = useState(false);

  const copyToClipboard = () => {
    if (!selectedComponent) return;
    const text = JSON.stringify(selectedComponent.info, null, 2);
    navigator.clipboard.writeText(text);
    setCopiedToClipboard(true);
    setTimeout(() => setCopiedToClipboard(false), 2000);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Preview Area */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
            Interactive Preview
          </h3>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={isInspecting}
              onChange={(e) => setIsInspecting(e.target.checked)}
              className="rounded border-zinc-300"
            />
            <span className="text-zinc-600 dark:text-zinc-400">Inspection Mode</span>
          </label>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="mb-4 text-xs text-zinc-500">
            {isInspecting
              ? "Hold Alt/Option and hover over components to inspect them"
              : "Enable inspection mode to interact with components"}
          </p>

          {/* Component Grid */}
          <div className="space-y-4">
            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-3">
              {INSPECTABLE_COMPONENTS.filter((c) => c.id.startsWith("stat")).map((item) => (
                <motion.div
                  key={item.id}
                  onClick={() => isInspecting && setSelectedComponent(item)}
                  className={`relative cursor-pointer transition-all ${
                    isInspecting ? "hover:ring-2 hover:ring-violet-500/50" : ""
                  } ${selectedComponent?.id === item.id ? "ring-2 ring-violet-500" : ""}`}
                  whileHover={isInspecting ? { scale: 1.02 } : undefined}
                >
                  {item.component}
                  {isInspecting && selectedComponent?.id === item.id && (
                    <div className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-violet-500 text-[10px] text-white">
                      ✓
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* User Card */}
            {INSPECTABLE_COMPONENTS.filter((c) => c.id === "user-card").map((item) => (
              <motion.div
                key={item.id}
                onClick={() => isInspecting && setSelectedComponent(item)}
                className={`relative cursor-pointer transition-all ${
                  isInspecting ? "hover:ring-2 hover:ring-violet-500/50" : ""
                } ${selectedComponent?.id === item.id ? "ring-2 ring-violet-500" : ""}`}
                whileHover={isInspecting ? { scale: 1.01 } : undefined}
              >
                {item.component}
                {isInspecting && selectedComponent?.id === item.id && (
                  <div className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-violet-500 text-[10px] text-white">
                    ✓
                  </div>
                )}
              </motion.div>
            ))}

            {/* Buttons and Nav */}
            <div className="flex flex-wrap gap-3">
              {INSPECTABLE_COMPONENTS.filter((c) => c.id.startsWith("btn") || c.id.startsWith("nav")).map((item) => (
                <motion.div
                  key={item.id}
                  onClick={() => isInspecting && setSelectedComponent(item)}
                  className={`relative cursor-pointer transition-all ${
                    isInspecting ? "hover:ring-2 hover:ring-violet-500/50 hover:ring-offset-2" : ""
                  } ${selectedComponent?.id === item.id ? "ring-2 ring-violet-500 ring-offset-2" : ""}`}
                  whileHover={isInspecting ? { scale: 1.05 } : undefined}
                >
                  {item.component}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Inspector Panel */}
      <div className="space-y-4">
        <AnimatePresence mode="wait">
          {selectedComponent ? (
            <motion.div
              key={selectedComponent.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {/* Component Path */}
              <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Component Tree
                </h4>
                <div className="flex flex-wrap items-center gap-1 text-sm">
                  {selectedComponent.info.path.map((item, i) => (
                    <span key={i} className="flex items-center gap-1">
                      <span className={i === selectedComponent.info.path.length - 1 ? "font-semibold text-violet-600 dark:text-violet-400" : "text-zinc-500"}>
                        {item}
                      </span>
                      {i < selectedComponent.info.path.length - 1 && (
                        <span className="text-zinc-400">{">"}</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Props */}
              <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Props
                </h4>
                <div className="space-y-2 font-mono text-sm">
                  {Object.entries(selectedComponent.info.props).map(([key, value]) => (
                    <div key={key} className="flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400">{key}:</span>
                      <span className={`${typeof value === "string" ? "text-green-600 dark:text-green-400" : typeof value === "number" ? "text-amber-600 dark:text-amber-400" : "text-violet-600 dark:text-violet-400"}`}>
                        {typeof value === "string" ? `"${value}"` : String(value)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* State (if any) */}
              {selectedComponent.info.state && (
                <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                  <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    State
                  </h4>
                  <div className="space-y-2 font-mono text-sm">
                    {Object.entries(selectedComponent.info.state).map(([key, value]) => (
                      <div key={key} className="flex items-start gap-2">
                        <span className="text-blue-600 dark:text-blue-400">{key}:</span>
                        <span className="text-violet-600 dark:text-violet-400">{String(value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={copyToClipboard}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-violet-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-600"
                >
                  {copiedToClipboard ? (
                    <>
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                      </svg>
                      Copy to Clipboard
                    </>
                  )}
                </button>
                <button className="flex items-center justify-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                  </svg>
                  Send to AI
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex h-64 items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 dark:border-zinc-700"
            >
              <div className="text-center">
                <div className="text-4xl">🔍</div>
                <p className="mt-2 text-sm text-zinc-500">
                  Click on a component to inspect it
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tips */}
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
            </svg>
            React Grab Tips
          </h4>
          <ul className="mt-2 space-y-1 text-sm text-amber-700 dark:text-amber-300">
            <li>• Hold Alt/Option to activate overlay in real apps</li>
            <li>• Click components to see their props and state</li>
            <li>• Copy component info for AI context</li>
            <li>• Works with any React application</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
