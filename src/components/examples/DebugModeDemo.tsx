"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Bug = {
  id: string;
  title: string;
  description: string;
  component: "cart" | "form" | "counter" | "timer" | "list";
  hint: string;
  solution: string;
  buggyCode: string;
  fixedCode: string;
  filePath: string;
  lineNumber: number;
};

const BUGS: Bug[] = [
  {
    id: "cart-total",
    title: "Shopping Cart Total Bug",
    description: "The cart total doesn't update correctly when items are added.",
    component: "cart",
    hint: "Check if the state is being updated immutably",
    solution: "The bug is in the addItem function - it's mutating the array directly instead of creating a new one, so React doesn't detect the change.",
    filePath: "src/components/Cart.tsx",
    lineNumber: 12,
    buggyCode: `const addItem = () => {
  const newItem = { name: \`Item \${items.length + 1}\`, price: 10 };
  items.push(newItem); // BUG: mutating state directly
  setItems(items);     // React doesn't see the change
  setTotal(items.reduce((sum, item) => sum + item.price, 0));
};`,
    fixedCode: `const addItem = () => {
  const newItem = { name: \`Item \${items.length + 1}\`, price: 10 };
  const newItems = [...items, newItem]; // Create new array
  setItems(newItems);
  setTotal(newItems.reduce((sum, item) => sum + item.price, 0));
};`,
  },
  {
    id: "form-validation",
    title: "Form Validation Bug",
    description: "The email validation accepts invalid emails and rejects valid ones.",
    component: "form",
    hint: "Look at the regex pattern - something is inverted",
    solution: "The validation logic is inverted - it shows 'valid' when the email is invalid and vice versa.",
    filePath: "src/components/EmailForm.tsx",
    lineNumber: 8,
    buggyCode: `const validateEmail = (value: string) => {
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  // BUG: Logic is inverted!
  setIsValid(!emailRegex.test(value));
};`,
    fixedCode: `const validateEmail = (value: string) => {
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  // Fixed: removed the negation
  setIsValid(emailRegex.test(value));
};`,
  },
  {
    id: "counter-race",
    title: "Counter Race Condition",
    description: "Clicking increment quickly multiple times doesn't give the expected result.",
    component: "counter",
    hint: "The issue is with how the previous state is accessed",
    solution: "Using count directly instead of the functional update pattern causes race conditions. Should use setCount(prev => prev + 1).",
    filePath: "src/components/Counter.tsx",
    lineNumber: 6,
    buggyCode: `const incrementMultiple = () => {
  // BUG: All three use the same stale value of count
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
  // Expected: +3, Actual: +1
};`,
    fixedCode: `const incrementMultiple = () => {
  // Fixed: Use functional updates
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
  // Now correctly adds 3
};`,
  },
  {
    id: "timer-memory",
    title: "Timer Memory Leak",
    description: "The timer continues running even after clicking stop, causing performance issues.",
    component: "timer",
    hint: "Check if intervals are being properly cleared",
    solution: "The interval ID is stored in a regular variable that gets reset on each render. The ref needs to persist the value.",
    filePath: "src/components/Timer.tsx",
    lineNumber: 4,
    buggyCode: `function BuggyTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  let intervalId = null; // BUG: Should be a ref!

  const start = () => {
    intervalId = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
  };

  const stop = () => {
    // BUG: intervalId is always null here
    clearInterval(intervalId);
  };
}`,
    fixedCode: `function FixedTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const start = () => {
    intervalRef.current = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
  };

  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };
}`,
  },
  {
    id: "list-key",
    title: "List Rendering Bug",
    description: "Deleting items from the middle of the list causes wrong items to disappear.",
    component: "list",
    hint: "This is a classic React anti-pattern with keys",
    solution: "Using array index as key causes React to incorrectly identify which item was removed. Should use unique IDs.",
    filePath: "src/components/TodoList.tsx",
    lineNumber: 15,
    buggyCode: `{items.map((item, index) => (
  // BUG: Using index as key
  <li key={index}>
    <input defaultValue={item.text} />
    <button onClick={() => removeItem(index)}>
      Delete
    </button>
  </li>
))}`,
    fixedCode: `{items.map((item) => (
  // Fixed: Use unique ID as key
  <li key={item.id}>
    <input defaultValue={item.text} />
    <button onClick={() => removeItem(item.id)}>
      Delete
    </button>
  </li>
))}`,
  },
];

