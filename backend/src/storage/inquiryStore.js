import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", "shiv-shakti-data")
  : path.resolve(process.cwd(), "data");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");

async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(INQUIRIES_FILE);
  } catch {
    await fs.writeFile(INQUIRIES_FILE, JSON.stringify([], null, 2), "utf8");
  }
}

export async function listInquiries() {
  try {
    await ensureStore();
    const raw = await fs.readFile(INQUIRIES_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveInquiry(input, source = "website") {
  const record = {
    id: crypto.randomUUID(),
    fullName: input.fullName,
    phone: input.phone,
    email: input.email || "",
    serviceRequired: input.serviceRequired,
    projectType: input.projectType,
    message: input.message,
    createdAt: new Date().toISOString(),
    source,
  };
  try {
    const existing = await listInquiries();
    existing.unshift(record);
    await ensureStore();
    await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), "utf8");
  } catch (err) {
    console.warn("Notice: unable to persist inquiry JSON file:", err?.message || err);
  }
  return record;
}
