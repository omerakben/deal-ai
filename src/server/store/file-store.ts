import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import type { AppDatabase } from "@/lib/types";
import { buildSeedDatabase } from "@/server/store/seed";

const dataDirectory = path.join(process.cwd(), ".data");
const databasePath = path.join(dataDirectory, "deal-ai-demo.json");

let writeQueue = Promise.resolve();

async function ensureDatabaseFile(): Promise<void> {
  await mkdir(dataDirectory, { recursive: true });

  try {
    await readFile(databasePath, "utf8");
  } catch {
    const seed = await buildSeedDatabase();
    await writeFile(databasePath, JSON.stringify(seed, null, 2), "utf8");
  }
}

export async function readDatabase(): Promise<AppDatabase> {
  await ensureDatabaseFile();
  const raw = await readFile(databasePath, "utf8");
  return JSON.parse(raw) as AppDatabase;
}

export async function updateDatabase<T>(
  updater: (state: AppDatabase) => Promise<{ state: AppDatabase; result: T }> | { state: AppDatabase; result: T }
): Promise<T> {
  let resolved!: T;

  writeQueue = writeQueue.then(async () => {
    const current = await readDatabase();
    const { state, result } = await updater(structuredClone(current));
    await writeFile(databasePath, JSON.stringify(state, null, 2), "utf8");
    resolved = result;
  });

  await writeQueue;
  return resolved;
}
