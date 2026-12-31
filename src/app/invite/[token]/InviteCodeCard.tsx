"use client";

import { useState } from "react";

export function InviteCodeCard({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable; user can select the code text directly.
    }
  }

  return (
    <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-5 text-center">
      <div className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
        Your invite code
      </div>
      <div className="mt-2 select-all font-mono text-2xl font-bold tracking-[0.14em] text-neutral-950">
        {code}
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="mt-4 inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-100"
      >
        {copied ? "Code copied" : "Copy invite code"}
      </button>
    </div>
  );
}
