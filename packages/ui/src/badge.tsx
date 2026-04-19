import type { HTMLAttributes } from "react";

import { cn } from "@openroute/utils";

const badgeVariants = {
  neutral: "bg-[color:var(--badge-neutral-bg)] text-[color:var(--badge-neutral-fg)]",
  success: "bg-[color:var(--badge-success-bg)] text-[color:var(--badge-success-fg)]",
  warning: "bg-[color:var(--badge-warning-bg)] text-[color:var(--badge-warning-fg)]",
  danger: "bg-[color:var(--badge-danger-bg)] text-[color:var(--badge-danger-fg)]",
  info: "bg-[color:var(--badge-info-bg)] text-[color:var(--badge-info-fg)]"
} as const;

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: keyof typeof badgeVariants;
};

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]",
        badgeVariants[tone],
        className
      )}
      {...props}
    />
  );
}
