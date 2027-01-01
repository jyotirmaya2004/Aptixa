import fs from 'node:fs/promises';
import path from 'node:path';

const STORE_DIR = path.join(process.cwd(), 'data');
const memoryCache = new Map<string, unknown>();

/**
 * Reads a JSON store file from `data/<filename>`, caching it in memory.
 * If the file does not exist yet, initializes it using `getDefault()` and persists it.
 */
export async function readJsonStore<T>(
  filename: string,
  getDefault: () => T | Promise<T>
): Promise<T> {
  if (memoryCache.has(filename)) {
    return memoryCache.get(filename) as T;
  }

  const fullPath = path.join(STORE_DIR, filename);
  try {
    const raw = await fs.readFile(fullPath, 'utf-8');
    const parsed = JSON.parse(raw) as T;
    memoryCache.set(filename, parsed);
    return parsed;
  } catch {
    const initial = await getDefault();
    await writeJsonStore(filename, initial);
    return initial;
  }
}

/**
 * Persists a JSON store object to `data/<filename>` and updates the in-memory cache.
 */
export async function writeJsonStore<T>(filename: string, data: T): Promise<void> {
  memoryCache.set(filename, data);
  await fs.mkdir(STORE_DIR, { recursive: true });
  const fullPath = path.join(STORE_DIR, filename);
  const tmpPath = `${fullPath}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  await fs.rename(tmpPath, fullPath);
}

/**
 * Clears in-memory cache for a specific store file or all store files.
 */
export function invalidateJsonStoreCache(filename?: string): void {
  if (filename) {
    memoryCache.delete(filename);
  } else {
    memoryCache.clear();
  }
}
