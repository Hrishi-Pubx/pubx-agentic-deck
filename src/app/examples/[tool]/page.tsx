"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { use } from "react";
import { CodeBlock } from "@/components/CodeBlock";
import { EXAMPLE_BY_SLUG, EXAMPLES, ExamplePage } from "@/content/examples";
import { useMounted } from "@/lib/use-mounted";
import {
  DebugModeDemo,
  VisualEditorDemo,
  WorktreesDemo,
  ReactGrabDemo,
  CursorCLIDemo,
  ClaudeCodeDemo,
} from "@/components/examples";

type Params = { tool: string };

const DEMO_COMPONENTS: Record<string, React.ComponentType> = {
  worktrees: WorktreesDemo,
  "visual-editor": VisualEditorDemo,
  "debug-mode": DebugModeDemo,
  "react-grab": ReactGrabDemo,
  "cursor-cli": CursorCLIDemo,
  "claude-code": ClaudeCodeDemo,
};

const ICONS: Record<ExamplePage["icon"], React.ReactNode> = {
  worktrees: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
  ),
  browser: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
    </svg>
  ),
  debug: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75c1.148 0 2.278.08 3.383.237 1.037.146 1.866.966 1.866 2.013 0 3.728-2.35 6.75-5.25 6.75S6.75 18.728 6.75 15c0-1.046.83-1.867 1.866-2.013A24.204 24.204 0 0112 12.75zm0 0c2.883 0 5.647.508 8.207 1.44a23.91 23.91 0 01-1.152 6.06M12 12.75c-2.883 0-5.647.508-8.208 1.44.125 2.104.52 4.136 1.153 6.06M12 12.75a2.25 2.25 0 002.248-2.354M12 12.75a2.25 2.25 0 01-2.248-2.354M12 8.25c.995 0 1.971-.08 2.922-.236.403-.066.74-.358.795-.762a3.778 3.778 0 00-.399-2.25M12 8.25c-.995 0-1.97-.08-2.922-.236-.402-.066-.74-.358-.795-.762a3.734 3.734 0 01.4-2.253M12 8.25a2.25 2.25 0 00-2.248 2.146M12 8.25a2.25 2.25 0 012.248 2.146M8.683 5a6.032 6.032 0 01-1.155-1.002c.07-.63.27-1.222.574-1.747m.581 2.749A3.75 3.75 0 0115.318 5m0 0c.427-.283.815-.62 1.155-.999a4.471 4.471 0 00-.575-1.752M4.921 6a24.048 24.048 0 00-.392 3.314c1.668.546 3.416.914 5.223 1.082M19.08 6c.205 1.08.337 2.187.392 3.314a23.882 23.882 0 01-5.223 1.082" />
    </svg>
  ),
  grab: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.05 4.575a1.575 1.575 0 10-3.15 0v3m3.15-3v-1.5a1.575 1.575 0 013.15 0v1.5m-3.15 0l.075 5.925m3.075.75V4.575m0 0a1.575 1.575 0 013.15 0V15M6.9 7.575a1.575 1.575 0 10-3.15 0v8.175a6.75 6.75 0 006.75 6.75h2.018a5.25 5.25 0 003.712-1.538l1.732-1.732a5.25 5.25 0 001.538-3.712l.003-2.024a.668.668 0 01.198-.471 1.575 1.575 0 10-2.228-2.228 3.818 3.818 0 00-1.12 2.687M6.9 7.575V12m6.27 4.318A4.49 4.49 0 0116.35 15" />
    </svg>
  ),
  cli: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
    </svg>
  ),
  claude: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  ),
};

function getPrevNextExamples(slug: string) {
  const idx = EXAMPLES.findIndex((e) => e.slug === slug);
  return {
    prev: idx > 0 ? EXAMPLES[idx - 1] : null,
    next: idx < EXAMPLES.length - 1 ? EXAMPLES[idx + 1] : null,
  };
}

