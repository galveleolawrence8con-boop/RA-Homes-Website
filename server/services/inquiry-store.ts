import { appendFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { randomBytes } from "node:crypto";
import type { InquiryDraft, InquiryRecord } from "../../shared/inquiry.js";

const inquiryFile = resolve(process.cwd(), "data", "inquiries.jsonl");

export async function saveInquiry(draft: InquiryDraft): Promise<InquiryRecord> {
  const submittedAt = new Date().toISOString();
  const datePart = submittedAt.slice(0, 10).replaceAll("-", "");
  const record: InquiryRecord = {
    ...draft,
    reference: `RA-${datePart}-${randomBytes(3).toString("hex").toUpperCase()}`,
    submittedAt,
  };

  await mkdir(dirname(inquiryFile), { recursive: true });
  await appendFile(inquiryFile, `${JSON.stringify(record)}\n`, { encoding: "utf8", flag: "a" });
  return record;
}
