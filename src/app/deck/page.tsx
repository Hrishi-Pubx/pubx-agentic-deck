"use client";

import Link from "next/link";
import { Suspense, useCallback, useEffect, useMemo, useState, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { DOCS, getAllSlides, DeckSlideResolved } from "@/content/docs";
import { CodeBlock } from "@/components/CodeBlock";
import { useMounted } from "@/lib/use-mounted";
import {
  DebugModeDemo,
  VisualEditorDemo,
  WorktreesDemo,
  ReactGrabDemo,
  CursorCLIDemo,
  ClaudeCodeDemo,
} from "@/components/examples";

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

type Demo = {
  title: string;
  whyItMatters?: string;
  steps?: string[];
  code?: { language: string; value: string };
  video?: { src: string; caption?: string };
};

// Mapping from doc slugs to interactive demo components
const INTERACTIVE_DEMOS: Record<string, React.ComponentType> = {
  worktrees: WorktreesDemo,
  "visual-editor": VisualEditorDemo,
  "debug-mode": DebugModeDemo,
  "react-grab": ReactGrabDemo,
  "cursor-cli": CursorCLIDemo,
  "claude-code": ClaudeCodeDemo,
};

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

// Loading fallback for Suspense
function DeckLoading() {
  return (
    <div className="flex h-[80vh] items-center justify-center">
      <div className="flex items-center gap-3 text-zinc-500">
        <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        Loading presentation...
      </div>
    </div>
  );
}

export default function DeckPage() {
  return (
    <Suspense fallback={<DeckLoading />}>
      <DeckContent />
    </Suspense>
  );
}

function DeckContent() {
  const slides = useMemo(() => getAllSlides(), []);
  const searchParams = useSearchParams();
  const router = useRouter();

  // Get initial slide from URL or default to 0
  const initialSlide = useMemo(() => {
    const slideParam = searchParams.get("slide");
    const docParam = searchParams.get("doc");

    if (slideParam) {
      const parsed = parseInt(slideParam, 10);
      return isNaN(parsed) ? 0 : clamp(parsed, 0, slides.length - 1);
    }

    // If doc param is provided, find the first slide for that doc
    if (docParam) {
      const slideIndex = slides.findIndex(s => s.sourceSlug === docParam);
      return slideIndex >= 0 ? slideIndex : 0;
    }

    return 0;
  }, [searchParams, slides]);

  const [idx, setIdx] = useState(initialSlide);
  const [direction, setDirection] = useState(0);
  const [selectedExample, setSelectedExample] = useState<Demo | null>(null);
  const [showOverview, setShowOverview] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [timer, setTimer] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [showInteractiveDemo, setShowInteractiveDemo] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const mounted = useMounted();

  const total = slides.length;
  const slide = slides[clamp(idx, 0, total - 1)];

  // Get the full doc page for this slide to access sections
  const docPage = DOCS.find((d) => d.slug === slide?.sourceSlug);

  const go = useCallback(
    (nextIdx: number) => {
      const clampedIdx = clamp(nextIdx, 0, total - 1);
      setDirection(clampedIdx > idx ? 1 : -1);
      setIdx(clampedIdx);
      setShowOverview(false);
      // Update URL without adding to history
      router.replace(`/deck?slide=${clampedIdx}`, { scroll: false });
    },
    [total, idx, router]
  );

  const next = useCallback(() => go(idx + 1), [go, idx]);
  const prev = useCallback(() => go(idx - 1), [go, idx]);
  const closeModal = useCallback(() => {
    setSelectedExample(null);
    setShowInteractiveDemo(false);
  }, []);

  // Get the interactive demo component for the current slide
  const InteractiveDemoComponent = INTERACTIVE_DEMOS[slide?.sourceSlug || ""];

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerRunning) {
      interval = setInterval(() => setTimer((t) => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timerRunning]);

  // Fullscreen handling
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedExample) {
          e.preventDefault();
          closeModal();
        } else if (showOverview) {
          e.preventDefault();
          setShowOverview(false);
        }
        return;
      }
      if (selectedExample || showOverview) return;

      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "o" || e.key === "O") {
        e.preventDefault();
        setShowOverview(true);
      } else if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        setShowNotes((n) => !n);
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === "t" || e.key === "T") {
        e.preventDefault();
        setTimerRunning((r) => !r);
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        setTimer(0);
      } else if (e.key === "d" || e.key === "D") {
        e.preventDefault();
        router.push(slide.href);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, prev, selectedExample, closeModal, showOverview, toggleFullscreen, router, slide.href]);

  if (!slide) return null;

  const progress = ((idx + 1) / total) * 100;

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  // Group slides by source for overview
  const slidesBySource = slides.reduce<Record<string, DeckSlideResolved[]>>((acc, s) => {
    if (!acc[s.sourceSlug]) acc[s.sourceSlug] = [];
    acc[s.sourceSlug].push(s);
    return acc;
  }, {});

  return (
    <div ref={containerRef} className={`min-h-[calc(100dvh-140px)] ${isFullscreen ? "fixed inset-0 z-50 bg-[var(--background)] p-8" : ""}`}>
      {/* Top Controls Bar */}
      <div className="mb-4 flex items-center justify-between gap-4">
        {/* Left side - Timer and Progress */}
        <div className="flex items-center gap-4">
          {/* Timer */}
          <div className="flex items-center gap-2 rounded-lg border border-zinc-200/50 bg-white/50 px-3 py-1.5 backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-900/50">
            <button
              onClick={() => setTimerRunning((r) => !r)}
              className={`flex h-6 w-6 items-center justify-center rounded ${timerRunning ? "bg-red-500 text-white" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"}`}
            >
              {timerRunning ? (
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </svg>
              ) : (
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
            <span className="min-w-[3rem] font-mono text-sm font-medium text-zinc-700 dark:text-zinc-300">
              {formatTime(timer)}
            </span>
            <button
              onClick={() => setTimer(0)}
              className="text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
            >
              Reset
            </button>
          </div>

          {/* Slide Counter */}
          <span className="rounded-full bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-purple-500/10 px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">
            {idx + 1} / {total}
          </span>
        </div>

        {/* Center - Source Link with Doc Toggle */}
        <Link
          href={slide.href}
          className="group flex items-center gap-2 rounded-lg border border-zinc-200/50 bg-white/50 px-3 py-1.5 text-sm font-medium text-zinc-700 backdrop-blur-sm transition-all hover:border-violet-500/50 hover:bg-violet-50/50 dark:border-zinc-800/50 dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:border-violet-500/50 dark:hover:bg-violet-950/30"
          title="View full documentation (D)"
        >
          <svg className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-violet-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
          </svg>
          <span className="max-w-[200px] truncate">{slide.sourceTitle}</span>
          <svg className="h-3 w-3 text-zinc-400 transition-colors group-hover:text-violet-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
          </svg>
        </Link>

        {/* Right side - Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowOverview(true)}
            className="flex items-center gap-1.5 rounded-lg border border-zinc-200/50 bg-white/50 px-3 py-1.5 text-xs font-medium text-zinc-700 backdrop-blur-sm transition-all hover:bg-zinc-50 dark:border-zinc-800/50 dark:bg-zinc-900/50 dark:text-zinc-300"
            title="Overview (O)"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
            </svg>
          </button>
          <button
            onClick={() => setShowNotes((n) => !n)}
            className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium backdrop-blur-sm transition-all ${showNotes ? "border-violet-500 bg-violet-500/10 text-violet-600 dark:text-violet-400" : "border-zinc-200/50 bg-white/50 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800/50 dark:bg-zinc-900/50 dark:text-zinc-300"}`}
            title="Speaker Notes (N)"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          </button>
          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-1.5 rounded-lg border border-zinc-200/50 bg-white/50 px-3 py-1.5 text-xs font-medium text-zinc-700 backdrop-blur-sm transition-all hover:bg-zinc-50 dark:border-zinc-800/50 dark:bg-zinc-900/50 dark:text-zinc-300"
            title="Fullscreen (F)"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              {isFullscreen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
              )}
            </svg>
          </button>
          <Link
            href="/docs/intro"
            className="flex items-center gap-1.5 rounded-lg border border-zinc-200/50 bg-white/50 px-3 py-1.5 text-xs font-medium text-zinc-700 backdrop-blur-sm transition-all hover:bg-zinc-50 dark:border-zinc-800/50 dark:bg-zinc-900/50 dark:text-zinc-300"
          >
            Exit
          </Link>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-6 overflow-hidden rounded-full bg-zinc-200/50 dark:bg-zinc-800/50">
        <div
          className="h-1 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Main Content Area */}
      <div className={`grid gap-6 ${showNotes ? "lg:grid-cols-3" : ""}`}>
        {/* Slide Content */}
        <div className={showNotes ? "lg:col-span-2" : ""}>
          <div className="relative overflow-hidden rounded-3xl border border-zinc-200/50 bg-white/50 p-8 shadow-xl backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-900/50 lg:p-10">
            {/* Decorative gradients */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br from-violet-500/20 to-indigo-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-gradient-to-tr from-purple-500/20 to-pink-500/20 blur-3xl" />

            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={idx}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
              >
                {/* Title */}
                <h1 className="text-balance text-3xl font-bold tracking-tight lg:text-4xl">
                  <span className="gradient-text">{slide.title}</span>
                </h1>

                {/* Bullets */}
                <ul className="mt-8 space-y-4">
                  {slide.bullets.map((b, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-4 text-lg leading-8 text-zinc-700 dark:text-zinc-300"
                    >
                      <span className="mt-3 flex h-2 w-2 shrink-0">
                        <span className="absolute h-2 w-2 animate-ping rounded-full bg-violet-400 opacity-75" />
                        <span className="relative h-2 w-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />
                      </span>
                      <span>{b}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Demos */}
                {slide.demos?.length ? (
                  <div className="mt-10 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                      </svg>
                      Examples
                    </div>
                    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                      {slide.demos.map((d, i) => (
                        <motion.button
                          key={d.title}
                          type="button"
                          onClick={() => setSelectedExample(d)}
                          className="group cursor-pointer rounded-xl border border-zinc-200/50 bg-zinc-50/80 p-3 text-left transition-all duration-300 hover:border-violet-500/30 hover:shadow-lg dark:border-zinc-800/50 dark:bg-zinc-800/50"
                          whileHover={mounted ? { y: -2, scale: 1.02 } : undefined}
                        >
                          <div className="flex items-start gap-2">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-gradient-to-br from-indigo-500/20 to-violet-500/20 text-[10px] font-bold text-violet-600 dark:text-violet-400">
                              {i + 1}
                            </span>
                            <span className="flex-1 text-sm font-medium text-zinc-900 dark:text-white">
                              {d.title}
                            </span>
                          </div>
                          <div className="mt-2 flex items-center gap-2 pl-7 text-[10px] text-zinc-400">
                            {d.video && <span className="text-violet-500">video</span>}
                            {d.steps?.length && <span>{d.steps.length} steps</span>}
                            {d.code && <span>code</span>}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </motion.div>
            </AnimatePresence>

            {/* Navigation arrows */}
            <button
              onClick={prev}
              disabled={idx === 0}
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-lg transition-all hover:bg-white disabled:opacity-30 dark:bg-zinc-800/80 dark:hover:bg-zinc-800"
            >
              <svg className="h-6 w-6 text-zinc-700 dark:text-zinc-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
              onClick={next}
              disabled={idx === total - 1}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow-lg transition-all hover:bg-white disabled:opacity-30 dark:bg-zinc-800/80 dark:hover:bg-zinc-800"
            >
              <svg className="h-6 w-6 text-zinc-700 dark:text-zinc-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>

          {/* Slide dots */}
          <div className="mt-4 flex items-center justify-center gap-1">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === idx
                    ? "w-6 bg-gradient-to-r from-indigo-500 to-violet-500"
                    : "w-1.5 bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-700 dark:hover:bg-zinc-600"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Speaker Notes Panel */}
        {showNotes && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-2xl border border-zinc-200/50 bg-white/50 p-6 backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-900/50"
          >
            <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-white">
              <svg className="h-4 w-4 text-violet-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
              Speaker Notes
            </h3>

            {slide.speakerNotes?.length ? (
              <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                {slide.speakerNotes.map((note, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-violet-500">•</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            ) : docPage ? (
              <div className="mt-4 space-y-4">
                <p className="text-sm text-zinc-500">From documentation:</p>
                {docPage.sections.slice(0, 2).map((section, i) => (
                  <div key={i}>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {section.heading}
                    </h4>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {section.body[0]?.substring(0, 200)}...
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-zinc-500">No speaker notes for this slide.</p>
            )}

            {/* Next slide preview */}
            {idx < total - 1 && (
              <div className="mt-6 border-t border-zinc-200/50 pt-4 dark:border-zinc-800/50">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Next Slide
                </h4>
                <p className="mt-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {slides[idx + 1].title}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Keyboard shortcuts hint */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-400">
        <span className="flex items-center gap-1">
          <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono dark:bg-zinc-800">←</kbd>
          <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono dark:bg-zinc-800">→</kbd>
          navigate
        </span>
        <span className="flex items-center gap-1">
          <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono dark:bg-zinc-800">O</kbd>
          overview
        </span>
        <span className="flex items-center gap-1">
          <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono dark:bg-zinc-800">N</kbd>
          notes
        </span>
        <span className="flex items-center gap-1">
          <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono dark:bg-zinc-800">F</kbd>
          fullscreen
        </span>
        <span className="flex items-center gap-1">
          <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono dark:bg-zinc-800">T</kbd>
          timer
        </span>
        <span className="flex items-center gap-1">
          <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono dark:bg-zinc-800">D</kbd>
          view doc
        </span>
      </div>

      {/* Overview Modal */}
      <AnimatePresence>
        {showOverview && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowOverview(false)}
            />
            <motion.div
              className="relative max-h-[85vh] w-full max-w-5xl overflow-auto rounded-3xl border border-zinc-200/50 bg-white p-6 shadow-2xl dark:border-zinc-700/50 dark:bg-zinc-900"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Slide Overview</h2>
                <button
                  onClick={() => setShowOverview(false)}
                  className="rounded-full bg-zinc-100 p-2 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                {Object.entries(slidesBySource).map(([slug, sourceSlides]) => {
                  const doc = DOCS.find((d) => d.slug === slug);
                  return (
                    <div key={slug}>
                      <h3 className="mb-3 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                        {doc?.title || slug}
                      </h3>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                        {sourceSlides.map((s) => {
                          const slideIdx = slides.findIndex((sl) => sl === s);
                          const isActive = slideIdx === idx;
                          return (
                            <button
                              key={slideIdx}
                              onClick={() => go(slideIdx)}
                              className={`rounded-lg border p-3 text-left transition-all ${
                                isActive
                                  ? "border-violet-500 bg-violet-500/10 ring-2 ring-violet-500/20"
                                  : "border-zinc-200 hover:border-violet-500/50 dark:border-zinc-700"
                              }`}
                            >
                              <div className="mb-1 text-[10px] font-medium text-zinc-400">
                                Slide {slideIdx + 1}
                              </div>
                              <div className="line-clamp-2 text-xs font-medium text-zinc-900 dark:text-white">
                                {s.title}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Example Modal */}
      <AnimatePresence>
        {selectedExample && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={closeModal}
            />
            <motion.div
              className={`relative max-h-[85vh] w-full overflow-auto rounded-3xl border border-zinc-200/50 bg-white p-6 shadow-2xl dark:border-zinc-700/50 dark:bg-zinc-900 lg:p-8 ${showInteractiveDemo ? "max-w-5xl" : "max-w-3xl"}`}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute right-4 top-4 z-10 rounded-full bg-zinc-100 p-2 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Tab switcher when interactive demo is available */}
              {InteractiveDemoComponent && (
                <div className="mb-6 flex gap-2">
                  <button
                    onClick={() => setShowInteractiveDemo(false)}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                      !showInteractiveDemo
                        ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg"
                        : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                    }`}
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                    Details
                  </button>
                  <button
                    onClick={() => setShowInteractiveDemo(true)}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                      showInteractiveDemo
                        ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg"
                        : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                    }`}
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 010 1.972l-11.54 6.347a1.125 1.125 0 01-1.667-.986V5.653z" />
                    </svg>
                    Try Interactive Demo
                  </button>
                </div>
              )}

              {/* Content based on selected tab */}
              {showInteractiveDemo && InteractiveDemoComponent ? (
                <div className="mt-4">
                  <InteractiveDemoComponent />
                </div>
              ) : (
                <>
                  <h2 className={`pr-10 text-2xl font-bold text-zinc-900 dark:text-white ${InteractiveDemoComponent ? "" : "mt-0"}`}>
                    {selectedExample.title}
                  </h2>

                  {selectedExample.whyItMatters && (
                    <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
                      {selectedExample.whyItMatters}
                    </p>
                  )}

                  {selectedExample.steps?.length ? (
                    <div className="mt-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Steps</h3>
                      <ul className="mt-3 space-y-2">
                        {selectedExample.steps.map((step, i) => (
                          <li key={i} className="flex gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-xs font-bold text-violet-600">
                              {i + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {selectedExample.code && (
                    <div className="mt-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Code</h3>
                      <div className="mt-3">
                        <CodeBlock language={selectedExample.code.language} value={selectedExample.code.value} />
                      </div>
                    </div>
                  )}

                  {selectedExample.video && (
                    <div className="mt-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Video</h3>
                      <div className="mt-3 overflow-hidden rounded-xl border border-zinc-700/50 bg-zinc-900">
                        <video
                          src={selectedExample.video.src}
                          autoPlay
                          loop
                          muted
                          playsInline
                          controls
                          className="w-full"
                        />
                        {selectedExample.video.caption && (
                          <div className="border-t border-zinc-700/50 bg-zinc-800/50 px-4 py-2 text-sm text-zinc-400">
                            {selectedExample.video.caption}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Prompt to try interactive demo if available */}
                  {InteractiveDemoComponent && (
                    <div className="mt-6 rounded-xl border border-violet-500/20 bg-gradient-to-r from-indigo-500/5 to-violet-500/5 p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500">
                          <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 010 1.972l-11.54 6.347a1.125 1.125 0 01-1.667-.986V5.653z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-zinc-900 dark:text-white">Want to try it yourself?</p>
                          <p className="text-sm text-zinc-500">Click "Try Interactive Demo" above to experiment with this feature.</p>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
