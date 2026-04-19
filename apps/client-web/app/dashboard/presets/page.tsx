import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardPresetsPage() {
  assertClientAccess("presets");
  return <WorkspaceScreen page="presets" />;
}
