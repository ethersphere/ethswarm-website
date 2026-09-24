/*
 * Live figures are fetched in the browser on each page view. Rules (from the brief):
 * - 8 s timeout
 * - on any failure the figure shows a dash and an "unavailable" state
 * - never show a made-up or stale number: a response that fails validation is a failure
 */

export const LIVE_TIMEOUT_MS = 8000;

export type LiveState<T> =
  | { status: "loading" }
  | { status: "ok"; value: T }
  | { status: "error" };

export type LiveSource<T> = {
  url: string;
  /** Returns the figure, or null when the response is not trustworthy. */
  parse: (json: unknown) => T | null;
};

export async function fetchLive<T>(source: LiveSource<T>): Promise<LiveState<T>> {
  try {
    const response = await fetch(source.url, { signal: AbortSignal.timeout(LIVE_TIMEOUT_MS) });
    if (!response.ok) return { status: "error" };
    const value = source.parse(await response.json());
    return value === null ? { status: "error" } : { status: "ok", value };
  } catch {
    return { status: "error" };
  }
}
