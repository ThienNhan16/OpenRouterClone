"use client";

import { useState, type ReactNode } from "react";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun, X } from "lucide-react";

import { marketingNav } from "@openroute/config";
import { Button } from "@openroute/ui";

import { trackAnalyticsEvent } from "@/lib/analytics";

type MarketingShellProps = {
  children: ReactNode;
  authenticated: boolean;
};

export function MarketingShell({ children, authenticated }: MarketingShellProps) {
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="pb-16">
      <header className="sticky top-0 z-30 border-b border-[color:var(--border-soft)] bg-[var(--panel)] backdrop-blur-xl">
        <div className="page-shell flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link className="flex items-center gap-2.5" href="/">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[color:var(--accent-600)] text-xs font-bold text-white">
                OR
              </div>
              <span className="text-base font-semibold text-[color:var(--foreground)]">OpenRoute</span>
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 text-sm lg:flex"
            >
              {marketingNav.map((item) => (
                <Link
                  key={item.href}
                  className="rounded-md px-3 py-1.5 text-[color:var(--muted-foreground)] transition hover:bg-[color:var(--panel-muted)] hover:text-[color:var(--foreground)]"
                  href={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              aria-label="Toggle theme"
              className="rounded-md p-2 text-[color:var(--muted-foreground)] transition hover:bg-[color:var(--panel-muted)] hover:text-[color:var(--foreground)]"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              type="button"
            >
              <Sun className="hidden size-4 dark:block" />
              <Moon className="block size-4 dark:hidden" />
            </button>
            <Link className="hidden sm:inline-flex" href={authenticated ? "/dashboard/overview" : "/login"}>
              <Button
                onClick={() =>
                  trackAnalyticsEvent("marketing_nav_secondary_clicked", {
                    destination: authenticated ? "/dashboard/overview" : "/login"
                  })
                }
                variant="ghost"
              >
                {authenticated ? "Dashboard" : "Log in"}
              </Button>
            </Link>
            <Link className="hidden sm:inline-flex" href={authenticated ? "/dashboard/playground" : "/signup"}>
              <Button
                onClick={() =>
                  trackAnalyticsEvent("marketing_nav_primary_clicked", {
                    destination: authenticated ? "/dashboard/playground" : "/signup"
                  })
                }
              >
                {authenticated ? "Open Playground" : "Get API Key"}
              </Button>
            </Link>
            {/* Mobile hamburger */}
            <button
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="rounded-md p-2 text-[color:var(--muted-foreground)] transition hover:bg-[color:var(--panel-muted)] hover:text-[color:var(--foreground)] lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[color:var(--border-soft)] bg-[var(--panel)] px-4 pb-6 pt-4 lg:hidden"
          >
            <div className="grid gap-1">
              {marketingNav.map((item) => (
                <Link
                  key={item.href}
                  className="rounded-lg px-3 py-2.5 text-sm text-[color:var(--muted-foreground)] transition hover:bg-[color:var(--panel-muted)] hover:text-[color:var(--foreground)]"
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-4 grid gap-2 border-t border-[color:var(--border-soft)] pt-4">
              <Link href={authenticated ? "/dashboard/overview" : "/login"} onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full" variant="ghost">
                  {authenticated ? "Dashboard" : "Log in"}
                </Button>
              </Link>
              <Link href={authenticated ? "/dashboard/playground" : "/signup"} onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full">
                  {authenticated ? "Open Playground" : "Get API Key"}
                </Button>
              </Link>
            </div>
          </nav>
        ) : null}
      </header>

      <main className="page-shell space-y-20 pt-10" id="main-content">
        {children}
      </main>

      <footer className="mt-24 border-t border-[color:var(--border-soft)]">
        <div className="page-shell grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <Link className="flex items-center gap-2.5" href="/">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[color:var(--accent-600)] text-xs font-bold text-white">
                OR
              </div>
              <span className="text-base font-semibold text-[color:var(--foreground)]">OpenRoute</span>
            </Link>
            <p className="text-sm text-[color:var(--muted-foreground)]">
              The unified interface for LLMs. Better prices,
              better uptime, no subscriptions.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-[color:var(--foreground)]">Product</p>
            <nav className="grid gap-2 text-sm text-[color:var(--muted-foreground)]">
              <Link className="transition hover:text-[color:var(--foreground)]" href="/chat">Chat</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/rankings">Rankings</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/apps">Apps</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/models">Models</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/providers">Providers</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/pricing">Pricing</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/enterprise">Enterprise</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/labs">Labs</Link>
            </nav>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-[color:var(--foreground)]">Company</p>
            <nav className="grid gap-2 text-sm text-[color:var(--muted-foreground)]">
              <Link className="transition hover:text-[color:var(--foreground)]" href="/about">About</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/announcements">Announcements</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/careers">
                Careers <span className="ml-1 text-xs text-[color:var(--badge-success-fg)]">Hiring</span>
              </Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/privacy">Privacy</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/terms">Terms of Service</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/support">Support</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/state-of-ai">State of AI</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/works-with-openroute">Works With OR</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/data">Data</Link>
            </nav>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-[color:var(--foreground)]">Developer</p>
            <nav className="grid gap-2 text-sm text-[color:var(--muted-foreground)]">
              <Link className="transition hover:text-[color:var(--foreground)]" href="/docs">Documentation</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/docs/getting-started/quickstart">API Reference</Link>
              <Link className="transition hover:text-[color:var(--foreground)]" href="/sdk">SDK</Link>
              <a className="transition hover:text-[color:var(--foreground)]" href="https://status.openroute.ai/" rel="noopener noreferrer" target="_blank">Status</a>
            </nav>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-[color:var(--foreground)]">Connect</p>
            <nav className="grid gap-2 text-sm text-[color:var(--muted-foreground)]">
              <a className="transition hover:text-[color:var(--foreground)]" href="https://discord.gg/openroute" rel="noopener noreferrer" target="_blank">Discord</a>
              <a className="transition hover:text-[color:var(--foreground)]" href="https://github.com/OpenRouteTeam" rel="noopener noreferrer" target="_blank">GitHub</a>
              <a className="transition hover:text-[color:var(--foreground)]" href="https://linkedin.com/company/openroute" rel="noopener noreferrer" target="_blank">LinkedIn</a>
              <a className="transition hover:text-[color:var(--foreground)]" href="https://twitter.com/openroute" rel="noopener noreferrer" target="_blank">X</a>
              <a className="transition hover:text-[color:var(--foreground)]" href="https://youtube.com/@OpenRouteAI" rel="noopener noreferrer" target="_blank">YouTube</a>
            </nav>
          </div>
        </div>

        <div className="page-shell border-t border-[color:var(--border-soft)] py-6">
          <p className="text-xs text-[color:var(--muted-foreground)]">
            OpenRoute &copy; {new Date().getFullYear()} OpenRoute, Inc
          </p>
        </div>
      </footer>
    </div>
  );
}
