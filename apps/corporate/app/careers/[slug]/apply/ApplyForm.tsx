"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Callout } from "@siddh/ui";
import type { FieldErrors } from "../../../../lib/applications";
import { MAX_RESUME_BYTES, MAX_RESUME_MB, RESUME_ACCEPT } from "../../../../lib/roles";

const INPUT =
  "w-full rounded border border-rule bg-surface px-3 py-2.5 text-ink outline-none focus-visible:border-accent aria-[invalid=true]:border-flag";

function Field({ name, label, hint, error, children }: { name: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="font-mono text-xs uppercase tracking-wide text-muted">
        {label}
      </label>
      {children}
      {hint ? <p className="text-xs text-muted">{hint}</p> : null}
      {error ? (
        <p id={`${name}-error`} className="text-sm font-medium text-flag">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ApplyForm({ role }: { role: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");

  const a11y = (name: keyof FieldErrors) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  // Submitted with fetch so that nothing the applicant typed is lost on an error.
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const file = data.get("resume");
    if (file instanceof File && file.size > MAX_RESUME_BYTES) {
      setErrors({ resume: `Your resume must be ${MAX_RESUME_MB} MB or smaller.` });
      setMessage("Please fix the highlighted fields.");
      return;
    }

    setState("sending");
    setErrors({});
    setMessage("");
    try {
      const response = await fetch("/api/careers/apply", { method: "POST", body: data });
      const result = (await response.json()) as { ok: boolean; message?: string; errors?: FieldErrors };
      if (result.ok) {
        setState("sent");
        window.scrollTo({ top: 0 });
        return;
      }
      setErrors(result.errors ?? {});
      setMessage(result.message ?? "Something went wrong. Please try again.");
    } catch {
      setMessage("We could not send your application. Check your connection and try again.");
    }
    setState("idle");
  }

  if (state === "sent") {
    return (
      <Callout eyebrow="Application sent">
        Thank you for applying. We read every application, and we will contact you if there is a fit.
      </Callout>
    );
  }

  return (
    <form onSubmit={onSubmit} method="post" action="/api/careers/apply" encType="multipart/form-data" noValidate className="flex max-w-measure flex-col gap-5">
      <input type="hidden" name="role" value={role} />
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field name="name" label="Full name" error={errors.name}>
        <input {...a11y("name")} type="text" autoComplete="name" required className={INPUT} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="email" label="Email" error={errors.email}>
          <input {...a11y("email")} type="email" autoComplete="email" required className={INPUT} />
        </Field>
        <Field name="phone" label="Phone" error={errors.phone}>
          <input {...a11y("phone")} type="tel" autoComplete="tel" required className={INPUT} />
        </Field>
      </div>
      <Field name="resume" label="Resume" hint={`PDF or Word, up to ${MAX_RESUME_MB} MB.`} error={errors.resume}>
        <input
          {...a11y("resume")}
          type="file"
          accept={RESUME_ACCEPT}
          required
          className={`${INPUT} file:mr-3 file:rounded file:border-0 file:bg-ink file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-surface`}
        />
      </Field>
      <Field name="linkedin" label="LinkedIn profile" error={errors.linkedin}>
        <input {...a11y("linkedin")} type="text" inputMode="url" autoCapitalize="none" placeholder="linkedin.com/in/yourname" required className={INPUT} />
      </Field>
      <Field name="github" label="GitHub profile" error={errors.github}>
        <input {...a11y("github")} type="text" inputMode="url" autoCapitalize="none" placeholder="github.com/yourname" required className={INPUT} />
      </Field>
      <Field name="portfolio" label="Live project or portfolio (optional)" hint="Anything you would like to show us." error={errors.portfolio}>
        <input {...a11y("portfolio")} type="text" inputMode="url" autoCapitalize="none" placeholder="https://" className={INPUT} />
      </Field>
      <Field name="project" label="A problem you solved" hint="Two or three lines on a problem you solved in a project, and what you learned." error={errors.project}>
        <textarea {...a11y("project")} rows={5} maxLength={1500} required className={INPUT} />
      </Field>

      <p className="text-sm text-muted">
        We use these details only to consider you for a role. Your resume is stored privately and deleted after one year. See our{" "}
        <a href="/legal/privacy" className="text-accent underline underline-offset-4">
          privacy policy
        </a>
        .
      </p>

      {message ? (
        <p role="alert" className="text-sm font-medium text-flag">
          {message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex w-fit items-center justify-center rounded bg-ink px-5 py-3 font-display text-sm font-semibold text-surface transition-colors hover:bg-ink-2 disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Submit application"}
      </button>
    </form>
  );
}
