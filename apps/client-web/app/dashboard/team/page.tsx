import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardTeamPage() {
  assertClientAccess("team");
  return <WorkspaceScreen page="team" />;
}
