"use client";

import { useEffect, useState } from "react";

/**
 * Token from an emailed link (`#token=...`), then removed from the address bar and
 * history. Undefined until read, null when the link has none.
 */
export function useLinkToken(): string | null | undefined {
  const [token, setToken] = useState<string | null>();

  useEffect(() => {
    const value = new URLSearchParams(window.location.hash.slice(1)).get(
      "token"
    );
    if (value) window.history.replaceState(null, "", window.location.pathname);
    // Keeps the token when React runs the effect twice in development
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToken((current) => value ?? current ?? null);
  }, []);

  return token;
}
