"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useMounted } from "@/lib/use-mounted";

export function TopBar() {
  const pathname = usePathname();
  const inDeck = pathname?.startsWith("/deck");
  const mounted = useMounted();

  const navItems = [
    { href: "/docs/intro", label: "Docs", isActive: pathname?.startsWith("/docs") && !pathname?.includes("references") },
    { href: "/deck", label: "Deck", isActive: inDeck },
    { href: "/docs/references", label: "Sources", isActive: pathname?.includes("references") },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200/50 bg-white/60 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-950/60">
      {/* Gradient accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3 lg:px-12">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-6 items-center rounded-full bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-purple-500/10 px-3 text-xs font-medium text-zinc-700 dark:text-zinc-300">
              {inDeck ? (
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-pulse" />
                  Deck mode
                </span>
              ) : (
                "Documentation"
              )}
            </div>
          </div>
          <div className="hidden text-xs text-zinc-500 dark:text-zinc-400 sm:block">
            Agentic development workflows
          </div>
        </div>

        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative px-3 py-1.5"
            >
              <motion.span
                className={[
                  "relative z-10 text-xs font-medium transition-colors duration-200",
                  item.isActive
                    ? "text-zinc-900 dark:text-white"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white",
                ].join(" ")}
                whileHover={mounted ? { scale: 1.02 } : undefined}
                whileTap={mounted ? { scale: 0.98 } : undefined}
              >
                {item.label}
              </motion.span>
              {item.isActive && (
                <motion.div
                  layoutId="topNavIndicator"
                  className="absolute inset-0 rounded-lg bg-zinc-100 dark:bg-zinc-800"
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 30,
                  }}
                />
              )}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
