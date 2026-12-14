type StartupKey = "manifest" | "recipe" | "frame0";

declare global {
  interface Window {
    __pqviewerStartup?: Partial<Record<StartupKey, Promise<Response>>>;
  }
}

/**
 * Take a request the page started early; each one is used at most once.
 * Returns null at once when there is none, so callers fetch without delay.
 */
export function takeStartupResponse(key: StartupKey): Promise<Response | null> | null {
  const requests = typeof window === "undefined" ? undefined : window.__pqviewerStartup;
  const request = requests?.[key];
  if (!request) return null;
  delete requests[key];
  return request.then((response) => (response.ok ? response : null), () => null);
}
