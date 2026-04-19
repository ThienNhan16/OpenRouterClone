export const sharedRuntimeConfig = {
  appEnv: process.env.NEXT_PUBLIC_APP_ENV ?? "local",
  useMock: process.env.NEXT_PUBLIC_USE_MOCK !== "false"
};
