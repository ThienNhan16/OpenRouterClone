import type { TextareaHTMLAttributes } from "react";

import { cn } from "@openroute/utils";

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-[140px] w-full rounded-[24px] border border-[color:var(--border-strong)] bg-[color:var(--background-strong)] px-4 py-3 text-sm text-[color:var(--foreground)] outline-none transition placeholder:text-[color:var(--muted-foreground)] focus:border-[color:var(--accent-500)] focus:ring-2 focus:ring-[color:var(--accent-200)]",
        className
      )}
      {...props}
    />
  );
}
