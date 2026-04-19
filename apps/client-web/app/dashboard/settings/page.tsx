import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardSettingsPage() {
  assertClientAccess("settings");
  return <WorkspaceScreen page="settings" />;
}
