"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { use } from "react";
import { CodeBlock } from "@/components/CodeBlock";
import {
  DOC_BY_SLUG,
  getPrevNextSlugs,
  renderInlineCode,
} from "@/content/docs";
import { useMounted } from "@/lib/use-mounted";

type Params = { slug: string };

export default function DocPageRoute({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = use(params);
  const page = DOC_BY_SLUG[slug];
  const mounted = useMounted();

  if (!page) notFound();

  const { prev, next } = getPrevNextSlugs(slug);

  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-purple-500/10 px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">
            {page.group}
          </span>
          {page.talkMinutes ? (
            <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
              ~{page.talkMinutes} min
            </span>
          ) : null}
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
            2+ examples
          </span>
        </div>

        <h1 className="text-balance text-3xl font-bold tracking-tight lg:text-4xl">
          <span className="gradient-text">{page.title}</span>
        </h1>

        <p className="max-w-3xl text-pretty text-base leading-7 text-zinc-600 dark:text-zinc-400">
          {page.summary}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href={`/deck?doc=${slug}`}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg px-4 py-2 text-sm font-medium transition-all"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 opacity-90" />
            <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-40" />
            <span className="relative text-white">Present this topic</span>
            <svg
              className="relative h-4 w-4 text-white/80"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
            </svg>
          </Link>
          <Link
            href="/docs/references"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200/50 bg-white/50 px-4 py-2 text-sm font-medium text-zinc-700 backdrop-blur-sm transition-all hover:bg-zinc-50 dark:border-zinc-800/50 dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:bg-zinc-800/50"
          >
            View sources
            <svg
              className="h-4 w-4 opacity-50"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </Link>
        </div>
      </header>

      {/* Sections */}
      <div className="space-y-12">
        {page.sections.map((section) => (
          <section key={section.heading} className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-gradient-to-r from-violet-500/20 to-transparent" />
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">
                {section.heading}
              </h2>
              <div className="h-px flex-1 bg-gradient-to-l from-violet-500/20 to-transparent" />
            </div>

            <div className="space-y-3 text-base leading-7 text-zinc-600 dark:text-zinc-400">
              {section.body.map((p, i) => (
                <p key={i}>{renderInlineCode(p)}</p>
              ))}
            </div>

            {/* Example cards */}
            <div className="space-y-4">
              {section.examples.map((ex, exIndex) => (
                <motion.div
                  key={ex.title}
                  className="group relative overflow-hidden rounded-2xl border border-zinc-200/50 bg-white/50 p-5 backdrop-blur-sm transition-all duration-300 hover:border-violet-500/30 dark:border-zinc-800/50 dark:bg-zinc-900/50"
                  whileHover={mounted ? {
                    y: -2,
                    boxShadow: "0 12px 40px rgba(139, 92, 246, 0.1)",
                  } : undefined}
                >
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-indigo-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/20 to-violet-500/20">
                        <span className="text-xs font-bold text-violet-600 dark:text-violet-400">
                          {exIndex + 1}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                        {ex.title}
                      </div>
                    </div>

                    {ex.whyItMatters ? (
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        {ex.whyItMatters}
                      </p>
                    ) : null}

                    {ex.steps?.length ? (
                      <ul className="space-y-2 pl-9">
                        {ex.steps.map((s, i) => (
                          <li
                            key={i}
                            className="relative text-sm text-zinc-600 dark:text-zinc-400"
                          >
                            <span className="absolute -left-4 top-2 h-1.5 w-1.5 rounded-full bg-violet-500/50" />
                            {renderInlineCode(s)}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {ex.code ? (
                      <div className="pt-2">
                        <CodeBlock
                          language={ex.code.language}
                          value={ex.code.value}
                        />
                      </div>
                    ) : null}

                    {ex.video ? (
                      <div className="pt-3">
                        <div className="overflow-hidden rounded-xl border border-zinc-200/50 bg-zinc-900 dark:border-zinc-700/50">
                          <video
                            src={ex.video.src}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full"
                          />
                          {ex.video.caption ? (
                            <div className="border-t border-zinc-700/50 bg-zinc-800/50 px-3 py-2 text-xs text-zinc-400">
                              {ex.video.caption}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    ) : null}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Citations */}
      <section className="overflow-hidden rounded-2xl border border-zinc-200/50 bg-white/50 p-6 backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-900/50">
        <div className="flex items-center gap-2">
          <svg
            className="h-5 w-5 text-violet-500"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">
            Primary sources
          </h2>
        </div>
        <ul className="mt-4 space-y-2">
          {page.citations.map((c) => (
            <li key={c.href} className="flex items-start gap-2 text-sm">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-500" />
              <div>
                <a
                  className="animated-underline font-medium text-zinc-700 dark:text-zinc-300"
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {c.label}
                </a>
                {c.note ? (
                  <span className="text-zinc-500 dark:text-zinc-400">
                    {" "}
                    — {c.note}
                  </span>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Navigation */}
      <nav className="flex items-center justify-between gap-4 pt-4">
        {prev ? (
          <Link
            href={`/docs/${prev.slug}`}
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
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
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
            href={`/docs/${next.slug}`}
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
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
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
