"use client";

import { useState } from "react";

/** Opens the phone's share menu; on browsers without one, copies the link. */
export function ShareButton({ url, title }: { url: string; title: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch (error) {
      // Closing the share menu is not a failure.
      if (error instanceof Error && error.name === "AbortError") return;
      setStatus("manual");
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={share}
        className="inline-flex w-full items-center justify-center gap-2 rounded border border-rule-strong px-4 py-3.5 font-display text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 flex-none" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 15V3M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
        </svg>
        Share this contact
      </button>
      <p aria-live="polite" className="text-sm text-muted empty:hidden">
        {status === "copied" ? "Link copied." : status === "manual" ? <span className="select-all break-all">{url}</span> : null}
      </p>
    </div>
  );
}
