import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardPlaygroundPage() {
  assertClientAccess("playground");
  return <WorkspaceScreen page="playground" />;
}
