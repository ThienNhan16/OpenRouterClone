import { WorkspaceScreen } from "@/components/dashboard/workspace-screen";
import { assertClientAccess } from "@/lib/session";

export default function DashboardWebhooksPage() {
  assertClientAccess("webhooks");
  return <WorkspaceScreen page="webhooks" />;
}
