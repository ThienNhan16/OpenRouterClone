import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminAnnouncementsPage() {
  assertAdminAccess("announcements");
  return <AdminWorkspaceScreen page="announcements" />;
}
