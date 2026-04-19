import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@openroute/utils";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  title?: string;
  description?: string;
  actions?: ReactNode;
};

export function Card({ title, description, actions, className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-[color:var(--border-soft)] bg-[color:var(--panel)] p-5 shadow-[0_20px_70px_-40px_rgba(15,23,42,0.35)] sm:p-6",
        className
      )}
      {...props}
    >
      {(title || description || actions) && (
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="space-y-1">
            {title ? <h3 className="text-lg font-semibold text-[color:var(--foreground)]">{title}</h3> : null}
            {description ? (
              <p className="max-w-2xl text-sm text-[color:var(--muted-foreground)]">{description}</p>
            ) : null}
          </div>
          {actions ? <div className="shrink-0">{actions}</div> : null}
        </div>
      )}
      {children}
    </div>
  );
}
