import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SidebarNav } from "@/components/SidebarNav";
import { TopBar } from "@/components/TopBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pubx Agentic Workflow",
  description:
    "Documentation and deck for Cursor-based agentic development workflows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {process.env.NODE_ENV === "development" && (
          <Script
            src="//unpkg.com/react-grab/dist/index.global.js"
            crossOrigin="anonymous"
            strategy="beforeInteractive"
          />
        )}
        {process.env.NODE_ENV === "development" && (
          <Script
            src="//unpkg.com/@react-grab/cursor/dist/client.global.js"
            strategy="lazyOnload"
          />
        )}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Background gradient layer */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[var(--background)]" />
          <div
            className="absolute inset-0 opacity-60"
            style={{ background: "var(--gradient-glow)" }}
          />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(139, 92, 246, 0.12), transparent)",
            }}
          />
          {/* Subtle grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(139, 92, 246, 0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(139, 92, 246, 0.5) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="min-h-dvh">
          <div className="flex min-h-dvh">
            {/* Sidebar */}
            <aside className="hidden w-[280px] shrink-0 lg:block">
              <div className="fixed top-0 left-0 h-dvh w-[280px] border-r border-zinc-200/50 bg-white/60 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-950/60">
                <SidebarNav />
              </div>
            </aside>

            {/* Main content */}
            <div className="flex min-w-0 flex-1 flex-col">
              <TopBar />
              <main className="min-w-0 flex-1">
                <div className="mx-auto w-full max-w-5xl px-6 py-10 lg:px-12">
                  {children}
                </div>
              </main>

              {/* Footer */}
              <footer className="border-t border-zinc-200/50 bg-white/30 backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-950/30">
                <div className="mx-auto max-w-5xl px-6 py-5 lg:px-12">
                  <div className="flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400">
                    <span>
                      Built for local delivery. Sources are linked inline.
                    </span>
                    <span className="hidden sm:inline">
                      <span className="gradient-text font-medium">
                        Pubx Agentic Workflow
                      </span>
                    </span>
                  </div>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
