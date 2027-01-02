import fs from 'node:fs/promises';
import path from 'node:path';

const STORE_DIR = path.join(process.cwd(), 'data');
const memoryCache = new Map<string, unknown>();
const writeQueues = new Map<string, Promise<void>>();

function isReadOnlyFsError(err: unknown): boolean {
  const code = (err as NodeJS.ErrnoException | undefined)?.code;
  return code === 'EROFS' || code === 'EACCES' || code === 'EPERM';
}

/**
 * Reads a JSON store file from `data/<filename>`, caching it in memory.
 * Returns a deep clone so in-memory mutations do not desync the cache from disk.
 * If the file does not exist yet (`ENOENT`), initializes it using `getDefault()` and persists it.
 */
export async function readJsonStore<T>(
  filename: string,
  getDefault: () => T | Promise<T>
): Promise<T> {
  if (memoryCache.has(filename)) {
    return structuredClone(memoryCache.get(filename) as T);
  }

  const fullPath = path.join(STORE_DIR, filename);
  try {
    const raw = await fs.readFile(fullPath, 'utf-8');
    const parsed = JSON.parse(raw) as T;
    memoryCache.set(filename, parsed);
    return structuredClone(parsed);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException | undefined)?.code;
    if (code === 'ENOENT' || err instanceof SyntaxError) {
      const initial = await getDefault();
      memoryCache.set(filename, structuredClone(initial));
      if (code === 'ENOENT') {
        await writeJsonStore(filename, initial).catch(() => {});
      }
      return structuredClone(initial);
    }
    throw err;
  }
}

/**
 * Persists a JSON store object to `data/<filename>` atomically and updates the in-memory cache.
 * Falls back to in-memory caching when running on a read-only serverless filesystem.
 * Serializes concurrent writes to the same filename via an async queue.
 */
export async function writeJsonStore<T>(filename: string, data: T): Promise<void> {
  const prev = writeQueues.get(filename) ?? Promise.resolve();
  const next = prev
    .catch(() => {})
    .then(async () => {
      const snapshot = structuredClone(data);
      memoryCache.set(filename, snapshot);
      const fullPath = path.join(STORE_DIR, filename);
      const uniqueSuffix = `${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}`;
      const tmpPath = `${fullPath}.${uniqueSuffix}.tmp`;
      try {
        await fs.mkdir(STORE_DIR, { recursive: true });
        await fs.writeFile(tmpPath, JSON.stringify(snapshot, null, 2), 'utf-8');
        await fs.rename(tmpPath, fullPath);
      } catch (err) {
        await fs.unlink(tmpPath).catch(() => {});
        if (!isReadOnlyFsError(err)) {
          throw err;
        }
      }
    });

  writeQueues.set(filename, next);
  try {
    await next;
  } finally {
    if (writeQueues.get(filename) === next) {
      writeQueues.delete(filename);
    }
  }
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
