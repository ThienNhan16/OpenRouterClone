import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardProvidersPage() {
  assertClientAccess("providers");
  return <WorkspaceScreen page="providers" />;
}
