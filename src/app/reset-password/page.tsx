"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { CircleCheck, LinkIcon, Loader2, LockKeyhole } from "lucide-react";
import {
  AUTH_BUTTON_CLASS,
  AUTH_INPUT_CLASS,
  AuthCard,
} from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLinkToken } from "@/hooks/useLinkToken";
import { authApi } from "@/lib/auth-api";
import { clearTokens } from "@/lib/token-utils";

export default function ResetPasswordPage() {
  const token = useLinkToken();
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!token) return;
    if (password !== confirmation) {
      setError("The passwords do not match");
      return;
    }
    setError(null);
    setIsSaving(true);
    try {
      await authApi.resetPassword(token, password);
      // The reset signed out every device, including this one
      clearTokens();
      setIsDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSaving(false);
    }
  };

  if (token === null) {
    return (
      <AuthCard
        icon={<LinkIcon />}
        title="This link doesn't work"
        description="Reset links work once and expire. Ask for a new one to set your password."
      >
        <Button asChild className={AUTH_BUTTON_CLASS}>
          <Link href="/forgot-password">Request a new link</Link>
        </Button>
      </AuthCard>
    );
  }

  if (isDone) {
    return (
      <AuthCard
        icon={<CircleCheck />}
        title="Password changed"
        description="You were signed out on all devices. Sign in with your new password."
      >
        <Button asChild className={AUTH_BUTTON_CLASS}>
          <Link href="/login">Sign in</Link>
        </Button>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      icon={<LockKeyhole />}
      title="Set a new password"
      description="Use at least 12 characters, and a password that you don't use elsewhere."
      error={error}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="password">New password</Label>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            minLength={12}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={AUTH_INPUT_CLASS}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirmation">Confirm new password</Label>
          <Input
            id="confirmation"
            type="password"
            autoComplete="new-password"
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
            className={AUTH_INPUT_CLASS}
            required
          />
        </div>
        <Button
          type="submit"
          disabled={isSaving || !token}
          className={AUTH_BUTTON_CLASS}
        >
          {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Change password
        </Button>
        <Button asChild variant="ghost" className="w-full">
          <Link href="/forgot-password">Request a new link</Link>
        </Button>
      </form>
    </AuthCard>
  );
}
