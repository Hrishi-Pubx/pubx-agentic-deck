"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Bug = {
  id: string;
  title: string;
  description: string;
  component: "cart" | "form" | "counter" | "timer" | "list";
  hint: string;
  solution: string;
};

const BUGS: Bug[] = [
  {
    id: "cart-total",
    title: "Shopping Cart Total Bug",
    description: "The cart total doesn't update correctly when items are added.",
    component: "cart",
    hint: "Check if the state is being updated immutably",
    solution: "The bug is in the addItem function - it's mutating the array directly instead of creating a new one, so React doesn't detect the change.",
  },
  {
    id: "form-validation",
    title: "Form Validation Bug",
    description: "The email validation accepts invalid emails and rejects valid ones.",
    component: "form",
    hint: "Look at the regex pattern - something is inverted",
    solution: "The validation logic is inverted - it shows 'valid' when the email is invalid and vice versa.",
  },
  {
    id: "counter-race",
    title: "Counter Race Condition",
    description: "Clicking increment quickly multiple times doesn't give the expected result.",
    component: "counter",
    hint: "The issue is with how the previous state is accessed",
    solution: "Using count directly instead of the functional update pattern causes race conditions. Should use setCount(prev => prev + 1).",
  },
  {
    id: "timer-memory",
    title: "Timer Memory Leak",
    description: "The timer continues running even after clicking stop, causing performance issues.",
    component: "timer",
    hint: "Check if intervals are being properly cleared",
    solution: "The interval ID is stored incorrectly, so clearInterval doesn't work. The ref needs to be updated properly.",
  },
  {
    id: "list-key",
    title: "List Rendering Bug",
    description: "Deleting items from the middle of the list causes wrong items to disappear.",
    component: "list",
    hint: "This is a classic React anti-pattern with keys",
    solution: "Using array index as key causes React to incorrectly identify which item was removed. Should use unique IDs.",
  },
];

// Buggy Shopping Cart Component
function BuggyCart() {
  const [items, setItems] = useState<{ name: string; price: number }[]>([]);
  const [total, setTotal] = useState(0);

  // BUG: This doesn't work correctly
  const addItem = () => {
    const newItem = { name: `Item ${items.length + 1}`, price: 10 };
    items.push(newItem); // Bug: mutating state directly
    setItems(items); // React doesn't see the change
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
    // BUG: Logic is inverted!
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
    // BUG: Race condition - these all use the same stale value of count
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
  let intervalId: NodeJS.Timeout | null = null; // BUG: Should be a ref

  const start = () => {
    if (!isRunning) {
      setIsRunning(true);
      intervalId = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
  };

  const stop = () => {
    // BUG: intervalId is always null here because it's not persisted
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
          // BUG: Using index as key causes incorrect behavior when removing items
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

export function DebugModeDemo() {
  const [selectedBug, setSelectedBug] = useState<Bug>(BUGS[0]);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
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
              setShowHint(false);
              setShowSolution(false);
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
          <div>
            <h3 className="font-semibold text-red-600 dark:text-red-400">{selectedBug.title}</h3>
            <p className="mt-1 text-sm text-red-600/80 dark:text-red-400/80">{selectedBug.description}</p>
          </div>
        </div>
      </div>

      {/* Interactive Demo */}
      <div className="rounded-xl border border-zinc-200/50 bg-white p-6 dark:border-zinc-800/50 dark:bg-zinc-900">
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500">
          Interactive Demo - Try to find the bug
        </h4>
        <Component />
      </div>

      {/* Hypothesis Input */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Your Hypothesis: What do you think is causing this bug?
        </label>
        <textarea
          value={hypothesis}
          onChange={(e) => setHypothesis(e.target.value)}
          placeholder="I think the bug is caused by..."
          className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:border-violet-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
          rows={3}
        />
      </div>

      {/* Hint and Solution */}
      <div className="flex gap-3">
        <button
          onClick={() => setShowHint(!showHint)}
          className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-600 transition-colors hover:bg-amber-500/20 dark:text-amber-400"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
          </svg>
          {showHint ? "Hide Hint" : "Show Hint"}
        </button>
        <button
          onClick={() => setShowSolution(!showSolution)}
          className="flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm font-medium text-green-600 transition-colors hover:bg-green-500/20 dark:text-green-400"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {showSolution ? "Hide Solution" : "Show Solution"}
        </button>
      </div>

      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden rounded-lg border border-amber-500/30 bg-amber-500/10 p-4"
          >
            <p className="text-sm text-amber-700 dark:text-amber-300">
              <strong>Hint:</strong> {selectedBug.hint}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSolution && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden rounded-lg border border-green-500/30 bg-green-500/10 p-4"
          >
            <p className="text-sm text-green-700 dark:text-green-300">
              <strong>Solution:</strong> {selectedBug.solution}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
