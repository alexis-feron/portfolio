"use client";

import { useEffect, useRef, useState } from "react";

// The contact address is never written in the HTML or the RSC payload: bots
// that harvest addresses read the markup, not the JS bundles, and do not click.
// Base64 so the bundle holds no literal address either.
const ENCODED_EMAIL = "Y29udGFjdEBhbGV4aXMtZmVyb24uY29t";

const linkClass =
  "text-fg underline underline-offset-4 transition-colors duration-400 hover:text-muted";

/** Email link revealed on click, to keep the address away from scrapers. */
export function RevealEmail({ label }: { label: string }) {
  const [email, setEmail] = useState<string | null>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    // The button the user clicked is gone: keep keyboard focus on the link.
    if (email) linkRef.current?.focus();
  }, [email]);

  if (email) {
    return (
      <a ref={linkRef} href={`mailto:${email}`} className={linkClass}>
        {email}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setEmail(atob(ENCODED_EMAIL))}
      className={linkClass}
    >
      {label}
    </button>
  );
}
