import { AdminWorkspaceScreen } from "@/components/admin-workspace-screen";
import { assertAdminAccess } from "@/lib/session";

export default function AdminSettingsPage() {
  assertAdminAccess("settings");
  return <AdminWorkspaceScreen page="settings" />;
}
