import { redirect } from "next/navigation";

import { hasAdminSession } from "@/lib/session";

export default function AdminIndexPage() {
  redirect(hasAdminSession() ? "/admin/overview" : "/admin/login");
}
