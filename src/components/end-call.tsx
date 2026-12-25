"use client";

import { useState } from "react";
import type { PageContent } from "@/content/types";

/**
 * Two dots ask, as at the end of a film. Taking the address answers: the third dot lands,
 * level with the first.
 */
export function EndCall({ text, email }: { text: PageContent["end"]; email: string }) {
  const [answered, setAnswered] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setAnswered(true);
      setCopied(true);
    } catch {
      // No clipboard here. The address beside the button still opens the mail app.
    }
  };

  return (
    <>
      <div lang="en" dir="ltr" className="flex flex-col items-center text-ink">
        <span className="end-dots" data-answered={answered} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <p className="type-title-card mt-6">
          <b>Your call.</b>
        </p>
      </div>
      <p className="mt-8">{text.email}</p>
      <a
        href={`mailto:${email}`}
        dir="ltr"
        onClick={() => setAnswered(true)}
        className="type-email mt-1 inline-block py-2 text-ink underline decoration-hair decoration-2 underline-offset-[0.25em] transition-colors hover:decoration-gold"
      >
        {email}
      </a>
      <p className="mt-4">
        <button type="button" onClick={copy} className="link min-h-11" aria-live="polite">
          {copied ? text.copied : text.copy}
        </button>
      </p>
    </>
  );
}
