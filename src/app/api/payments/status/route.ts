import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseAdmin } from "@/lib/supabase/client";

/** Poll a payment's status after the card form resolves. */
export async function GET(request: NextRequest) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const orderId = request.nextUrl.searchParams.get("order");
  if (!orderId) return NextResponse.json({ error: "order is required" }, { status: 400 });

  const { data, error } = await getSupabaseAdmin()
    .from("payments")
    .select("order_id, status, plan, amount, currency, paid_at, period_end")
    .eq("order_id", orderId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!data) return NextResponse.json({ error: "Payment not found" }, { status: 404 });

  return NextResponse.json(data);
}
