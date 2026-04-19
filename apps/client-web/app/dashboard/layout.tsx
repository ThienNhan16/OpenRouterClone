import type { ReactNode } from "react";

import { redirect } from "next/navigation";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { getClientRole, hasClientSession } from "@/lib/session";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  if (!hasClientSession()) {
    redirect("/login");
  }

  return <DashboardShell role={getClientRole()}>{children}</DashboardShell>;
}
