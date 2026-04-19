import type { InputHTMLAttributes } from "react";

import { cn } from "@openroute/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-2xl border border-[color:var(--border-strong)] bg-[color:var(--background-strong)] px-4 text-sm text-[color:var(--foreground)] outline-none transition placeholder:text-[color:var(--muted-foreground)] focus:border-[color:var(--accent-500)] focus:ring-2 focus:ring-[color:var(--accent-200)]",
        className
      )}
      {...props}
    />
  );
}
