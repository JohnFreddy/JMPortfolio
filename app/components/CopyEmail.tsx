"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("error");
    }
    window.setTimeout(() => setState("idle"), 2000);
  }

  const label =
    state === "copied" ? "Copied" : state === "error" ? "Copy failed, select it instead" : "Copy email";

  return (
    <button type="button" className="btn btn-ghost" onClick={copy} aria-live="polite">
      {state === "copied" ? (
        <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3.5 8.5l3 3 6-7" />
        </svg>
      ) : (
        <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
          <rect x="5.25" y="5.25" width="8" height="8" rx="1.75" />
          <path d="M10.75 5.25V4a1.25 1.25 0 0 0-1.25-1.25H4A1.25 1.25 0 0 0 2.75 4v5.5A1.25 1.25 0 0 0 4 10.75h1.25" />
        </svg>
      )}
      {label}
    </button>
  );
}
