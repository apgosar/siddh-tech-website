"use client";

import { useState } from "react";

/**
 * Icon button for the page's top right corner. Opens the phone's share menu;
 * on browsers without one, copies the link. The parent must be `relative`.
 */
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
    <div className="absolute right-0 top-0 z-10 flex flex-col items-end gap-2">
      <button
        type="button"
        onClick={share}
        aria-label="Share this contact"
        title="Share this contact"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-rule-strong text-ink transition-colors hover:border-accent hover:text-accent"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 15V3M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
        </svg>
      </button>
      <p aria-live="polite" className="max-w-[16rem] rounded border border-rule bg-surface px-3 py-1.5 text-right text-sm text-ink-2 empty:hidden">
        {status === "copied" ? "Link copied." : status === "manual" ? <span className="select-all break-all">{url}</span> : null}
      </p>
    </div>
  );
}
