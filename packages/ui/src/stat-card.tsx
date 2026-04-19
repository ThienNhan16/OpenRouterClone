import type { ReactNode } from "react";

import { cn } from "@openroute/utils";

type StatCardProps = {
  label: string;
  value: string;
  trend?: string;
  icon?: ReactNode;
  className?: string;
};

export function StatCard({ label, value, trend, icon, className }: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-[26px] border border-[color:var(--border-soft)] bg-[color:var(--background-strong)] p-5",
        className
      )}
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted-foreground)]">{label}</p>
        {icon ? <div className="text-[color:var(--accent-700)]">{icon}</div> : null}
      </div>
      <div className="space-y-2">
        <p className="text-3xl font-semibold tracking-tight text-[color:var(--foreground)]">{value}</p>
        {trend ? <p className="text-sm text-[color:var(--muted-foreground)]">{trend}</p> : null}
      </div>
    </div>
  );
}
