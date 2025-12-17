"use client";

import { motion } from "framer-motion";
import { DOCS, SOURCES } from "@/content/docs";
import { useMounted } from "@/lib/use-mounted";

type Row = { label: string; href: string; note?: string };

const CURSOR: Row[] = [
  { label: "Cursor 2.0 changelog", href: SOURCES.cursor.changelog20 },
  { label: "Cursor 2.2 changelog", href: SOURCES.cursor.changelog22 },
  { label: "Browser docs", href: SOURCES.cursor.docsBrowser },
  { label: "Rules docs", href: SOURCES.cursor.docsRules },
  { label: "Parallel Agents docs", href: SOURCES.cursor.docsWorktrees },
  { label: "CLI docs — Using Agent in CLI", href: SOURCES.cursor.docsCliUsing },
  { label: "CLI docs — Headless CLI", href: SOURCES.cursor.docsCliHeadless },
  { label: "Blog — Debug Mode", href: SOURCES.cursor.blogDebugMode },
  {
    label: "Blog — Browser visual editor",
    href: SOURCES.cursor.blogBrowserVisualEditor,
  },
];

const ECOSYSTEM: Row[] = [
  { label: "React Grab (GitHub)", href: SOURCES.reactGrab.repo },
  { label: "Claude Code (official)", href: SOURCES.claude.claudeCode },
];

const CROSS_TEAM: Row[] = [
  { label: "NotebookLM", href: SOURCES.notebooklm.home },
  { label: "Google Opal", href: SOURCES.googleOpal.landing },
];

function SourceList({ title, rows, icon, mounted }: { title: string; rows: Row[]; icon: React.ReactNode; mounted: boolean }) {
  return (
    <motion.section
      className="group overflow-hidden rounded-2xl border border-zinc-200/50 bg-white/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-violet-500/30 dark:border-zinc-800/50 dark:bg-zinc-900/50"
      whileHover={mounted ? {
        y: -2,
        boxShadow: "0 12px 40px rgba(139, 92, 246, 0.08)",
      } : undefined}
    >
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/20 to-violet-500/20 text-violet-600 dark:text-violet-400">
          {icon}
        </div>
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">{title}</h2>
      </div>
      <ul className="mt-4 space-y-2">
        {rows.map((r) => (
          <li
            key={r.href}
            className="flex items-start gap-2 text-sm"
          >
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-500" />
            <div>
              <a
                className="animated-underline font-medium text-zinc-700 dark:text-zinc-300"
                href={r.href}
                target="_blank"
                rel="noreferrer"
              >
                {r.label}
              </a>
              {r.note ? (
                <span className="text-zinc-500 dark:text-zinc-400"> — {r.note}</span>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}

export default function ReferencesPage() {
  const mounted = useMounted();

  return (
    <div className="space-y-10">
      <header className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-purple-500/10 px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">
            Reference
          </span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
          <span className="gradient-text">Sources</span>
        </h1>
        <p className="max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
          These are the primary links referenced throughout the docs and deck.
          Each page also includes its own "Primary sources" list.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <SourceList
          title="Cursor"
          rows={CURSOR}
          mounted={mounted}
          icon={
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243l-1.59-1.59" />
            </svg>
          }
        />
        <SourceList
          title="Ecosystem"
          rows={ECOSYSTEM}
          mounted={mounted}
          icon={
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          }
        />
      </div>

      <SourceList
        title="Other tools I use"
        rows={CROSS_TEAM}
        mounted={mounted}
        icon={
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
          </svg>
        }
      />

      <section className="overflow-hidden rounded-2xl border border-zinc-200/50 bg-white/50 p-6 backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-900/50">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/20 to-violet-500/20 text-violet-600 dark:text-violet-400">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          </div>
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">Pages in this deck</h2>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {DOCS.map((d, i) => (
            <motion.a
              key={d.slug}
              href={`/docs/${d.slug}`}
              className="group flex items-center gap-2 rounded-lg border border-zinc-200/50 bg-zinc-50/50 p-3 text-sm transition-all duration-300 hover:border-violet-500/30 hover:bg-violet-500/5 dark:border-zinc-800/50 dark:bg-zinc-800/50 dark:hover:border-violet-500/30 dark:hover:bg-violet-500/10"
              whileHover={mounted ? { x: 4 } : undefined}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-gradient-to-br from-indigo-500/20 to-violet-500/20 text-[10px] font-bold text-violet-600 dark:text-violet-400">
                {i + 1}
              </span>
              <span className="truncate font-medium text-zinc-700 group-hover:text-zinc-900 dark:text-zinc-300 dark:group-hover:text-white">
                {d.title}
              </span>
            </motion.a>
          ))}
        </div>
      </section>
    </div>
  );
}
