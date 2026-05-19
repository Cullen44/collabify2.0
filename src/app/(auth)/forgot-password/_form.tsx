"use client";

import { useState } from "react";
import Link from "next/link";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const NAVY = "#111755";

export function ForgotPasswordForm() {
  const supabase = createClientComponentClient();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (resetError) {
      setError(resetError.message);
    } else {
      setSent(true);
    }

    setLoading(false);
  }

  if (sent) {
    return (
      <div className="space-y-4 text-center">
        <div
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full"
          style={{ backgroundColor: `${NAVY}10` }}
        >
          <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke={NAVY}
            strokeWidth={1.5}
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
        </div>
        <h2 className="text-3xl font-display" style={{ color: NAVY, letterSpacing: "-0.02em" }}>
          Email sent
        </h2>
        <p className="text-sm text-muted-foreground">
          We sent a reset link to <strong>{email}</strong>. Check your inbox.
        </p>
        <Link href="/login" className="text-sm font-medium hover:underline" style={{ color: NAVY }}>
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8 space-y-1">
        <h2
          className="text-3xl font-display"
          style={{ color: NAVY, letterSpacing: "-0.02em" }}
        >
          Forgot password?
        </h2>
        <p className="text-sm text-muted-foreground">
          Enter your email and we&apos;ll send you a reset link.
        </p>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-sm font-medium" style={{ color: NAVY }}>
            Email address
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 bg-white focus-visible:ring-0 focus-visible:border-[#C9A84C]"
          />
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full text-white"
          loading={loading}
          style={{ backgroundColor: NAVY }}
        >
          Send reset link
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Remembered it?{" "}
        <Link href="/login" className="font-medium hover:underline" style={{ color: NAVY }}>
          Sign in
        </Link>
      </p>
    </>
  );
}
