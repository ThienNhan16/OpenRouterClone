import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { setupServer } from "msw/node";

import { handlers } from "../../apps/client-web/mocks/handlers";
import { resetClientMockState } from "../../apps/client-web/mocks/state";
import { workspaceService } from "../../apps/client-web/services/workspace";

const server = setupServer(...handlers);

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  resetClientMockState();
});
afterAll(() => server.close());

describe("client playground mock API", () => {
  it("returns a structured playground response with streamable segments and exportable code", async () => {
    const response = await workspaceService.sendPlaygroundMessage({
      model: "aurora-prose-1",
      preset: "Incident triage",
      prompt: "Summarize the failed release and propose a safer fallback route."
    });

    expect(response.provider).toBe("Nimbus Cloud");
    expect(response.segments.join("")).toBe(response.content);
    expect(response.codeSnippet).toContain("gateway.responses.create");
  });
});
