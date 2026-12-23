"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CircleCheck, Loader2, MailWarning } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authApi } from "@/lib/auth-api";
import { getAccessToken } from "@/lib/token-utils";
import { User } from "@/types/auth";

/** Asks a new user to verify their email address, and lets them send the link again. */
export function VerifyEmailNotice() {
  const [user, setUser] = useState<User | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const load = () => {
      const token = getAccessToken();
      if (!token) return;
      authApi
        .getMe(token)
        .then((response) => setUser(response.data.user))
        .catch(() => {}); // the page is still useful without this notice
    };
    load();
    // The link usually opens in another tab
    window.addEventListener("focus", load);
    return () => window.removeEventListener("focus", load);
  }, []);

  if (user?.emailVerified === undefined) return null;

  if (user.emailVerified) {
    return (
      <p className="flex items-center justify-center gap-2 text-sm text-green-700 dark:text-green-400">
        <CircleCheck className="w-4 h-4 shrink-0" />
        Your email address is verified.
      </p>
    );
  }

  const resend = async () => {
    const token = getAccessToken();
    if (!token) return;
    setIsSending(true);
    try {
      await authApi.resendVerification(token);
      setMessage(`We sent a new link to ${user.email}.`);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not send the email"
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="w-full space-y-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-left text-sm text-slate-700 dark:text-slate-200">
      <p className="flex gap-2">
        <MailWarning className="mt-0.5 w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
        <span>
          First, open the link we emailed to{" "}
          <strong className="break-all">{user.email}</strong>. You can only get
          a role after that.
        </span>
      </p>
      {message && (
        <p role="status" className="text-slate-600 dark:text-slate-300">
          {message}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={resend} disabled={isSending}>
          {isSending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Send again
        </Button>
        <Button size="sm" variant="ghost" asChild>
          <Link href="/settings">Wrong address?</Link>
        </Button>
      </div>
    </div>
  );
}
