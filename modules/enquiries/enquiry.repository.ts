import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";
import type { EnquiryRecord } from "./enquiry.types";

const dataDirectory = path.join(process.cwd(), ".data");
const dataFile = path.join(dataDirectory, "enquiries.json");

let writeQueue: Promise<void> = Promise.resolve();

async function readAll(): Promise<EnquiryRecord[]> {
  try {
    const raw = await fs.readFile(dataFile, "utf8");
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as EnquiryRecord[]) : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

/**
 * Temporary persistence until the PostgreSQL/Prisma enquiry repository lands.
 * The queue keeps concurrent submissions from clobbering the file.
 */
export async function saveEnquiry(record: EnquiryRecord): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    await fs.mkdir(dataDirectory, { recursive: true });
    const records = await readAll();
    records.push(record);
    await fs.writeFile(dataFile, JSON.stringify(records, null, 2), "utf8");
  });

  return writeQueue;
}
