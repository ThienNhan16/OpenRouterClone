import type { ReactNode } from "react";

import { MarketingShell } from "@/components/marketing/marketing-shell";
import { hasClientSession } from "@/lib/session";

type MarketingLayoutProps = {
  children: ReactNode;
};

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return <MarketingShell authenticated={hasClientSession()}>{children}</MarketingShell>;
}
