"use client";

import { Suspense, useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, UserPlus, Eye, EyeOff, Mail } from "lucide-react";
import { GoogleAuthButton } from "@/components/GoogleAuthButton";
import { PLANS, isPaidPlan, isPlanId, planPrice, type PlanId } from "@/lib/plans";

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedPlan = searchParams.get("plan");
  const plan: PlanId = isPlanId(requestedPlan) ? requestedPlan : "free";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);
  const [resendError, setResendError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, plan }),
      });

      if (!res.ok) {
        const { error: msg } = await res.json();
        throw new Error(msg || "Signup failed");
      }

      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setResendError("");
    setResent(false);
    try {
      const res = await fetch("/api/auth/resend-confirmation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const { error: msg } = await res.json();
        throw new Error(msg || "Failed to resend");
      }
      setResent(true);
    } catch (err: any) {
      setResendError(err.message);
    } finally {
      setResending(false);
    }
  };

  if (success) {
    return (
      <div className="space-y-6 text-center">
        <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center mx-auto mb-4">
          <UserPlus className="w-5 h-5 text-orange" />
        </div>
        <h1 className="text-xl font-display font-semibold">Check your email</h1>
        <p className="text-sm text-muted-foreground">
          We&apos;ve sent a confirmation link to <strong className="text-foreground">{email}</strong>.
          Click the link to activate your account.
        </p>
        {isPaidPlan(plan) && (
          <div className="rounded-lg border border-orange/25 bg-orange/10 px-3 py-2.5 text-left text-xs text-foreground">
            <p className="font-medium">{PLANS[plan].name} plan · payment required</p>
            <p className="text-muted-foreground mt-1">
              Your {PLANS[plan].name} plan is not active yet. Right after you confirm your email you&apos;ll be taken
              to the secure checkout to pay ${planPrice(plan).toFixed(2)} USD/month and activate it.
            </p>
          </div>
        )}
        {resent && (
          <p className="text-sm text-green-500 bg-green-500/10 border border-green-500/20 rounded-lg px-3 py-2">
            Confirmation email resent!
          </p>
        )}
        {resendError && (
          <p className="text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
            {resendError}
          </p>
        )}
        <button
          onClick={handleResend}
          disabled={resending}
          className="btn-secondary w-full h-11 inline-flex justify-center glow-primary"
        >
          {resending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
          {resending ? "Sending..." : "Resend confirmation email"}
        </button>
        <Link
          href={isPaidPlan(plan) ? "/login?redirect=/pricing/pro" : "/login"}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          {isPaidPlan(plan) ? "Already confirmed? Sign in to pay" : "Back to sign in"}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center mx-auto mb-4">
          <UserPlus className="w-5 h-5 text-orange" />
        </div>
        <h1 className="text-xl font-display font-semibold">Create an account</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {isPaidPlan(plan)
            ? `${PLANS[plan].name} plan · $${planPrice(plan).toFixed(2)} USD/month, paid right after signup`
            : `${PLANS[plan].name} plan · start analyzing channels`}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <GoogleAuthButton
          plan={plan}
          label={isPaidPlan(plan) ? "Continue with Google · then pay" : "Continue with Google"}
        />
        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-border/60" />
          <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground/60">
            or
          </span>
          <span className="h-px flex-1 bg-border/60" />
        </div>
        {error && (
          <div className="text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="input-base"
            required
            autoFocus
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 8 characters"
              className="input-base pr-10"
              minLength={8}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground/50 hover:text-muted-foreground transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-secondary w-full h-11 glow-primary"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          {loading
            ? "Creating account..."
            : isPaidPlan(plan)
              ? "Create account & continue to payment"
              : "Create account"}
        </button>
      </form>

      <p className="text-center text-xs text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="text-orange hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="h-40" />}>
      <SignupForm />
    </Suspense>
  );
}
