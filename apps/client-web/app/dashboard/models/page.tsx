import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardModelsPage() {
  assertClientAccess("models");
  return <WorkspaceScreen page="models" />;
}
