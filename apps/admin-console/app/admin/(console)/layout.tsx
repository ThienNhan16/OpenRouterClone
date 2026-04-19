import type { ReactNode } from "react";

import { redirect } from "next/navigation";

import { AdminShell } from "@/components/admin-shell";
import { getAdminRole, hasAdminSession } from "@/lib/session";

type AdminConsoleLayoutProps = {
  children: ReactNode;
};

export default function AdminConsoleLayout({ children }: AdminConsoleLayoutProps) {
  if (!hasAdminSession()) {
    redirect("/admin/login");
  }

  return <AdminShell role={getAdminRole()}>{children}</AdminShell>;
}
