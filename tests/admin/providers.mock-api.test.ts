import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { setupServer } from "msw/node";

import { handlers } from "../../apps/admin-console/mocks/handlers";
import { resetAdminMockState } from "../../apps/admin-console/mocks/state";
import { adminService } from "../../apps/admin-console/services/admin";
import { providerService } from "../../apps/admin-console/services/providers";

const server = setupServer(...handlers);

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  resetAdminMockState();
});
afterAll(() => server.close());

describe("admin providers mock API", () => {
  it("updates a provider through its dedicated endpoint and records the result in the aggregate workspace", async () => {
    const provider = await providerService.updateProvider("prov_2", {
      status: "down",
      loggingMode: "disabled",
      supportsZdr: false,
      healthScore: 48,
      regions: ["us-west-2", "eu-west-1", "sa-east-1"]
    });

    expect(provider.status).toBe("down");
    expect(provider.loggingMode).toBe("disabled");
    expect(provider.regions).toContain("sa-east-1");

    const workspace = await adminService.getWorkspace();
    expect(workspace.providers.find((item) => item.id === "prov_2")?.status).toBe("down");
    expect(workspace.overview.topProviders.find((item) => item.name === "Orbit Inference")?.health).toBe("down");
    expect(workspace.auditLogs[0]?.action).toBe("provider.update");
  });
});
