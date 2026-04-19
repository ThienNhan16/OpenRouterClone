"use client";

import type { ReactNode } from "react";

import { AlertTriangle, LoaderCircle } from "lucide-react";

import { Card } from "@openroute/ui";

type QueryStateProps = {
  isPending: boolean;
  isError: boolean;
  error?: unknown;
  children: ReactNode;
};

export function QueryState({ isPending, isError, error, children }: QueryStateProps) {
  if (isPending) {
    return (
      <Card className="min-h-[240px] space-y-4 bg-[color:var(--panel)] p-6">
        <div className="flex items-center gap-3 text-sm text-[color:var(--muted-foreground)]" role="status" aria-live="polite">
          <LoaderCircle className="size-4 animate-spin" />
          Loading admin workspace...
        </div>
        <div className="space-y-3 animate-pulse">
          <div className="h-4 w-3/4 rounded bg-[color:var(--panel-muted)]" />
          <div className="h-4 w-1/2 rounded bg-[color:var(--panel-muted)]" />
          <div className="grid grid-cols-3 gap-4 pt-2">
            <div className="h-20 rounded-xl bg-[color:var(--panel-muted)]" />
            <div className="h-20 rounded-xl bg-[color:var(--panel-muted)]" />
            <div className="h-20 rounded-xl bg-[color:var(--panel-muted)]" />
          </div>
          <div className="h-4 w-5/6 rounded bg-[color:var(--panel-muted)]" />
        </div>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="flex min-h-[240px] items-center justify-center">
        <div aria-live="assertive" className="flex max-w-md items-start gap-3 text-sm text-[color:var(--muted-foreground)]" role="alert">
          <AlertTriangle className="mt-0.5 size-4 text-[color:var(--danger-500)]" />
          <div>
            <p className="font-semibold text-[color:var(--foreground)]">Admin data failed to load.</p>
            <p className="mt-1">{error instanceof Error ? error.message : "Please retry when the service stabilizes."}</p>
          </div>
        </div>
      </Card>
    );
  }

  return <>{children}</>;
}
