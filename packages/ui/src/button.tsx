import type { ButtonHTMLAttributes } from "react";

import { cn } from "@openroute/utils";

const buttonVariants = {
  primary:
    "bg-[color:var(--accent-600)] text-white shadow-[0_16px_40px_-24px_rgba(79,70,229,0.5)] hover:bg-[color:var(--accent-700)]",
  secondary:
    "border border-[color:var(--border-strong)] bg-[color:var(--panel-muted)] text-[color:var(--foreground)] hover:bg-[color:var(--background-strong)]",
  ghost: "text-[color:var(--foreground)] hover:bg-[color:var(--panel-muted)]",
  danger: "bg-[color:var(--danger-500)] text-white hover:bg-[color:var(--danger-600)]"
} as const;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof buttonVariants;
};

export function Button({ className, variant = "primary", type = "button", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-400)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
        buttonVariants[variant],
        className
      )}
      type={type}
      {...props}
    />
  );
}
