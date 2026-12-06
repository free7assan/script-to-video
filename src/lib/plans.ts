/**
 * Single source of truth for the plans GoScript sells.
 *
 * `amount` is in MINOR UNITS (cents), because YouCanPay's /api/tokenize
 * expects the amount that way: 1999 = $19.99 USD.
 */

export type PlanId = "free" | "starter" | "pro";

export interface PlanDefinition {
  id: PlanId;
  name: string;
  tagline: string;
  /** Minor units. Free is 0. */
  amount: number;
  currency: string;
  interval: "month" | null;
  periodDays: number | null;
  limits: {
    channels: number;
    videos: number;
    scripts: number;
    ideas: number;
    blueprints: number;
    /** Scripts kept in the library (saved), separate from generations. */
    savedScripts: number;
  };
  /** Longest script the plan may generate, in minutes. */
  maxScriptMinutes: number;
  /** Web + YouTube research sources attached to a generation. */
  researchSources: boolean;
  /** [VISUAL: ...] cue lines in generated scripts. */
  visualCues: boolean;
  prioritySupport: boolean;
  features: string[];
  cta: string;
  highlight: boolean;
}

export const PLANS: Record<PlanId, PlanDefinition> = {
  free: {
    id: "free",
    name: "Free",
    tagline: "Try it before you pay",
    amount: 0,
    currency: "USD",
    interval: "month",
    periodDays: 30,
    limits: { channels: 1, videos: 3, scripts: 5, ideas: 10, blueprints: 1, savedScripts: 1 },
    maxScriptMinutes: 10,
    researchSources: false,
    visualCues: false,
    prioritySupport: false,
    features: [
      "1 channel analysis / month",
      "3 videos analyzed / month",
      "5 generated scripts / month",
      "Scripts up to 10 minutes",
      "10 ideas / month · 1 saved blueprint",
      "1 saved script",
    ],
    cta: "Start free",
    highlight: false,
  },
  starter: {
    id: "starter",
    name: "Starter",
    tagline: "For getting started",
    amount: 499,
    currency: "USD",
    interval: "month",
    periodDays: 30,
    limits: { channels: 5, videos: 25, scripts: 30, ideas: Infinity, blueprints: 10, savedScripts: 100 },
    maxScriptMinutes: 20,
    researchSources: true,
    visualCues: true,
    prioritySupport: false,
    features: [
      "5 channel analyses / month",
      "25 videos analyzed / month",
      "30 generated scripts / month",
      "Scripts up to 20 minutes",
      "Research sources + visual cues",
      "Unlimited ideas · 10 saved blueprints",
      "Up to 100 saved scripts",
    ],
    cta: "Get started",
    highlight: false,
  },
  pro: {
    id: "pro",
    name: "Pro",
    tagline: "For creators publishing weekly",
    amount: 1999,
    currency: "USD",
    interval: "month",
    periodDays: 30,
    limits: { channels: 50, videos: 250, scripts: 200, ideas: Infinity, blueprints: Infinity, savedScripts: Infinity },
    maxScriptMinutes: 60,
    researchSources: true,
    visualCues: true,
    prioritySupport: true,
    features: [
      "50 channel analyses / month",
      "250 videos analyzed / month",
      "200 generated scripts / month",
      "Scripts up to 60 minutes",
      "Research sources + visual cues",
      "Unlimited ideas, blueprints and saved scripts",
      "Priority support",
    ],
    cta: "Upgrade to Pro",
    highlight: true,
  },
};

export const PLAN_IDS = Object.keys(PLANS) as PlanId[];

export function isPlanId(value: unknown): value is PlanId {
  return typeof value === "string" && value in PLANS;
}

/** Coerce anything unknown to a known plan. */
export function normalizePlan(value: string | null | undefined): PlanId {
  if (value === "pro") return "pro";
  if (value === "starter") return "starter";
  return "free";
}

export function isPaidPlan(plan: string | null | undefined): boolean {
  return PLANS[normalizePlan(plan)].amount > 0;
}

export function planLimits(plan: string | null | undefined) {
  return PLANS[normalizePlan(plan)].limits;
}

/** Display price, e.g. 9.99 — divides minor units by 100. */
export function planPrice(plan: PlanId): number {
  return PLANS[plan].amount / 100;
}

export const CURRENCY_SYMBOLS: Record<string, string> = { USD: "$", MAD: "MAD ", EUR: "€" };

export function planPriceLabel(plan: PlanId): string {
  const price = planPriceAmount(plan);
  return PLANS[plan].interval === "month" ? `${price}/month` : price;
}

/** Price with currency symbol only — no interval suffix. */
export function planPriceAmount(plan: PlanId): string {
  const p = PLANS[plan];
  const value = planPrice(plan);
  const formatted = Number.isInteger(value) ? String(value) : value.toFixed(2);
  const symbol = CURRENCY_SYMBOLS[p.currency] ?? `${p.currency} `;
  return `${symbol}${formatted}`;
}

/** The next plan up the ladder, or null for the top plan. */
export function nextPlan(plan: string | null | undefined): PlanId | null {
  const id = normalizePlan(plan);
  if (id === "free") return "starter";
  if (id === "starter") return "pro";
  return null;
}

/** Human label for a limit, e.g. "unlimited" for Infinity. */
export function limitLabel(value: number): string {
  return Number.isFinite(value) ? String(value) : "unlimited";
}
