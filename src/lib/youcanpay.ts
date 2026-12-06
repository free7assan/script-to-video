import crypto from "crypto";
import { PLANS } from "./plans";

/**
 * YouCanPay integration (Moroccan payment gateway).
 * Docs: https://docs.youcan.shop/youcan-pay
 *
 * Flow:
 *  1. Server tokenizes an order (POST /api/tokenize) with the private key.
 *  2. The browser renders the card form with yp.js using the returned token.
 *  3. YouCanPay sends a signed webhook; we verify it and activate the plan.
 */

const PRODUCTION_BASE = "https://youcanpay.com/api";
const SANDBOX_BASE = "https://youcanpay.com/sandbox/api";

export const PRO_PLAN = {
  id: "pro",
  label: PLANS.pro.name,
  amount: PLANS.pro.amount,
  currency: PLANS.pro.currency,
  interval: PLANS.pro.interval,
  /** Billing period length in days. */
  periodDays: PLANS.pro.periodDays ?? 30,
} as const;

/** End of the billing period for a payment that starts now (or at `from`). */
export function periodEnd(from: Date = new Date()): Date {
  return new Date(from.getTime() + PRO_PLAN.periodDays * 86400000);
}

export interface YouCanPayConfig {
  publicKey: string;
  privateKey: string;
  sandbox: boolean;
}

export function getYouCanPayConfig(): YouCanPayConfig | null {
  const publicKey = process.env.YOUCANPAY_PUBLIC_KEY;
  const privateKey = process.env.YOUCANPAY_PRIVATE_KEY;
  if (!publicKey || !privateKey) return null;
  return {
    publicKey,
    privateKey,
    sandbox: publicKey.startsWith("pub_sandbox_") || privateKey.startsWith("pri_sandbox_"),
  };
}

function baseUrl(sandbox: boolean): string {
  return sandbox ? SANDBOX_BASE : PRODUCTION_BASE;
}

export interface TokenizeInput {
  orderId: string;
  amount: number;
  currency: string;
  successUrl: string;
  errorUrl: string;
  customer?: { name?: string; email?: string };
  metadata?: Record<string, unknown>;
}

export interface TokenizeResult {
  transactionId: string;
  token: string;
  sandbox: boolean;
}

/** Create a payment token server-side. The private key never reaches the browser. */
export async function tokenizePayment(
  config: YouCanPayConfig,
  input: TokenizeInput
): Promise<TokenizeResult> {
  const form = new FormData();
  form.append("pri_key", config.privateKey);
  form.append("order_id", input.orderId);
  form.append("amount", String(Math.round(input.amount)));
  form.append("currency", input.currency);
  form.append("success_url", input.successUrl);
  form.append("error_url", input.errorUrl);
  if (input.customer?.email) {
    form.append("customer[email]", input.customer.email);
  }
  if (input.customer?.name) {
    form.append("customer[name]", input.customer.name);
  }
  if (input.metadata) {
    for (const [key, value] of Object.entries(input.metadata)) {
      form.append(`metadata[${key}]`, String(value));
    }
  }

  const res = await fetch(`${baseUrl(config.sandbox)}/tokenize`, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: form,
    cache: "no-store",
  });

  const body = await res.json().catch(() => null);
  if (!res.ok || !body) {
    const message =
      (body && (body.message || body.error)) || `YouCanPay tokenize failed (HTTP ${res.status})`;
    throw new Error(typeof message === "string" ? message : JSON.stringify(message));
  }

  const token = typeof body.token === "string" ? body.token : body.token?.id;
  const transactionId = String(body.transaction_id ?? body.transaction?.id ?? "");
  if (!token) throw new Error("YouCanPay did not return a payment token");

  return { transactionId, token, sandbox: config.sandbox };
}

/** Verify the X-YOUCANPAY-SIGNATURE header: HMAC-SHA256 hex of the raw body. */
export function verifyWebhookSignature(
  rawBody: string,
  signature: string | null,
  privateKey: string
): boolean {
  if (!signature) return false;
  const expected = crypto.createHmac("sha256", privateKey).update(rawBody, "utf8").digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(signature.trim().toLowerCase(), "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export interface WebhookEvent {
  event_name?: string;
  sandbox?: boolean;
  payload?: {
    order_id?: string;
    token?: { id?: string; order_id?: string };
    transaction?: { id?: string; order_id?: string; status?: string; amount?: number; currency?: string };
    metadata?: Record<string, unknown>;
  };
}

export function extractOrderId(event: WebhookEvent): string | null {
  return (
    event.payload?.order_id ??
    event.payload?.transaction?.order_id ??
    event.payload?.token?.order_id ??
    (typeof event.payload?.metadata?.order_id === "string" ? event.payload.metadata.order_id : null) ??
    null
  );
}
