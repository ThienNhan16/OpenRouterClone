import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { setupServer } from "msw/node";

import { handlers } from "../../apps/client-web/mocks/handlers";
import { resetClientMockState } from "../../apps/client-web/mocks/state";
import { privacyService } from "../../apps/client-web/services/privacy";
import { workspaceService } from "../../apps/client-web/services/workspace";

const server = setupServer(...handlers);

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  resetClientMockState();
});
afterAll(() => server.close());

describe("client privacy mock API", () => {
  it("updates privacy settings and keeps the aggregate workspace in sync", async () => {
    const initial = await privacyService.getPrivacySettings();
    expect(initial.privacyMode).toBe(true);

    const updated = await privacyService.updatePrivacySettings({
      privacyMode: false,
      promptLogging: true,
      retentionWindow: "24 hours metadata only"
    });

    expect(updated.privacyMode).toBe(false);
    expect(updated.promptLogging).toBe(true);

    const workspace = await workspaceService.getWorkspace();
    expect(workspace.privacy.retentionWindow).toBe("24 hours metadata only");
    expect(workspace.routingPolicy.privacyMode).toBe(false);
  });
});
