const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_TRACKED_KEYS = 500;

const hits = new Map<string, number[]>();

function pruneExpired(now: number) {
  for (const [key, timestamps] of hits.entries()) {
    const active = timestamps.filter((ts) => now - ts < WINDOW_MS);
    if (active.length === 0) {
      hits.delete(key);
    } else {
      hits.set(key, active);
    }
  }
  while (hits.size > MAX_TRACKED_KEYS) {
    const oldestKey = hits.keys().next().value;
    if (!oldestKey) break;
    hits.delete(oldestKey);
  }
}

export function checkRateLimit(key: string, now = Date.now()): { allowed: boolean } {
  pruneExpired(now);
  const recent = (hits.get(key) ?? []).filter((ts) => now - ts < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return { allowed: false };
  }
  recent.push(now);
  hits.set(key, recent);
  return { allowed: true };
}