// Buggy Shopping Cart Component
function BuggyCart() {
  const [items, setItems] = useState<{ name: string; price: number }[]>([]);
  const [total, setTotal] = useState(0);

  const addItem = () => {
    const newItem = { name: `Item ${items.length + 1}`, price: 10 };
    items.push(newItem);
    setItems(items);
    setTotal(items.reduce((sum, item) => sum + item.price, 0));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-zinc-600 dark:text-zinc-400">Items: {items.length}</span>
        <span className="font-semibold text-zinc-900 dark:text-white">Total: ${total}</span>
      </div>
      <button
        onClick={addItem}
        className="w-full rounded-lg bg-violet-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-600"
      >
        Add Item ($10)
      </button>
      <div className="max-h-32 space-y-1 overflow-auto">
        {items.map((item, i) => (
          <div key={i} className="flex justify-between text-sm text-zinc-500">
            <span>{item.name}</span>
            <span>${item.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Buggy Form Validation Component
function BuggyForm() {
  const [email, setEmail] = useState("");
  const [isValid, setIsValid] = useState<boolean | null>(null);

  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsValid(!emailRegex.test(value));
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Email</label>
        <input
          type="text"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            validateEmail(e.target.value);
          }}
          placeholder="Enter email..."
          className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-violet-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
        />
      </div>
      {isValid !== null && (
        <div className={`text-sm ${isValid ? "text-green-500" : "text-red-500"}`}>
          {isValid ? "Valid email!" : "Invalid email format"}
        </div>
      )}
      <p className="text-xs text-zinc-500">Try: test@example.com vs invalid-email</p>
    </div>
  );
}

// Buggy Counter Component
function BuggyCounter() {
  const [count, setCount] = useState(0);

  const incrementMultiple = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <span className="text-4xl font-bold text-zinc-900 dark:text-white">{count}</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setCount(count + 1)}
          className="flex-1 rounded-lg bg-violet-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-600"
        >
          +1
        </button>
        <button
          onClick={incrementMultiple}
          className="flex-1 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-600"
        >
          +3 (broken)
        </button>
        <button
          onClick={() => setCount(0)}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Reset
        </button>
      </div>
      <p className="text-xs text-zinc-500">Click "+3" - it should add 3 but only adds 1</p>
    </div>
  );
}

// Buggy Timer Component
function BuggyTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  let intervalId: NodeJS.Timeout | null = null;

  const start = () => {
    if (!isRunning) {
      setIsRunning(true);
      intervalId = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
  };

  const stop = () => {
    if (intervalId) {
      clearInterval(intervalId);
    }
    setIsRunning(false);
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <span className="text-4xl font-bold tabular-nums text-zinc-900 dark:text-white">
          {String(Math.floor(seconds / 60)).padStart(2, "0")}:
          {String(seconds % 60).padStart(2, "0")}
        </span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={start}
          disabled={isRunning}
          className="flex-1 rounded-lg bg-green-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-600 disabled:opacity-50"
        >
          Start
        </button>
        <button
          onClick={stop}
          className="flex-1 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600"
        >
          Stop
        </button>
        <button
          onClick={() => setSeconds(0)}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Reset
        </button>
      </div>
      <p className="text-xs text-zinc-500">Timer keeps running after clicking Stop</p>
    </div>
  );
}

// Buggy List Component
function BuggyList() {
  const [items, setItems] = useState([
    { id: 1, text: "Learn React" },
    { id: 2, text: "Build a project" },
    { id: 3, text: "Deploy to production" },
  ]);

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const addItem = () => {
    setItems([...items, { id: Date.now(), text: `Task ${items.length + 1}` }]);
  };

  return (
    <div className="space-y-4">
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-800"
          >
            <input
              type="text"
              defaultValue={item.text}
              className="flex-1 bg-transparent text-sm text-zinc-900 focus:outline-none dark:text-white"
            />
            <button
              onClick={() => removeItem(index)}
              className="ml-2 text-red-500 hover:text-red-600"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
      <button
        onClick={addItem}
        className="w-full rounded-lg border border-dashed border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:border-violet-500 hover:text-violet-500 dark:border-zinc-700 dark:text-zinc-400"
      >
        + Add Task
      </button>
      <p className="text-xs text-zinc-500">Type in boxes, then delete middle item - wrong text disappears</p>
    </div>
  );
}

const COMPONENTS: Record<Bug["component"], React.ComponentType> = {
  cart: BuggyCart,
  form: BuggyForm,
  counter: BuggyCounter,
  timer: BuggyTimer,
  list: BuggyList,
};

function CodeBlock({ code, title, variant }: { code: string; title: string; variant: "buggy" | "fixed" }) {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`rounded-lg border ${variant === "buggy" ? "border-red-500/30 bg-red-500/5" : "border-green-500/30 bg-green-500/5"}`}>
      <div className={`flex items-center justify-between border-b px-3 py-2 ${variant === "buggy" ? "border-red-500/20" : "border-green-500/20"}`}>
        <span className={`text-xs font-semibold ${variant === "buggy" ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400"}`}>
          {title}
        </span>
        <button
          onClick={copyCode}
          className={`flex items-center gap-1 rounded px-2 py-1 text-xs transition-colors ${
            variant === "buggy"
              ? "text-red-600 hover:bg-red-500/10 dark:text-red-400"
              : "text-green-600 hover:bg-green-500/10 dark:text-green-400"
          }`}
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
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-3 text-xs">
        <code className={variant === "buggy" ? "text-red-700 dark:text-red-300" : "text-green-700 dark:text-green-300"}>
          {code}
        </code>
      </pre>
    </div>
  );
}

