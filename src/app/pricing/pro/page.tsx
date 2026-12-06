"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, CreditCard, Loader2, Lock, ShieldCheck, XCircle } from "lucide-react";
import { PLANS, isPlanId, planPrice, type PlanId } from "@/lib/plans";

interface CheckoutSession {
  orderId: string;
  token: string;
  publicKey: string;
  sandbox: boolean;
  amount: number;
  currency: string;
  interval: string;
  periodDays: number;
  renewal: boolean;
}

declare global {
  interface Window {
    yp?: (publicKey: string, options?: { locale?: string; sandbox?: boolean }) => {
      elements: (options: { token: string; container: string; appearance?: Record<string, unknown> }) => {
        mount: () => Promise<unknown>;
        confirm: () => Promise<{ status: "succeeded" | "failed"; transaction?: { id?: string } }>;
        destroy: () => void;
      };
    };
  }
}

const SCRIPT_ID = "youcanpay-js";

function loadYpJs(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") return reject(new Error("no window"));
    if (window.yp) return resolve();
    const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error("Could not load YouCanPay")));
      return;
    }
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = "https://youcanpay.com/yp.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Could not load YouCanPay"));
    document.head.appendChild(script);
  });
}

function ProCheckoutPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requested = searchParams.get("plan");
  const plan: PlanId = isPlanId(requested) ? requested : "pro";
  const planDef = PLANS[plan];
  const [session, setSession] = useState<CheckoutSession | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [mounting, setMounting] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [status, setStatus] = useState<"idle" | "succeeded" | "failed">("idle");
  const elementRef = useRef<{ confirm: () => Promise<{ status: "succeeded" | "failed" }> } | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch("/api/payments/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan }),
        });
        const json = await res.json();
        if (!res.ok) {
          if (json.needsSetup || json.code === "PAYMENTS_NOT_CONFIGURED") setNeedsSetup(true);
          throw new Error(json.error || "Could not start the payment");
        }
        if (cancelled) return;
        setSession(json);

        await loadYpJs();
        if (cancelled || !window.yp) return;

        const client = window.yp(json.publicKey, { sandbox: json.sandbox });
        const element = client.elements({
          token: json.token,
          container: "#youcanpay-form",
          appearance: { theme: "light" },
        });
        elementRef.current = element;
        await element.mount();
        if (!cancelled) setMounting(false);
      } catch (e: any) {
        if (!cancelled) {
          setError(e?.message || "Could not start the payment");
          setMounting(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const confirmPayment = async () => {
    if (!elementRef.current || !session) return;
    setConfirming(true);
    setError(null);
    try {
      const result = await elementRef.current.confirm();
      if (result.status === "succeeded") {
        // The webhook activates the plan; call confirm as well so the account
        // is in sync even when the webhook cannot reach this origin.
        let activated = false;
        try {
          const res = await fetch("/api/payments/confirm", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderId: session.orderId }),
          });
          activated = res.ok;
        } catch {
          activated = false;
        }

        if (!activated) {
          for (let i = 0; i < 10; i++) {
            const res = await fetch(`/api/payments/status?order=${encodeURIComponent(session.orderId)}`);
            const json = await res.json().catch(() => ({}));
            if (json.status === "paid") break;
            await new Promise((r) => setTimeout(r, 1500));
          }
        }

        setStatus("succeeded");
        router.refresh();
      } else {
        setStatus("failed");
        setError("The payment was declined. Please try another card.");
      }
    } catch (e: any) {
      setStatus("failed");
      setError(e?.message || "The payment could not be completed");
    }
    setConfirming(false);
  };

  return (
    <div className="max-w-lg mx-auto space-y-5 animate-in py-8">
      <Link href="/pricing" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground/60 hover:text-foreground transition-colors w-fit">
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to pricing
      </Link>

      <div className="rounded-xl border border-border/50 bg-card/50 p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 rounded-lg bg-orange/10 flex items-center justify-center">
            <CreditCard className="w-4 h-4 text-orange" />
          </div>
          <div>
            <h1 className="font-display font-semibold">{session?.renewal ? `Renew ${planDef.name}` : `Upgrade to ${planDef.name}`}</h1>
            <p className="text-xs text-muted-foreground">
              {session ? `$${(session.amount / 100).toFixed(2)} ${session.currency} / month` : "Loading price..."}
            </p>
          </div>
          <div className="flex-1" />
          {session?.sandbox && <span className="badge text-amber-500 border-amber-500/25 bg-amber-500/10">sandbox</span>}
        </div>

        <ul className="space-y-1.5 text-xs text-muted-foreground mb-5">
          {["50 channel analyses", "50 video analyses", "50 generated scripts", "Priority support"].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              {item}
            </li>
          ))}
        </ul>

        {status === "succeeded" ? (
          <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 p-4 text-center space-y-2">
            <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto" />
            <p className="text-sm font-medium">Payment successful</p>
            <p className="text-xs text-muted-foreground">
              Your {planDef.name} plan is active for 30 days and renews monthly. It may take a moment to appear.
            </p>
            <Link href="/dashboard" className="btn-primary text-xs h-8 mt-2">Go to dashboard</Link>
          </div>
        ) : (
          <>
            {needsSetup && (
              <div className="rounded-lg border border-amber-300/40 bg-amber-50/40 p-3 text-[11px] text-amber-800 mb-4">
                Payments are not configured yet. Add <code>YOUCANPAY_PUBLIC_KEY</code> and{" "}
                <code>YOUCANPAY_PRIVATE_KEY</code> to <code>.env.local</code>, and run{" "}
                <code>supabase/migrations/00016_youcanpay.sql</code>.
              </div>
            )}
            {error && (
              <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-500 mb-4 flex items-start gap-2">
                <XCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            <div className="relative min-h-[180px]">
              {mounting && !error && (
                <div className="absolute inset-0 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Loader2 className="w-4 h-4 animate-spin text-orange" />
                  Loading secure card form...
                </div>
              )}
              <div id="youcanpay-form" />
            </div>

            <button
              onClick={confirmPayment}
              disabled={!session || mounting || confirming || !!error}
              className="btn-primary w-full h-10 mt-4 disabled:opacity-50"
            >
              {confirming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
              {confirming ? "Processing..." : `Subscribe ${session ? `$${(session.amount / 100).toFixed(2)} ${session.currency}/month` : ""}`}
            </button>

            <p className="text-[10px] text-muted-foreground/70 mt-2 text-center">
              Renews automatically every 30 days at {session ? `$${(session.amount / 100).toFixed(2)} ${session.currency}` : `$${planPrice(plan).toFixed(2)} USD`}.
              Cancel anytime; access continues until the end of the paid period.
            </p>

            <p className="flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground/60 mt-3">
              <ShieldCheck className="w-3 h-3" />
              Secured by YouCanPay · card details never touch our servers
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default function ProCheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="text-center text-sm text-muted-foreground py-12">Loading checkout…</div>
      }
    >
      <ProCheckoutPageInner />
    </Suspense>
  );
}
