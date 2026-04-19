export async function simulateLatency(delay = 350) {
  await new Promise((resolve) => setTimeout(resolve, delay));
}
