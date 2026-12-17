import "server-only";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;

/**
 * Sliding-window limiter kept in memory. It resets on redeploy and is per
 * server instance, which is enough to stop a script hammering the form of a
 * personal site; a shared store (Redis, Postgres) would be the next step.
 */
const hits = new Map<string, number[]>();

/** Records an attempt for `key` and returns whether it is still allowed. */
export function takeToken(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);

  // Drop stale keys now and then so the map cannot grow without bound.
  if (hits.size > 1000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }

  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}
