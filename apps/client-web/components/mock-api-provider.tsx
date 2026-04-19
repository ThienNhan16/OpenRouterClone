"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";

type MockApiProviderProps = {
  children: ReactNode;
};

export function MockApiProvider({ children }: MockApiProviderProps) {
  const useMock = process.env.NEXT_PUBLIC_USE_MOCK !== "false";
  const [ready, setReady] = useState(!useMock);

  useEffect(() => {
    let active = true;

    if (!useMock) {
      setReady(true);
      return () => {
        active = false;
      };
    }

    import("@/mocks/browser")
      .then(({ worker }) =>
        worker.start({
          onUnhandledRequest: "bypass",
          serviceWorker: {
            url: "/mockServiceWorker.js"
          }
        })
      )
      .then(() => {
        if (active) {
          setReady(true);
        }
      });

    return () => {
      active = false;
    };
  }, [useMock]);

  if (!ready) {
    return (
      <div className="page-shell flex min-h-screen items-center justify-center text-sm text-[color:var(--muted-foreground)]">
        Starting mock API layer...
      </div>
    );
  }

  return <>{children}</>;
}
