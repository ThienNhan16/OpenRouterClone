import type { ReactNode } from "react";

import Link from "next/link";

import { adminNav } from "@openroute/config";
import { ADMIN_ROLES, ADMIN_ROLE_LABELS, type AdminRole } from "@openroute/types";
import { Badge, Button } from "@openroute/ui";

import { adminLogoutAction, switchAdminRoleAction } from "@/lib/auth-actions";

type AdminShellProps = {
  children: ReactNode;
  role: AdminRole;
};

export function AdminShell({ children, role }: AdminShellProps) {
  const visibleNavItems = adminNav.filter((item) => !item.allowedRoles || item.allowedRoles.includes(role));

  return (
    <div className="page-shell grid min-h-screen gap-4 pb-10 pt-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-6">
      <aside className="rounded-[32px] border border-[color:var(--border-soft)] bg-[rgba(10,18,30,0.9)] p-5 lg:sticky lg:top-6 lg:h-fit">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--muted-foreground)]">Admin console</p>
          <h1 className="mt-3 text-2xl font-semibold">OpenRoute Ops</h1>
          <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
            Internal portal for providers, pricing, request monitoring, and content operations.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Badge tone="danger">Noindex</Badge>
          <Badge tone="info">Role: {ADMIN_ROLE_LABELS[role]}</Badge>
        </div>

        <form action={switchAdminRoleAction} className="mt-6 grid gap-3 rounded-[24px] border border-[color:var(--border-soft)] bg-[color:var(--panel-muted)] p-4">
          <label className="grid gap-2 text-sm">
            <span>Role simulator</span>
            <select
              className="h-11 rounded-2xl border border-[color:var(--border-strong)] bg-[rgba(10,18,30,0.75)] px-4 text-sm text-white"
              defaultValue={role}
              name="role"
            >
              {ADMIN_ROLES.map((roleOption) => (
                <option key={roleOption} value={roleOption}>
                  {ADMIN_ROLE_LABELS[roleOption]}
                </option>
              ))}
            </select>
          </label>
          <Button type="submit" variant="secondary">
            Apply role
          </Button>
        </form>

        <nav aria-label="Admin sections" className="mt-8 grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
          {visibleNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-3 py-3 text-sm text-[color:var(--muted-foreground)] transition hover:bg-[color:var(--panel-muted)] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 grid gap-3">
          <form action={adminLogoutAction}>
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
