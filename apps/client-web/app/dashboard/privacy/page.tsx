import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardPrivacyPage() {
  assertClientAccess("privacy");
  return <WorkspaceScreen page="privacy" />;
}
