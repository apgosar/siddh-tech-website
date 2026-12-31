import { parseApplication, submitApplication } from "../../../../lib/applications";
import { FILLED_MESSAGE, MAX_RESUME_BYTES, findRole } from "../../../../lib/roles";

// A light brake on scripted abuse, per server instance. Generous, because a
// whole college can share one address.
const WINDOW_MS = 60 * 60 * 1000;
const LIMIT = 20;
const recent = new Map<string, number[]>();

function tooMany(address: string): boolean {
  const now = Date.now();
  const times = (recent.get(address) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= LIMIT) return true;
  recent.set(address, [...times, now]);
  return false;
}

const fail = (status: number, message: string, errors?: object) => Response.json({ ok: false, message, errors }, { status });

export async function POST(request: Request) {
  // Refuse oversized uploads before reading them into memory.
  if (Number(request.headers.get("content-length") ?? 0) > MAX_RESUME_BYTES + 100_000) {
    return fail(413, "Your resume file is too large.");
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(400, "We could not read the form. Please try again.");
  }

  // Hidden field that people never see; only form-filling bots complete it.
  if (form.get("company_website")) return Response.json({ ok: true });

  const role = findRole(String(form.get("role") ?? ""));
  if (!role) return fail(404, "This role is no longer open.");
  if (role.filled) return fail(410, FILLED_MESSAGE);

  const parsed = await parseApplication(form);
  if ("errors" in parsed) return fail(422, "Please fix the highlighted fields.", parsed.errors);

  // The last entry is the one Google's front end added; earlier ones can be faked.
  const address = request.headers.get("x-forwarded-for")?.split(",").pop()?.trim() ?? "unknown";
  if (tooMany(address)) return fail(429, "Too many applications from your network. Please try again in an hour.");

  try {
    await submitApplication(role, parsed.application, parsed.resume);
  } catch {
    return fail(500, "Something went wrong on our side. Please email your resume to ankur@siddhtech.ai.");
  }

  return Response.json({ ok: true });
}
