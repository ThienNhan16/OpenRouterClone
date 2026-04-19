import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tsconfigPaths({
      projects: ["./tsconfig.base.json", "./apps/client-web/tsconfig.json", "./apps/admin-console/tsconfig.json"]
    })
  ],
  test: {
    environment: "node",
    globals: true,
    env: {
      NEXT_PUBLIC_API_BASE_URL: "http://localhost",
      NEXT_PUBLIC_USE_MOCK: "true"
    },
    include: ["tests/**/*.test.ts"]
  }
});
