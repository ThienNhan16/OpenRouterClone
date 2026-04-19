import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardCreditsPage() {
  assertClientAccess("credits");
  return <WorkspaceScreen page="credits" />;
}
