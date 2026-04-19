"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

export type ToastTone = "success" | "error" | "info" | "warning";

export type Toast = {
  id: string;
  message: string;
  tone: ToastTone;
};

type ToastContextValue = {
  toasts: Toast[];
  addToast: (message: string, tone?: ToastTone) => void;
  removeToast: (id: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

const TONE_CLASSES: Record<ToastTone, string> = {
  success: "border-[color:var(--badge-success-fg)] bg-[color:var(--badge-success-bg)] text-[color:var(--badge-success-fg)]",
  error: "border-[color:var(--badge-error-fg)] bg-[color:var(--badge-error-bg)] text-[color:var(--badge-error-fg)]",
  info: "border-[color:var(--accent-500)] bg-[color:var(--accent-500)]/10 text-[color:var(--accent-500)]",
  warning: "border-[color:var(--badge-warning-fg)] bg-[color:var(--badge-warning-bg)] text-[color:var(--badge-warning-fg)]",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, tone: ToastTone = "info") => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      {/* Toast container */}
      {toasts.length > 0 ? (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`animate-in slide-in-from-bottom-2 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg ${TONE_CLASSES[toast.tone]}`}
              role="alert"
            >
              <div className="flex items-center justify-between gap-4">
                <span>{toast.message}</span>
                <button
                  aria-label="Dismiss"
                  className="opacity-60 transition hover:opacity-100"
                  onClick={() => removeToast(toast.id)}
                  type="button"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </ToastContext.Provider>
  );
}
