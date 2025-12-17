"use client";

import { motion } from "framer-motion";
import { CopyButton } from "@/components/CopyButton";
import { useMounted } from "@/lib/use-mounted";

type Props = {
  language: string;
  value: string;
};

const languageColors: Record<string, string> = {
  bash: "from-emerald-500 to-teal-500",
  ts: "from-blue-500 to-indigo-500",
  tsx: "from-blue-500 to-violet-500",
  json: "from-amber-500 to-orange-500",
  md: "from-zinc-500 to-zinc-600",
  html: "from-rose-500 to-pink-500",
  text: "from-zinc-400 to-zinc-500",
};

export function CodeBlock({ language, value }: Props) {
  const gradientClass = languageColors[language] || languageColors.text;
  const mounted = useMounted();

  return (
    <motion.div
      className="group relative overflow-hidden rounded-xl border border-zinc-200/50 bg-white/50 backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-900/50"
      whileHover={mounted ? {
        boxShadow: "0 8px 30px rgba(139, 92, 246, 0.08)",
      } : undefined}
    >
      {/* Gradient glow on hover */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-indigo-500/5" />
      </div>

      {/* Header */}
      <div className="relative flex items-center justify-between border-b border-zinc-200/50 bg-zinc-50/80 px-4 py-2.5 dark:border-zinc-800/50 dark:bg-zinc-800/50">
        {/* Language badge */}
        <div className="flex items-center gap-2">
          <div
            className={`h-2 w-2 rounded-full bg-gradient-to-r ${gradientClass}`}
          />
          <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            {language}
          </span>
        </div>

        <CopyButton value={value} />
      </div>

      {/* Code content */}
      <div className="relative">
        <pre className="overflow-auto p-4 text-sm leading-6">
          <code className="font-mono text-zinc-800 dark:text-zinc-200">
            {value}
          </code>
        </pre>

        {/* Fade gradient at bottom for long code */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-white/50 to-transparent dark:from-zinc-900/50" />
      </div>
    </motion.div>
  );
}
