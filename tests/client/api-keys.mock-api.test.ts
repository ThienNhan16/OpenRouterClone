import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { setupServer } from "msw/node";

import { handlers } from "../../apps/client-web/mocks/handlers";
import { resetClientMockState } from "../../apps/client-web/mocks/state";
import { apiKeyService } from "../../apps/client-web/services/api-keys";
import { workspaceService } from "../../apps/client-web/services/workspace";

const server = setupServer(...handlers);

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  resetClientMockState();
});
afterAll(() => server.close());

describe("client api key mock API", () => {
  it("creates and revokes keys through dedicated endpoints", async () => {
    const initialKeys = await apiKeyService.listApiKeys();
    expect(initialKeys).toHaveLength(3);

    const created = await apiKeyService.createApiKey({
      label: "Nightly Worker",
      monthlyLimit: 900,
      rpmLimit: 45
    });

    expect(created.label).toBe("Nightly Worker");
    expect(created.status).toBe("active");

    const workspaceAfterCreate = await workspaceService.getWorkspace();
    expect(workspaceAfterCreate.apiKeys[0]?.id).toBe(created.id);

    const revoked = await apiKeyService.revokeApiKey(created.id);
    expect(revoked.status).toBe("revoked");

    const workspaceAfterRevoke = await workspaceService.getWorkspace();
    expect(workspaceAfterRevoke.apiKeys.find((item) => item.id === created.id)?.status).toBe("revoked");
  });
});
