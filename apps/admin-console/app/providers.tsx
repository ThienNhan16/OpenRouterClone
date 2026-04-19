"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { usePathname } from "next/navigation";

import { MockApiProvider } from "@/components/mock-api-provider";
import { trackPageView } from "@/lib/analytics";

type ProvidersProps = {
  children: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            refetchOnWindowFocus: false
          }
        }
      })
  );
  const pathname = usePathname();
  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  return (
    <MockApiProvider>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </MockApiProvider>
  );
}
