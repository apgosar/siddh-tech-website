import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { sendNotification } from "@siddh/mail";
import { MAX_RESUME_BYTES, MAX_RESUME_MB, type Role } from "./roles";

export interface Application {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  portfolio: string;
  project: string;
}

export interface Resume {
  bytes: Buffer;
  extension: "pdf" | "doc" | "docx";
  contentType: string;
}

export type FieldErrors = Partial<Record<keyof Application | "resume", string>>;

const field = (form: FormData, name: string) => String(form.get(name) ?? "").trim();

/** Accepts "linkedin.com/in/x" as well as a full address. Returns "" if it is not a web address. */
function webAddress(value: string): string {
  if (!value || value.length > 300 || /\s/.test(value)) return "";
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    return url.hostname.includes(".") ? url.toString() : "";
  } catch {
    return "";
  }
}

const onSite = (address: string, domain: string) => {
  if (!address) return false;
  const { hostname, pathname } = new URL(address);
  return (hostname === domain || hostname.endsWith(`.${domain}`)) && pathname.length > 1;
};

const MAGIC = {
  pdf: { bytes: Buffer.from("%PDF-"), contentType: "application/pdf" },
  doc: { bytes: Buffer.from([0xd0, 0xcf, 0x11, 0xe0]), contentType: "application/msword" },
  docx: {
    bytes: Buffer.from([0x50, 0x4b, 0x03, 0x04]),
    contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  },
} as const;

/** Checks the file's first bytes, not just its name, so a renamed program is refused. */
async function readResume(value: FormDataEntryValue | null): Promise<Resume | string> {
  if (!(value instanceof File) || value.size === 0) return "Attach your resume.";
  if (value.size > MAX_RESUME_BYTES) return `Your resume must be ${MAX_RESUME_MB} MB or smaller.`;

  const extension = value.name.split(".").pop()?.toLowerCase();
  if (extension !== "pdf" && extension !== "doc" && extension !== "docx") return "Upload a PDF or Word file.";

  const bytes = Buffer.from(await value.arrayBuffer());
  const { bytes: magic, contentType } = MAGIC[extension];
  if (!bytes.subarray(0, magic.length).equals(magic)) return "That file does not look like a PDF or Word document.";

  return { bytes, extension, contentType };
}

export async function parseApplication(
  form: FormData,
): Promise<{ application: Application; resume: Resume } | { errors: FieldErrors }> {
  const errors: FieldErrors = {};

  const name = field(form, "name").replace(/\s+/g, " ");
  if (name.length < 2 || name.length > 100) errors.name = "Enter your full name.";

  const email = field(form, "email");
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";

  const phone = field(form, "phone");
  const digits = phone.replace(/\D/g, "");
  if (!/^[\d\s()+-]+$/.test(phone) || digits.length < 8 || digits.length > 15) errors.phone = "Enter a valid phone number.";

  const linkedin = webAddress(field(form, "linkedin"));
  if (!onSite(linkedin, "linkedin.com")) errors.linkedin = "Enter the link to your LinkedIn profile.";

  const github = webAddress(field(form, "github"));
  if (!onSite(github, "github.com")) errors.github = "Enter the link to your GitHub profile.";

  const rawPortfolio = field(form, "portfolio");
  const portfolio = webAddress(rawPortfolio);
  if (rawPortfolio && !portfolio) errors.portfolio = "Enter a web address, or leave this empty.";

  const project = field(form, "project");
  if (project.length < 20) errors.project = "Tell us a little more: at least a sentence or two.";
  if (project.length > 1500) errors.project = "Keep this under 1,500 characters.";

  const resume = await readResume(form.get("resume"));
  if (typeof resume === "string") errors.resume = resume;

  if (Object.keys(errors).length > 0 || typeof resume === "string") return { errors };
  return { application: { name, email, phone, linkedin, github, portfolio, project }, resume };
}

/** Cloud Run hands the running service a short-lived token; no key file is needed. */
async function accessToken(): Promise<string> {
  const response = await fetch(
    "http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token",
    { headers: { "Metadata-Flavor": "Google" }, cache: "no-store", signal: AbortSignal.timeout(5000) },
  );
  if (!response.ok) throw new Error(`Could not get a Google Cloud token (${response.status})`);
  return ((await response.json()) as { access_token: string }).access_token;
}

async function upload(bucket: string, name: string, body: Buffer, contentType: string, token: string) {
  const response = await fetch(
    `https://storage.googleapis.com/upload/storage/v1/b/${bucket}/o?uploadType=media&name=${encodeURIComponent(name)}`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": contentType },
      body: new Uint8Array(body),
      signal: AbortSignal.timeout(30000),
    },
  );
  if (!response.ok) throw new Error(`Upload of ${name} failed (${response.status}): ${await response.text()}`);
}

/** Saves the resume and a copy of the form. Returns where to open the resume. */
async function store(role: Role, application: Application, resume: Resume, receivedAt: string): Promise<string> {
  const person = application.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "applicant";
  const folder = `applications/${role.slug}/${receivedAt.slice(0, 10)}-${person}-${randomUUID().slice(0, 8)}`;
  const resumeName = `${folder}/resume.${resume.extension}`;
  const record = Buffer.from(JSON.stringify({ role: role.slug, receivedAt, ...application }, null, 2));
  const bucket = process.env.RESUME_BUCKET;

  if (!bucket) {
    if (process.env.NODE_ENV === "production") throw new Error("RESUME_BUCKET is not set");
    // Local development: keep a copy in the temp folder instead of Cloud Storage.
    const local = path.join(os.tmpdir(), "siddh-applications");
    await mkdir(path.join(local, folder), { recursive: true });
    await writeFile(path.join(local, resumeName), resume.bytes);
    await writeFile(path.join(local, folder, "application.json"), record);
    return path.join(local, resumeName);
  }

  const token = await accessToken();
  await upload(bucket, resumeName, resume.bytes, resume.contentType, token);
  await upload(bucket, `${folder}/application.json`, record, "application/json", token);
  // Opens only for a Google account that has access to the bucket.
  return `https://storage.cloud.google.com/${bucket}/${resumeName}`;
}

/**
 * Stores the application and emails a notification. Succeeds if either one
 * works, so a mail outage or a storage outage alone never loses an applicant.
 */
export async function submitApplication(role: Role, application: Application, resume: Resume) {
  const receivedAt = new Date().toISOString();

  let link = "";
  try {
    link = await store(role, application, resume, receivedAt);
  } catch (error) {
    console.error("[careers] failed to store application", error);
  }

  try {
    await sendNotification({
      to: process.env.APPLICATIONS_NOTIFY_TO || "ankur@siddhtech.ai",
      fromName: "Siddh Tech Careers",
      subject: `New application: ${role.title} from ${application.name}`,
      replyTo: application.email,
      text: [
        `Role: ${role.title}`,
        `Name: ${application.name}`,
        `Email: ${application.email}`,
        `Phone: ${application.phone}`,
        `LinkedIn: ${application.linkedin}`,
        `GitHub: ${application.github}`,
        `Portfolio / live project: ${application.portfolio || "not given"}`,
        "",
        "A problem they solved, and what they learned:",
        application.project,
        "",
        link ? `Resume: ${link}` : "Resume: attached (saving it to Cloud Storage failed).",
      ].join("\n"),
      // Attached only when there is no stored copy to link to.
      attachments: link ? undefined : [{ filename: `resume.${resume.extension}`, content: resume.bytes }],
    });
  } catch (error) {
    console.error(`[careers] failed to send notification (stored at: ${link || "nowhere"})`, error);
    if (!link) throw error;
  }
}
