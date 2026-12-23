"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CircleCheck, LinkIcon, Loader2 } from "lucide-react";
import { AUTH_BUTTON_CLASS, AuthCard } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/button";
import { useLinkToken } from "@/hooks/useLinkToken";
import { authApi } from "@/lib/auth-api";

export default function VerifyEmailPage() {
  const token = useLinkToken();
  const [result, setResult] = useState<{ error?: string }>();
  const sentToken = useRef<string>(undefined);

  useEffect(() => {
    // A link works once, so the request must not run twice
    if (!token || sentToken.current === token) return;
    sentToken.current = token;
    authApi
      .verifyEmail(token)
      .then(() => setResult({}))
      .catch((error: Error) => setResult({ error: error.message }));
  }, [token]);

  if (token === null || result?.error) {
    return (
      <AuthCard
        icon={<LinkIcon />}
        title="Couldn't verify your email"
        description="Verification links work once and expire after 24 hours. Sign in to send yourself a new one."
        error={result?.error}
      >
        <Button asChild className={AUTH_BUTTON_CLASS}>
          <Link href="/">Continue</Link>
        </Button>
      </AuthCard>
    );
  }

  if (!result) {
    return (
      <AuthCard
        icon={<Loader2 className="animate-spin" />}
        title="Verifying your email..."
      />
    );
  }

  return (
    <AuthCard
      icon={<CircleCheck />}
      title="Email verified"
      description="Thank you for confirming your email address."
    >
      <Button asChild className={AUTH_BUTTON_CLASS}>
        <Link href="/">Continue to Geo AIT</Link>
      </Button>
    </AuthCard>
  );
}
