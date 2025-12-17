"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { NAV_GROUPS } from "@/content/docs";
import { EXAMPLE_NAV } from "@/content/examples";
import { useMounted } from "@/lib/use-mounted";

function isDocActive(pathname: string, slug: string) {
  return pathname === `/docs/${slug}` || (slug === "intro" && pathname === "/");
}

function isExampleActive(pathname: string, slug: string) {
  return pathname === `/examples/${slug}`;
}

export function SidebarNav() {
  const pathname = usePathname();
  const mounted = useMounted();

  return (
    <div className="flex h-dvh flex-col">
      {/* Header */}
      <div className="border-b border-zinc-200/50 px-5 py-5 dark:border-zinc-800/50">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-base font-semibold tracking-tight">
              <span className="gradient-text">Pubx Agentic</span>
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              Doc + deck
            </div>
          </div>
          <Link
            href="/deck"
            className="group relative overflow-hidden rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 opacity-90" />
            <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-50" />
            <span className="relative text-white">Deck</span>
          </Link>
        </div>
      </div>

      {/* Navigation */}
      <nav className="min-h-0 flex-1 overflow-auto px-3 py-4">
        <div>
          {/* Doc pages */}
          {NAV_GROUPS.map((g) => (
            <div key={g.group} className="mb-6">
              <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                {g.group}
              </div>
              <div className="space-y-1">
                {g.pages.map((p) => {
                  const active = isDocActive(pathname, p.slug);
                  return (
                    <Link
                      key={p.slug}
                      href={`/docs/${p.slug}`}
                      className="relative block"
                    >
                      <motion.div
                        className={[
                          "relative rounded-lg px-3 py-2 text-sm transition-colors duration-200",
                          active
                            ? "text-zinc-900 dark:text-white"
                            : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white",
                        ].join(" ")}
                        whileHover={mounted ? { x: 4 } : undefined}
                        transition={{ duration: 0.2 }}
                      >
                        {/* Active background */}
                        {active && (
                          <motion.div
                            layoutId="activeNav"
                            className="absolute inset-0 rounded-lg bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:via-violet-500/20 dark:to-purple-500/20"
                            style={{
                              boxShadow: "inset 0 0 0 1px rgba(139, 92, 246, 0.2)",
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 350,
                              damping: 30,
                            }}
                          />
                        )}
                        {/* Active indicator bar */}
                        {active && (
                          <motion.div
                            layoutId="activeIndicator"
                            className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-indigo-500 via-violet-500 to-purple-500"
                            transition={{
                              type: "spring",
                              stiffness: 350,
                              damping: 30,
                            }}
                          />
                        )}
                        <span className="relative z-10">{p.title}</span>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Divider */}
          <div className="my-4 h-px bg-gradient-to-r from-transparent via-zinc-200 to-transparent dark:via-zinc-800" />

          {/* Examples */}
          <div className="mb-2 flex items-center gap-2 px-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Examples
            </span>
            <span className="rounded-full bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-purple-500/10 px-1.5 py-0.5 text-[10px] font-medium text-violet-600 dark:text-violet-400">
              New
            </span>
          </div>
          <Link href="/examples" className="relative block mb-2">
            <motion.div
              className={[
                "relative rounded-lg px-3 py-2 text-sm transition-colors duration-200",
                pathname === "/examples"
                  ? "text-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white",
              ].join(" ")}
              whileHover={mounted ? { x: 4 } : undefined}
              transition={{ duration: 0.2 }}
            >
              {pathname === "/examples" && (
                <>
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:via-violet-500/20 dark:to-purple-500/20"
                    style={{
                      boxShadow: "inset 0 0 0 1px rgba(139, 92, 246, 0.2)",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-indigo-500 via-violet-500 to-purple-500"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                </>
              )}
              <span className="relative z-10 flex items-center gap-2">
                <svg className="h-4 w-4 text-violet-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
                </svg>
                All Examples
              </span>
            </motion.div>
          </Link>

          {EXAMPLE_NAV.map((g) => (
            <div key={g.group} className="mb-4">
              <div className="mb-1 px-3 text-[10px] font-medium text-zinc-400 dark:text-zinc-500">
                {g.group}
              </div>
              <div className="space-y-0.5">
                {g.pages.map((p) => {
                  const active = isExampleActive(pathname, p.slug);
                  return (
                    <Link
                      key={p.slug}
                      href={`/examples/${p.slug}`}
                      className="relative block"
                    >
                      <motion.div
                        className={[
                          "relative rounded-lg px-3 py-1.5 text-sm transition-colors duration-200",
                          active
                            ? "text-zinc-900 dark:text-white"
                            : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white",
                        ].join(" ")}
                        whileHover={mounted ? { x: 4 } : undefined}
                        transition={{ duration: 0.2 }}
                      >
                        {active && (
                          <>
                            <motion.div
                              layoutId="activeNav"
                              className="absolute inset-0 rounded-lg bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:via-violet-500/20 dark:to-purple-500/20"
                              style={{
                                boxShadow: "inset 0 0 0 1px rgba(139, 92, 246, 0.2)",
                              }}
                              transition={{
                                type: "spring",
                                stiffness: 350,
                                damping: 30,
                              }}
                            />
                            <motion.div
                              layoutId="activeIndicator"
                              className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-indigo-500 via-violet-500 to-purple-500"
                              transition={{
                                type: "spring",
                                stiffness: 350,
                                damping: 30,
                              }}
                            />
                          </>
                        )}
                        <span className="relative z-10 truncate">{p.title}</span>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>

      {/* Footer tip */}
      <div className="border-t border-zinc-200/50 px-5 py-4 dark:border-zinc-800/50">
        <div className="flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
          <span className="flex h-5 w-5 items-center justify-center rounded bg-zinc-100 font-mono text-[10px] dark:bg-zinc-800">
            /
          </span>
          <span>Press for deck mode</span>
        </div>
      </div>
    </div>
  );
}
