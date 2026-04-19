"use client";

import { useState, type ReactNode } from "react";

import Link from "next/link";
import { Menu, X } from "lucide-react";

import { dashboardNav } from "@openroute/config";
import { CLIENT_ROLES, CLIENT_ROLE_LABELS, type ClientRole } from "@openroute/types";
import { Badge, Button } from "@openroute/ui";

import { clientLogoutAction, switchClientRoleAction } from "@/lib/auth-actions";

type DashboardShellProps = {
  children: ReactNode;
  role: ClientRole;
};

export function DashboardShell({ children, role }: DashboardShellProps) {
  const visibleNavItems = dashboardNav.filter((item) => !item.allowedRoles || item.allowedRoles.includes(role));
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="page-shell grid min-h-screen gap-4 pb-10 pt-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-6">
      {/* Mobile top bar */}
      <div className="flex items-center justify-between lg:hidden">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted-foreground)]">Workspace</p>
          <h1 className="text-lg font-semibold">Northbank Labs</h1>
        </div>
        <button
          aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
          className="rounded-lg border border-[color:var(--border-soft)] p-2 text-[color:var(--muted-foreground)] transition hover:bg-[color:var(--panel-muted)] hover:text-[color:var(--foreground)]"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          type="button"
        >
          {sidebarOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Sidebar — always visible on lg, toggle on mobile */}
      <aside className={`dashboard-shell h-fit rounded-[32px] border border-[color:var(--border-soft)] p-5 lg:sticky lg:top-6 ${sidebarOpen ? "block" : "hidden lg:block"}`}>
        <div className="space-y-4">
          <div className="hidden lg:block">
            <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted-foreground)]">Workspace</p>
            <h1 className="mt-2 text-2xl font-semibold">Northbank Labs</h1>
            <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">
              Mock-authenticated dashboard with routing, billing, and usage visibility.
            </p>
          </div>
          <Badge tone="success">Session active</Badge>
          <Badge tone="info">Role: {CLIENT_ROLE_LABELS[role]}</Badge>
        </div>

        <form action={switchClientRoleAction} className="mt-6 grid gap-3 rounded-[24px] border border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-4">
          <label className="grid gap-2 text-sm">
            <span>Role simulator</span>
            <select
              className="h-11 rounded-2xl border border-[color:var(--border-strong)] bg-[color:var(--background-strong)] px-4 text-sm text-[color:var(--foreground)]"
              defaultValue={role}
              name="role"
            >
              {CLIENT_ROLES.map((roleOption) => (
                <option key={roleOption} value={roleOption}>
                  {CLIENT_ROLE_LABELS[roleOption]}
                </option>
              ))}
            </select>
          </label>
          <Button type="submit" variant="secondary">
            Apply role
          </Button>
        </form>

        <nav aria-label="Workspace sections" className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
          {visibleNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-3 py-3 text-sm text-[color:var(--muted-foreground)] transition hover:bg-[color:var(--panel-muted)] hover:text-[color:var(--foreground)]"
              onClick={() => setSidebarOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 grid gap-3">
          <Link href="/">
            <Button className="w-full" variant="secondary">
              Back to marketing
            </Button>
          </Link>
          <form action={clientLogoutAction}>
            <Button className="w-full" variant="ghost" type="submit">
              Sign out
            </Button>
          </form>
        </div>
      </aside>

      <main className="space-y-6" id="main-content">
        {children}
      </main>
    </div>
  );
}
