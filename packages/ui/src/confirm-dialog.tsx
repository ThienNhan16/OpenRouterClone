"use client";

import type { ReactNode } from "react";
import { useEffect, useId, useRef } from "react";

import { cn } from "@openroute/utils";

import { Button } from "./button";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "primary" | "danger";
  isPending?: boolean;
  children?: ReactNode;
  onConfirm: () => void | Promise<void>;
  onCancel: () => void;
};

function getFocusableElements(container: HTMLElement | null) {
  if (!container) {
    return [] as HTMLElement[];
  }

  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  );
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "danger",
  isPending = false,
  children,
  onConfirm,
  onCancel
}: ConfirmDialogProps) {
  const titleId = useId();
  const descriptionId = useId();
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusableElements = getFocusableElements(panelRef.current);
    focusableElements[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !isPending) {
        event.preventDefault();
        onCancel();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const items = getFocusableElements(panelRef.current);
      if (!items.length) {
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }

      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocused?.focus();
    };
  }, [isPending, onCancel, open]);

  if (!open) {
    return null;
  }

  return (
    <div
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      aria-modal="true"
      className="fixed inset-0 z-[80] grid place-items-center bg-slate-950/48 p-4 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (!isPending && event.target === event.currentTarget) {
          onCancel();
        }
      }}
      role="dialog"
    >
      <div
        ref={panelRef}
        className={cn(
          "w-full max-w-lg rounded-[32px] border border-[color:var(--border-soft)] bg-[color:var(--panel)] p-5 shadow-[0_28px_80px_-36px_rgba(15,23,42,0.55)] sm:p-6"
        )}
      >
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[color:var(--muted-foreground)]">
            Confirmation required
          </p>
          <h2 className="text-2xl font-semibold text-[color:var(--foreground)]" id={titleId}>
            {title}
          </h2>
          <p className="text-sm leading-7 text-[color:var(--muted-foreground)]" id={descriptionId}>
            {description}
          </p>
        </div>

        {children ? <div className="mt-5 rounded-[24px] bg-[color:var(--panel-muted)] p-4 text-sm">{children}</div> : null}

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button disabled={isPending} onClick={onCancel} variant="secondary">
            {cancelLabel}
          </Button>
          <Button disabled={isPending} onClick={() => void onConfirm()} variant={tone === "danger" ? "danger" : "primary"}>
            {isPending ? "Working..." : confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