export function DebugModeDemo() {
  const [selectedBug, setSelectedBug] = useState<Bug>(BUGS[0]);
  const [showCode, setShowCode] = useState(true);
  const [showFixed, setShowFixed] = useState(false);
  const [hypothesis, setHypothesis] = useState("");

  const Component = COMPONENTS[selectedBug.component];

  return (
    <div className="space-y-6">
      {/* Bug Selector */}
      <div className="flex flex-wrap gap-2">
        {BUGS.map((bug) => (
          <button
            key={bug.id}
            onClick={() => {
              setSelectedBug(bug);
              setShowFixed(false);
              setHypothesis("");
            }}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              selectedBug.id === bug.id
                ? "bg-violet-500 text-white"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            }`}
          >
            {bug.title}
          </button>
        ))}
      </div>

      {/* Bug Info */}
      <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-500/20">
            <svg className="h-4 w-4 text-red-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-red-600 dark:text-red-400">{selectedBug.title}</h3>
              <code className="rounded bg-red-500/10 px-2 py-0.5 text-xs text-red-600 dark:text-red-400">
                {selectedBug.filePath}:{selectedBug.lineNumber}
              </code>
            </div>
            <p className="mt-1 text-sm text-red-600/80 dark:text-red-400/80">{selectedBug.description}</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Interactive Demo */}
        <div className="rounded-xl border border-zinc-200/50 bg-white p-6 dark:border-zinc-800/50 dark:bg-zinc-900">
          <div className="mb-4 flex items-center justify-between">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
              Live Demo - Try to find the bug
            </h4>
            <span className="rounded bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400">
              Interactive
            </span>
          </div>
          <Component />
        </div>

        {/* Code View */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
              Source Code
            </h4>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowCode(!showCode)}
                className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
                  showCode
                    ? "bg-violet-500 text-white"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
                }`}
              >
                {showCode ? "Hide Code" : "Show Code"}
              </button>
              <button
                onClick={() => setShowFixed(!showFixed)}
                className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
                  showFixed
                    ? "bg-green-500 text-white"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
                }`}
              >
                {showFixed ? "Hide Fix" : "Show Fix"}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showCode && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4 overflow-hidden"
              >
                <CodeBlock code={selectedBug.buggyCode} title="🐛 Buggy Code" variant="buggy" />

                {showFixed && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <CodeBlock code={selectedBug.fixedCode} title="✅ Fixed Code" variant="fixed" />
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Debug Workflow */}
      <div className="rounded-xl border border-violet-500/30 bg-violet-500/5 p-4">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-violet-600 dark:text-violet-400">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
          </svg>
          Debug Mode Workflow (How Cursor Does It)
        </h4>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <div className="rounded-lg bg-white/50 p-3 dark:bg-zinc-800/50">
            <div className="text-xs font-semibold text-violet-600 dark:text-violet-400">1. Hypothesize</div>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">AI generates theories about what's causing the bug</p>
          </div>
          <div className="rounded-lg bg-white/50 p-3 dark:bg-zinc-800/50">
            <div className="text-xs font-semibold text-violet-600 dark:text-violet-400">2. Instrument</div>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">AI adds console.logs to test each hypothesis</p>
          </div>
          <div className="rounded-lg bg-white/50 p-3 dark:bg-zinc-800/50">
            <div className="text-xs font-semibold text-violet-600 dark:text-violet-400">3. Verify</div>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">Run code, analyze logs, fix or refine hypothesis</p>
          </div>
        </div>
      </div>

      {/* Your Hypothesis */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Your Hypothesis: What do you think is causing this bug?
        </label>
        <textarea
          value={hypothesis}
          onChange={(e) => setHypothesis(e.target.value)}
          placeholder="I think the bug is caused by..."
          className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:border-violet-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
          rows={2}
        />
      </div>

      {/* Hint and Solution */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
            </svg>
            Hint
          </h4>
          <p className="mt-2 text-sm text-amber-700 dark:text-amber-300">{selectedBug.hint}</p>
        </div>
        <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-4">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-green-600 dark:text-green-400">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Solution
          </h4>
          <p className="mt-2 text-sm text-green-700 dark:text-green-300">{selectedBug.solution}</p>
        </div>
      </div>
    </div>
  );
}
