import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminContentPage() {
  assertAdminAccess("content");
  return <AdminWorkspaceScreen page="content" />;
}
