import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSubscription } from "@/lib/subscription";

/** Current plan, renewal date and cancellation state for the signed-in user. */
export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const subscription = await getSubscription(user.id);
  return NextResponse.json({ subscription });
}
