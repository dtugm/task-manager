"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { KeyRound, Loader2, MailCheck } from "lucide-react";
import {
  AUTH_BUTTON_CLASS,
  AUTH_INPUT_CLASS,
  AuthCard,
} from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authApi } from "@/lib/auth-api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setIsSending(true);
    try {
      await authApi.forgotPassword(email.trim());
      setIsSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSending(false);
    }
  };

  const backToSignIn = (
    <Button asChild variant="ghost" className="w-full">
      <Link href="/login">Back to sign in</Link>
    </Button>
  );

  if (isSent) {
    return (
      <AuthCard
        icon={<MailCheck />}
        title="Check your inbox"
        description={`If ${email.trim()} has an account, we sent it a link to reset the password. Check your spam folder too.`}
      >
        {backToSignIn}
      </AuthCard>
    );
  }

  return (
    <AuthCard
      icon={<KeyRound />}
      title="Forgot your password?"
      description="Enter the email address of your account and we will send you a link to reset it."
      error={error}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={AUTH_INPUT_CLASS}
            required
            autoFocus
          />
        </div>
        <Button type="submit" disabled={isSending} className={AUTH_BUTTON_CLASS}>
          {isSending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Send reset link
        </Button>
        {backToSignIn}
      </form>
    </AuthCard>
  );
}
