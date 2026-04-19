import { redirect } from "next/navigation";

import { hasAdminSession } from "@/lib/session";

export default function RootPage() {
  redirect(hasAdminSession() ? "/admin/overview" : "/admin/login");
}
