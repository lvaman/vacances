const memoryCache = new Map<string, { value: unknown; expiresAt: number }>();

export function getCached<T>(key: string): T | null {
  const mem = memoryCache.get(key);
  if (mem) {
    if (mem.expiresAt > Date.now()) {
      return mem.value as T;
    }
    memoryCache.delete(key);
  }
  try {
    const raw = localStorage.getItem(`vacances:${key}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { value: T; expiresAt: number };
    if (parsed.expiresAt > Date.now()) {
      memoryCache.set(key, parsed);
      return parsed.value;
    }
    localStorage.removeItem(`vacances:${key}`);
  } catch {
    // ignore storage errors (private mode / quota)
  }
  return null;
}

export function setCached<T>(key: string, value: T, ttlMinutes = 60): void {
  const entry = { value, expiresAt: Date.now() + ttlMinutes * 60 * 1000 };
  memoryCache.set(key, entry);
  try {
    localStorage.setItem(`vacances:${key}`, JSON.stringify(entry));
  } catch {
    // ignore quota errors
  }
}
