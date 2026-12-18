import { access, open, realpath, stat } from "node:fs/promises";
import { constants } from "node:fs";
import { isAbsolute, join, relative, resolve, sep } from "node:path";
import { randomBytes } from "node:crypto";
import type { InquiryDraft, InquiryRecord } from "../../shared/inquiry.js";

export async function resolveInquiryFile(): Promise<string | undefined> {
  const configuredDir = process.env.INQUIRY_DATA_DIR;
  if (!configuredDir) return undefined;
  if (!isAbsolute(configuredDir)) throw new Error("INQUIRY_DATA_DIR must be an absolute path.");

  const directory = await realpath(configuredDir);
  const clientDirectory = await realpath(resolve("client"));
  const fromClient = relative(clientDirectory, directory);
  if (!fromClient || (!isAbsolute(fromClient) && fromClient !== ".." && !fromClient.startsWith(".." + sep))) {
    throw new Error("Inquiry storage must be outside the client directory.");
  }
  if (!(await stat(directory)).isDirectory()) throw new Error("Inquiry storage must be a directory.");
  await access(directory, constants.W_OK);
  const path = join(directory, "inquiries.jsonl");
  const file = await open(path, "a", 0o600);
  await file.close();
  return path;
}

export async function saveInquiry(inquiryFile: string, draft: InquiryDraft): Promise<InquiryRecord> {
  const submittedAt = new Date().toISOString();
  const datePart = submittedAt.slice(0, 10).replaceAll("-", "");
  const record: InquiryRecord = {
    ...draft,
    reference: `RA-${datePart}-${randomBytes(6).toString("hex").toUpperCase()}`,
    submittedAt,
  };

  const file = await open(inquiryFile, "a", 0o600);
  try {
    await file.writeFile(`${JSON.stringify(record)}\n`, "utf8");
    await file.sync();
  } finally {
    await file.close();
  }
  return record;
}