export default function ExamplePageRoute({
  params,
}: {
  params: Promise<Params>;
}) {
  const { tool } = use(params);
  const example = EXAMPLE_BY_SLUG[tool];
  const mounted = useMounted();
  const DemoComponent = DEMO_COMPONENTS[tool];

  if (!example) notFound();

  const { prev, next } = getPrevNextExamples(tool);

  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-purple-500/10 px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">
            {example.tool}
          </span>
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
            {example.demos.length} demos
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 text-violet-600 dark:text-violet-400">
            {ICONS[example.icon]}
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
              <span className="gradient-text">{example.title}</span>
            </h1>
            <p className="mt-1 text-base text-zinc-500 dark:text-zinc-400">
              {example.tagline}
            </p>
          </div>
        </div>

        <p className="max-w-3xl text-pretty text-base leading-7 text-zinc-600 dark:text-zinc-400">
          {example.description}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/examples"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200/50 bg-white/50 px-4 py-2 text-sm font-medium text-zinc-700 backdrop-blur-sm transition-all hover:bg-zinc-50 dark:border-zinc-800/50 dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:bg-zinc-800/50"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            All Examples
          </Link>
        </div>
      </header>

      {/* Interactive Demo */}
      {DemoComponent && (
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-violet-500/20 to-transparent" />
            <h2 className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-500 text-xs text-white">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                </svg>
              </span>
              Interactive Demo
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-violet-500/20 to-transparent" />
          </div>
          <div className="rounded-2xl border-2 border-violet-500/30 bg-gradient-to-br from-violet-500/5 via-transparent to-indigo-500/5 p-6">
            <DemoComponent />
          </div>
        </section>
      )}

      {/* Documentation */}
      <div className="space-y-8">
        {example.demos.map((demo, demoIndex) => (
          <motion.section
            key={demo.title}
            className="group relative overflow-hidden rounded-2xl border border-zinc-200/50 bg-white/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-violet-500/30 dark:border-zinc-800/50 dark:bg-zinc-900/50"
            initial={mounted ? { opacity: 0, y: 20 } : false}
            animate={mounted ? { opacity: 1, y: 0 } : false}
            transition={{ delay: demoIndex * 0.1 }}
          >
            {/* Hover gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-indigo-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative space-y-4">
              {/* Demo header */}
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/20 to-violet-500/20">
                  <span className="text-sm font-bold text-violet-600 dark:text-violet-400">
                    {demoIndex + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                    {demo.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    {demo.description}
                  </p>
                </div>
              </div>

              {/* Video */}
              {demo.video && (
                <div className="pt-2">
                  <div className="overflow-hidden rounded-xl border border-zinc-200/50 bg-zinc-900 dark:border-zinc-700/50">
                    <video
                      src={demo.video.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full"
                    />
                    {demo.video.caption && (
                      <div className="border-t border-zinc-700/50 bg-zinc-800/50 px-3 py-2 text-xs text-zinc-400">
                        {demo.video.caption}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Steps */}
              {demo.steps && demo.steps.length > 0 && (
                <ul className="space-y-2 pl-11">
                  {demo.steps.map((step, i) => (
                    <li
                      key={i}
                      className="relative text-sm text-zinc-600 dark:text-zinc-400"
                    >
                      <span className="absolute -left-4 top-2 h-1.5 w-1.5 rounded-full bg-violet-500/50" />
                      {step}
                    </li>
                  ))}
                </ul>
              )}

              {/* Code */}
              {demo.code && (
                <div className="pt-2">
                  <CodeBlock
                    language={demo.code.language}
                    value={demo.code.value}
                  />
                </div>
              )}

              {/* Tips */}
              {demo.tips && demo.tips.length > 0 && (
                <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-amber-600 dark:text-amber-400">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
                      />
                    </svg>
                    Tips
                  </div>
                  <ul className="mt-2 space-y-1">
                    {demo.tips.map((tip, i) => (
                      <li
                        key={i}
                        className="text-sm text-amber-700 dark:text-amber-300"
                      >
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.section>
        ))}
      </div>

      {/* Try it yourself */}
      {example.tryItYourself && (
        <section className="overflow-hidden rounded-2xl border-2 border-violet-500/30 bg-gradient-to-br from-violet-500/5 via-transparent to-indigo-500/5 p-6">
          <div className="flex items-center gap-2">
            <svg
              className="h-5 w-5 text-violet-500"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"
              />
            </svg>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
              {example.tryItYourself.title}
            </h2>
          </div>

          <ol className="mt-4 space-y-2">
            {example.tryItYourself.instructions.map((instruction, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-xs font-bold text-violet-600 dark:text-violet-400">
                  {i + 1}
                </span>
                <span className="text-zinc-600 dark:text-zinc-400">
                  {instruction}
                </span>
              </li>
            ))}
          </ol>

          {example.tryItYourself.code && (
            <div className="mt-4">
              <CodeBlock
                language={example.tryItYourself.code.language}
                value={example.tryItYourself.code.value}
              />
            </div>
          )}
        </section>
      )}

      {/* Resources */}
      <section className="overflow-hidden rounded-2xl border border-zinc-200/50 bg-white/50 p-6 backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-900/50">
        <div className="flex items-center gap-2">
          <svg
            className="h-5 w-5 text-violet-500"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
            />
          </svg>
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">
            Resources
          </h2>
        </div>
        <ul className="mt-4 space-y-2">
          {example.resources.map((resource) => (
            <li key={resource.href} className="flex items-start gap-2 text-sm">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-500" />
              <a
                className="animated-underline font-medium text-zinc-700 dark:text-zinc-300"
                href={resource.href}
                target="_blank"
                rel="noreferrer"
              >
                {resource.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Navigation */}
      <nav className="flex items-center justify-between gap-4 pt-4">
        {prev ? (
          <Link
            href={`/examples/${prev.slug}`}
            className="group flex-1 rounded-xl border border-zinc-200/50 bg-white/50 p-4 backdrop-blur-sm transition-all duration-300 hover:border-violet-500/30 hover:shadow-lg dark:border-zinc-800/50 dark:bg-zinc-900/50"
          >
            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <svg
                className="h-4 w-4 transition-transform group-hover:-translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                />
              </svg>
              Previous
            </div>
            <div className="mt-1 font-semibold text-zinc-900 dark:text-white">
              {prev.title}
            </div>
          </Link>
        ) : (
          <div className="flex-1" />
        )}

        {next ? (
          <Link
            href={`/examples/${next.slug}`}
            className="group flex-1 rounded-xl border border-zinc-200/50 bg-white/50 p-4 text-right backdrop-blur-sm transition-all duration-300 hover:border-violet-500/30 hover:shadow-lg dark:border-zinc-800/50 dark:bg-zinc-900/50"
          >
            <div className="flex items-center justify-end gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              Next
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </div>
            <div className="mt-1 font-semibold text-zinc-900 dark:text-white">
              {next.title}
            </div>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
      </nav>
    </div>
  );
}
