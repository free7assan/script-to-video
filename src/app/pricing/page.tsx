import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getUsage, getSubscription } from "@/lib/subscription";
import { PLANS, planPriceAmount } from "@/lib/plans";

export const dynamic = "force-dynamic";

export default async function PricingPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  const usage = user ? await getUsage(user.id).catch(() => null) : null;
  const subscription = user ? await getSubscription(user.id).catch(() => null) : null;
  const currentPlan = subscription?.plan ?? "free";
  const free = PLANS.free;
  const starter = PLANS.starter;
  const pro = PLANS.pro;

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in py-8">
      <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground/60 hover:text-foreground transition-colors w-fit">
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Dashboard
      </Link>

      <div className="text-center">
        <h1 className="text-2xl font-display font-semibold">Pricing</h1>
        <p className="text-sm text-muted-foreground mt-1">Choose the plan that fits your workflow</p>
      </div>

      <div className="grid gap-4">
        <div className="rounded-xl border border-orange/30 bg-card/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-semibold text-lg">{free.name}</h3>
              <p className="text-sm text-muted-foreground">{free.tagline}</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-display font-bold">{planPriceAmount("free")}</span>
              <span className="text-sm text-muted-foreground">/month</span>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange" />
              {free.limits.videos} video analyzed / month
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange" />
              {free.limits.scripts} generated scripts / month
            </li>
          </ul>
          {usage && (
            <div className="mt-4 text-xs text-muted-foreground/60">
              Current usage: {usage.channels}/{usage.channelsLimit} channels &middot; {usage.videos}/{usage.videosLimit} videos &middot; {usage.scripts}/{usage.scriptsLimit} scripts
            </div>
          )}
          <Link
            href={user ? "/pricing/pro?plan=free" : "/signup?plan=free"}
            className={`w-full h-10 mt-4 inline-flex items-center justify-center rounded-lg text-sm font-medium ${
              currentPlan === "free"
                ? "border border-border text-muted-foreground cursor-default pointer-events-none"
                : "btn-secondary"
            }`}
            aria-current={currentPlan === "free" ? "true" : undefined}
          >
            {currentPlan === "free" ? "Current plan" : user ? "Downgrade to Free" : "Start with Free"}
          </Link>
        </div>

        <div className="rounded-xl border border-orange/30 bg-card/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-semibold text-lg">{starter.name}</h3>
              <p className="text-sm text-muted-foreground">{starter.tagline}</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-display font-bold">{planPriceAmount("starter")}</span>
              <span className="text-sm text-muted-foreground">/month</span>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {starter.features.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange" />
                {item}
              </li>
            ))}
          </ul>
          <Link
            href={user ? "/pricing/pro?plan=starter" : "/signup?plan=starter"}
            className={`w-full h-10 mt-4 inline-flex items-center justify-center rounded-lg text-sm font-medium ${
              currentPlan === "starter"
                ? "border border-border text-muted-foreground cursor-default pointer-events-none"
                : "btn-secondary"
            }`}
            aria-current={currentPlan === "starter" ? "true" : undefined}
          >
            {currentPlan === "starter"
              ? "Current plan"
              : !user
              ? "Start with Starter"
              : currentPlan === "pro"
              ? "Downgrade to Starter"
              : "Upgrade to Starter"}
          </Link>
        </div>

        <div className="rounded-xl border border-orange/40 bg-card/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-semibold text-lg flex items-center gap-2">
                {pro.name}
                <span className="badge-primary">Popular</span>
              </h3>
              <p className="text-sm text-muted-foreground">{pro.tagline}</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-display font-bold">{planPriceAmount("pro")}</span>
              <span className="text-sm text-muted-foreground"> USD/month</span>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {[`${pro.limits.channels} channel analyses`, `${pro.limits.videos} video analyses`, `${pro.limits.scripts} generated scripts`, "Priority support"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange" />
                {item}
              </li>
            ))}
          </ul>
          {subscription?.isPaid ? (
            <div className="mt-4 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-600 space-y-1">
              <p className="font-medium">
                You are on the {subscription.plan} plan
                {subscription.daysLeft !== null ? ` · ${subscription.daysLeft} day${subscription.daysLeft === 1 ? "" : "s"} left` : ""}
              </p>
              {subscription.expiresAt && (
                <p className="text-emerald-600/80">
                  Renews on {new Date(subscription.expiresAt).toLocaleDateString()}
                </p>
              )}
              <Link href="/pricing/pro" className="inline-block underline">
                Renew or extend
              </Link>
            </div>
          ) : (
            <Link href={user ? "/pricing/pro" : "/signup?plan=pro"} className="btn-primary w-full h-10 mt-4">
              {!user ? "Start with Pro" : "Upgrade to Pro"}
            </Link>
          )}
          <p className="text-[10px] text-muted-foreground/60 mt-2 text-center">
            Billed monthly · secure payment by YouCanPay · cancel anytime
          </p>
        </div>
      </div>
    </div>
  );
}
